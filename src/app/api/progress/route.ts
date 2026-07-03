import { NextResponse } from "next/server";
import { db } from "@/db";
import { userProgress } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get("sessionId");

  if (!sessionId) {
    return NextResponse.json([]);
  }

  try {
    const progress = await db
      .select()
      .from(userProgress)
      .where(eq(userProgress.sessionId, sessionId));
    return NextResponse.json(progress);
  } catch (error) {
    console.error("Error fetching progress:", error);
    return NextResponse.json([], { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { sessionId, lessonId, completed, quizScore } = body;

    if (!sessionId || !lessonId) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    // Check if progress already exists
    const existing = await db
      .select()
      .from(userProgress)
      .where(
        and(
          eq(userProgress.sessionId, sessionId),
          eq(userProgress.lessonId, lessonId)
        )
      );

    if (existing.length > 0) {
      // Update existing
      const [updated] = await db
        .update(userProgress)
        .set({
          completed: completed ?? existing[0].completed,
          quizScore: quizScore ?? existing[0].quizScore,
          completedAt: new Date(),
        })
        .where(eq(userProgress.id, existing[0].id))
        .returning();
      return NextResponse.json(updated);
    }

    // Create new
    const [created] = await db
      .insert(userProgress)
      .values({
        sessionId,
        lessonId,
        completed: completed ?? false,
        quizScore: quizScore ?? null,
      })
      .returning();
    return NextResponse.json(created);
  } catch (error) {
    console.error("Error saving progress:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
