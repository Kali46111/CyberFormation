import { NextResponse } from "next/server";
import { db } from "@/db";
import { courses, lessons, quizzes, lessonVideos } from "@/db/schema";
import { eq, asc } from "drizzle-orm";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    
    const [course] = await db
      .select()
      .from(courses)
      .where(eq(courses.slug, slug));

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    const courseLessons = await db
      .select()
      .from(lessons)
      .where(eq(lessons.courseId, course.id))
      .orderBy(asc(lessons.orderIndex));

    const lessonsWithQuizzesAndVideos = await Promise.all(
      courseLessons.map(async (lesson) => {
        const [lessonQuizzes, videos] = await Promise.all([
          db
            .select()
            .from(quizzes)
            .where(eq(quizzes.lessonId, lesson.id))
            .orderBy(asc(quizzes.orderIndex)),
          db
            .select()
            .from(lessonVideos)
            .where(eq(lessonVideos.lessonId, lesson.id))
            .orderBy(asc(lessonVideos.orderIndex)),
        ]);
        return { ...lesson, quizzes: lessonQuizzes, videos };
      })
    );

    return NextResponse.json({ ...course, lessons: lessonsWithQuizzesAndVideos });
  } catch (error) {
    console.error("Error fetching course:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
