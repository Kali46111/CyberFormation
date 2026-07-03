import { NextResponse } from "next/server";
import { db } from "@/db";
import { courses, lessons } from "@/db/schema";
import { asc, count, eq } from "drizzle-orm";

export async function GET() {
  try {
    const allCourses = await db
      .select({
        id: courses.id,
        title: courses.title,
        slug: courses.slug,
        description: courses.description,
        level: courses.level,
        icon: courses.icon,
        color: courses.color,
        orderIndex: courses.orderIndex,
      })
      .from(courses)
      .orderBy(asc(courses.orderIndex));

    // Get lesson counts for each course
    const coursesWithCounts = await Promise.all(
      allCourses.map(async (course) => {
        const [lessonCount] = await db
          .select({ count: count() })
          .from(lessons)
          .where(eq(lessons.courseId, course.id));
        return { ...course, lessonCount: lessonCount.count };
      })
    );

    return NextResponse.json(coursesWithCounts);
  } catch (error) {
    console.error("Error fetching courses:", error);
    return NextResponse.json([], { status: 500 });
  }
}
