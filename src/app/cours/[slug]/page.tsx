import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import { db } from "@/db";
import { courses, lessons, quizzes, lessonVideos } from "@/db/schema";
import { eq, asc } from "drizzle-orm";
import CourseLessonViewer from "@/components/CourseLessonViewer";

interface CourseData {
  id: number;
  title: string;
  slug: string;
  description: string;
  level: string;
  icon: string;
  color: string;
  orderIndex: number;
  createdAt: Date | null;
  lessons: {
    id: number;
    courseId: number;
    title: string;
    slug: string;
    content: string;
    codeExample: string | null;
    codeLanguage: string | null;
    orderIndex: number;
    createdAt: Date | null;
    quizzes: {
      id: number;
      lessonId: number;
      question: string;
      optionA: string;
      optionB: string;
      optionC: string;
      optionD: string;
      correctAnswer: string;
      explanation: string;
      orderIndex: number;
    }[];
    videos: {
      id: number;
      lessonId: number;
      youtubeId: string;
      title: string;
      description: string | null;
      duration: string | null;
      language: string;
      orderIndex: number;
    }[];
  }[];
}

async function getCourse(slug: string): Promise<CourseData | null> {
  try {
    const [course] = await db
      .select()
      .from(courses)
      .where(eq(courses.slug, slug));

    if (!course) return null;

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

    return { ...course, lessons: lessonsWithQuizzesAndVideos };
  } catch {
    return null;
  }
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = await getCourse(slug);

  if (!course) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <CourseLessonViewer course={course} />
    </div>
  );
}
