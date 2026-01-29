import { generateText, generateObject } from "ai";
import { openai } from "@ai-sdk/openai";
import { z } from "zod";

export const aiService = {
    async summarize(content: string) {
        const { text } = await generateText({
            model: openai("gpt-4o-mini"),
            system: "You are a concise, neutral knowledge assistant. Generate a professional summary of the provided content. Keep it under 3 sentences. Focus on the core message.",
            prompt: content,
        });
        return text;
    },

    async generateTags(content: string, availableTags: string[]) {
        const { object } = await generateObject({
            model: openai("gpt-4o-mini"),
            schema: z.object({
                tags: z.array(z.string()).max(5),
            }),
            system: `Analyze the content and provide up to 5 relevant tags. Match against these existing tags if appropriate: ${availableTags.join(", ")}. If no relevant existing tags, suggest new ones.`,
            prompt: content,
        });
        return object.tags;
    },

    async answerQuestion(question: string, context: { title: string; content: string }[]) {
        const contextStr = context
            .map((c) => `Title: ${c.title}\nContent: ${c.content}`)
            .join("\n\n---\n\n");

        const { text } = await generateText({
            model: openai("gpt-4o-mini"),
            system: `You are NeuroVault AI, a living second brain. 
      Answer the user's question ONLY based on the provided notes. 
      If the answer is not in the notes, say you don't know based on the stored knowledge.
      Be transparent and cite specific notes by title.
      Avoid hallucinations at all costs.`,
            prompt: `Context:\n${contextStr}\n\nQuestion: ${question}`,
        });

        return text;
    },
};
