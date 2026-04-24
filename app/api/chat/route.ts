import { google } from "@ai-sdk/google";
import { streamText } from "ai";

export const maxDuration = 30;

export async function POST(req: Request) {
  const { prompt } = await req.json();

  if (!prompt || prompt.trim().length === 0) {
    return new Response(JSON.stringify({ error: "テキストが入力されていません" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const result = streamText({
      model: google("gemini-2.5-flash"),
      system: `あなたは優秀なビジネスアナリストです。
ユーザーが入力したテキストを分析し、以下の2つのセクションで回答してください。

## 📝 要約
入力されたテキストの要点を簡潔にまとめてください（箇条書きで3〜5点）。

## 🚀 Next Actions（次にとるべき行動）
要約内容に基づき、具体的で実行可能なアクションを3つ提案してください。各アクションには理由も添えてください。

マークダウン形式で、読みやすく構造化して回答してください。`,
      messages: [
        {
          role: "user",
          content: `以下のテキストを分析してください:\n\n${prompt}`,
        },
      ],
    });

    return result.toTextStreamResponse();
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[/api/chat] error:", message);
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
