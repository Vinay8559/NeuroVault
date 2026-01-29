# NeuroVault: A Living Second Brain

NeuroVault is a high-performance knowledge system designed to transform raw information into living intelligence. It prioritizes transparency, traceability, and human-centric design.

## 🏗️ Architecture

NeuroVault follows a **Clean Architecture** with decapitated layers, ensuring each part of the system is independently replaceable and testable.

### Layers
- **UI (Rendering + Interactions)**: Next.js (App Router), Tailwind CSS, Framer Motion.
- **API (Business Logic)**: Next.js API Routes.
- **AI (Intelligence Layer)**: Vercel AI SDK (OpenAI/Claude). Decoupled via `lib/ai/service`.
- **DB (Storage)**: PostgreSQL (Supabase/Neon) with Drizzle ORM.
- **Public Interface**: RESTful API for external embedding.

### Data Flow
1. **Capture**: User inputs data (Note/Link/Insight).
2. **Processing**: Triggered on-save. AI generates a neutral summary and semantic tags.
3. **Query**: Users ask natural language questions. The system performs RAG (Retrieval-Augmented Generation) to answer with citations.

## 🎨 UX Design Principles

1. **Editorial Grade**: Typography (Outfit for displays, Inter for body) and spacing scale are inspired by high-end digital publications.
2. **Calm & Focused**: Dark mode by default, neutral palette (Slate/Teal), minimal clutter.
3. **Functional Motion**: Motion is used to guide attention (e.g., card expansion) and provide feedback (loading states), never as pure decoration.
4. **Cognitive Interface**: High information density is managed through skeleton loaders and smooth transitions to prevent overload.

## 🧠 AI Prompt Strategy

We use a multi-step prompting strategy to ensure reliability:

- **Summarization**: Neutral, 3-sentence limit, core-focus only.
- **Auto-Tagging**: Semantic mapping against controlled vocabulary to reduce tag duplication.
- **RAG Answering**: Strict "No Hallucination" policy. AI is instructed to ONLY use provided context and explicitly cite sources.

## 🌐 Public API Documentation

### Knowledge Query
`GET /api/public/brain/query?q={string}`

**Response:**
```json
{
  "answer": "...",
  "sources": [
    {
      "id": "uuid",
      "title": "Note Title",
      "confidence": 0.87
    }
  ]
}
```

## ⚖️ Trade-offs & Future Work

### Current Trade-offs
- **Search**: Currently using PostgreSQL text matching (ILike). For large datasets, this will transition to `pgvector` for semantic similarity.
- **Infrastructure**: API routes handle AI processing inline for simplicity. In production, this should be moved to background jobs (e.g., Inngest or Upstash QStash).

### Future Roadmap
- **Knowledge Graph**: React Flow integration to visualize connections between notes.
- **Multi-modal Capture**: Support for voice memos and image OCR.
- **Private Compute**: Local LLM support for ultra-private vaults.
