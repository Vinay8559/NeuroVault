import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { items } from "@/lib/db/schema";
import { aiService } from "@/lib/ai/service";
import { ilike, or } from "drizzle-orm";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("q");

    if (!query) {
        return NextResponse.json({ error: "Query parameter 'q' is required" }, { status: 400 });
    }

    try {
        // 1. Fetch relevant context (Simple text search for now, vector search would be better)
        // In a production app, we'd use pgvector and cosine similarity
        const contextResults = await db.select()
            .from(items)
            .where(
                or(
                    ilike(items.title, `%${query}%`),
                    ilike(items.content, `%${query}%`)
                )
            )
            .limit(5);

        if (contextResults.length === 0) {
            return NextResponse.json({
                answer: "I couldn't find any relevant information in your brain about that.",
                sources: []
            });
        }

        // 2. Use AI to answer based on context
        const answer = await aiService.answerQuestion(query, contextResults);

        return NextResponse.json({
            answer,
            sources: contextResults.map(item => ({
                id: item.id,
                title: item.title,
                type: item.type,
                confidence: 0.95 // Placeholder for now
            }))
        });

    } catch (error) {
        console.error("Public Query Error:", error);
        return NextResponse.json({ error: "Internal intelligence failure" }, { status: 500 });
    }
}
