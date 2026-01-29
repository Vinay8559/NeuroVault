import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { items, tags, itemTags } from "@/lib/db/schema";
import { aiService } from "@/lib/ai/service";
import { eq } from "drizzle-orm";

export async function POST(req: Request) {
    try {
        const { title, content, type, sourceUrl } = await req.json();

        // 1. Save core item
        const [newItem] = await db.insert(items).values({
            title,
            content,
            type,
            sourceUrl,
        }).returning();

        // 2. Trigger Background AI Processing (In a real app, this would be a background job)
        // For this prototype, we'll do it inline but return quickly if possible
        // Actually, we'll just await it for now to show the result

        const summary = await aiService.summarize(content);

        // Get all existing tags for context
        const existingTags = await db.select().from(tags);
        const suggestedTags = await aiService.generateTags(content, existingTags.map(t => t.name));

        // 3. Update item with summary
        await db.update(items)
            .set({ summary })
            .where(eq(items.id, newItem.id));

        // 4. Handle Tags
        for (const tagName of suggestedTags) {
            let [tag] = await db.select().from(tags).where(eq(tags.name, tagName));

            if (!tag) {
                [tag] = await db.insert(tags).values({ name: tagName }).returning();
            }

            await db.insert(itemTags).values({
                itemId: newItem.id,
                tagId: tag.id,
            }).onConflictDoNothing();
        }

        return NextResponse.json({
            success: true,
            id: newItem.id,
            summary,
            tags: suggestedTags
        });

    } catch (error) {
        console.error("Capture Error:", error);
        return NextResponse.json({ error: "Failed to capture knowledge" }, { status: 500 });
    }
}

export async function GET() {
    try {
        const allItems = await db.query.items.findMany({
            with: {
                // We'd need to set up relations in schema for this to work easily with Drizzle query API
            },
            orderBy: (items, { desc }) => [desc(items.createdAt)],
        });
        return NextResponse.json(allItems);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch items" }, { status: 500 });
    }
}
