"use client";

import { useCompletion } from "@ai-sdk/react";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Sparkles, Loader2, AlertCircle, ClipboardList, RotateCcw } from "lucide-react";

export default function Home() {
  const [inputText, setInputText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [apiError, setApiError] = useState<string | null>(null);

  const { completion, complete, isLoading, error, stop } = useCompletion({
    api: "/api/chat",
    streamProtocol: "text",
    onError: (err) => {
      setApiError(err.message);
    },
  });

  const handleSubmit = async () => {
    if (!inputText.trim() || isLoading) return;
    setApiError(null);
    setSubmitted(true);
    await complete(inputText);
  };

  const handleReset = () => {
    setInputText("");
    setSubmitted(false);
    setApiError(null);
    stop();
  };

  const charCount = inputText.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-700/50 bg-slate-900/60 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-violet-600/20 border border-violet-500/30">
            <Sparkles className="w-5 h-5 text-violet-400" />
          </div>
          <div>
            <h1 className="text-base font-semibold text-slate-100 leading-tight">AI 要約・提案ツール</h1>
            <p className="text-xs text-slate-400">テキストを貼り付けて、要約とNext Actionsを取得</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-10 space-y-6">
        {/* Input Section */}
        <section className="rounded-2xl border border-slate-700/60 bg-slate-800/40 backdrop-blur-sm overflow-hidden shadow-xl">
          <div className="px-5 py-4 border-b border-slate-700/40 flex items-center gap-2">
            <ClipboardList className="w-4 h-4 text-slate-400" />
            <span className="text-sm font-medium text-slate-300">テキスト入力</span>
          </div>
          <div className="p-5">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="要約・分析したいテキストをここに貼り付けてください。&#10;&#10;例: 会議の議事録、記事、レポート、メールなど..."
              className="w-full min-h-52 bg-slate-900/50 border border-slate-600/40 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-500 resize-y focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all"
              disabled={isLoading}
            />
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                {charCount > 0 ? `${charCount.toLocaleString()} 文字` : "文字数: 0"}
              </span>
              <div className="flex gap-2">
                {submitted && (
                  <button
                    onClick={handleReset}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-slate-400 hover:text-slate-200 border border-slate-600/50 hover:border-slate-500 bg-slate-800/50 hover:bg-slate-700/50 transition-all"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    リセット
                  </button>
                )}
                <button
                  onClick={handleSubmit}
                  disabled={!inputText.trim() || isLoading}
                  className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold bg-violet-600 hover:bg-violet-500 disabled:bg-slate-700 disabled:text-slate-500 text-white transition-all shadow-lg shadow-violet-900/30 disabled:shadow-none disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      生成中...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      AI に送信
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Error State */}
        {(error || apiError) && (
          <div className="rounded-2xl border border-red-500/30 bg-red-950/30 px-5 py-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-red-300">エラーが発生しました</p>
              <p className="text-xs text-red-400/80 mt-1">{apiError ?? error?.message}</p>
              {(apiError ?? error?.message ?? "").toLowerCase().includes("quota") && (
                <p className="text-xs text-red-300/70 mt-2 border-t border-red-500/20 pt-2">
                  💳 OpenAI APIのクレジットが不足しています。
                  <a
                    href="https://platform.openai.com/settings/organization/billing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline ml-1 hover:text-red-200"
                  >
                    こちらから課金情報を確認
                  </a>
                  してください。
                </p>
              )}
            </div>
          </div>
        )}

        {/* Loading skeleton */}
        {isLoading && !completion && (
          <section className="rounded-2xl border border-slate-700/60 bg-slate-800/40 p-6 space-y-3">
            <div className="h-4 bg-slate-700/50 rounded-full w-1/3 animate-pulse" />
            <div className="h-3 bg-slate-700/40 rounded-full w-full animate-pulse" />
            <div className="h-3 bg-slate-700/40 rounded-full w-5/6 animate-pulse" />
            <div className="h-3 bg-slate-700/40 rounded-full w-4/6 animate-pulse" />
            <div className="mt-5 h-4 bg-slate-700/50 rounded-full w-1/3 animate-pulse" />
            <div className="h-3 bg-slate-700/40 rounded-full w-full animate-pulse" />
            <div className="h-3 bg-slate-700/40 rounded-full w-3/4 animate-pulse" />
          </section>
        )}

        {/* Result Section */}
        {completion && (
          <section className="rounded-2xl border border-violet-500/20 bg-slate-800/40 backdrop-blur-sm overflow-hidden shadow-xl shadow-violet-900/10">
            <div className="px-5 py-4 border-b border-slate-700/40 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
              <span className="text-sm font-medium text-slate-300">AI の回答</span>
              {isLoading && (
                <span className="ml-auto text-xs text-slate-500 flex items-center gap-1">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  生成中...
                </span>
              )}
            </div>
            <div className="p-6">
              <div className="prose prose-invert prose-sm max-w-none
                prose-headings:text-slate-100 prose-headings:font-semibold
                prose-h2:text-base prose-h2:mt-6 prose-h2:mb-3
                prose-p:text-slate-300 prose-p:leading-relaxed
                prose-li:text-slate-300 prose-li:my-1
                prose-ul:my-2 prose-ol:my-2
                prose-strong:text-slate-100
                prose-code:text-violet-300 prose-code:bg-slate-700/50 prose-code:rounded prose-code:px-1 prose-code:py-0.5 prose-code:text-xs">
                <ReactMarkdown>{completion}</ReactMarkdown>
              </div>
            </div>
          </section>
        )}

        {/* Empty state */}
        {!submitted && !completion && (
          <div className="text-center py-16 text-slate-500">
            <Sparkles className="w-10 h-10 mx-auto mb-4 opacity-30" />
            <p className="text-sm">上にテキストを入力して「AI に送信」を押すと、要約と Next Actions が表示されます</p>
          </div>
        )}
      </main>
    </div>
  );
}
