
"use client";

import Link from "next/link";
import { useState } from "react";

export default function AIPage() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Привет! Я Lumio AI — твой помощник в обучении. Задай вопрос, и мы разберём его вместе.",
    },
  ]);

  function sendMessage() {
    const question = message.trim();
    if (!question) return;

    setMessages((old) => [
      ...old,
      { role: "user", text: question },
      {
        role: "ai",
        text: "Это демонстрационный режим Lumio AI. В будущем я смогу объяснять темы, решать задачи и помогать готовиться к экзаменам. Настоящий ИИ пока не подключён.",
      },
    ]);
    setMessage("");
  }

  return (
    <main className="min-h-screen bg-[#080b18] text-white">
      <header className="flex items-center justify-between border-b border-white/10 px-6 py-5">
        <Link href="/" className="text-2xl font-bold">
          <span className="text-blue-400">L</span>umio
        </Link>
        <Link href="/" className="text-sm text-gray-400 hover:text-white">
          ← На главную
        </Link>
      </header>

      <section className="mx-auto flex max-w-4xl flex-col px-5 py-10">
        <div className="mb-8 text-center">
          <div className="mb-4 text-5xl">✦</div>
          <h1 className="text-4xl font-bold">Lumio AI</h1>
          <p className="mt-3 text-gray-400">
            Твой интеллектуальный помощник в обучении
          </p>
          <span className="mt-4 inline-block rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-1 text-xs text-purple-300">
            Демонстрационная версия
          </span>
        </div>

        <div className="min-h-[380px] rounded-2xl border border-white/10 bg-[#101629] p-5">
          <div className="mb-5 flex items-center gap-3 border-b border-white/10 pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-xl">
              ✦
            </div>
            <div>
              <p className="font-semibold">Lumio AI Assistant</p>
              <p className="text-xs text-green-400">Демонстрационный режим</p>
            </div>
          </div>

          <div className="space-y-4">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`flex ${item.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                    item.role === "user"
                      ? "bg-blue-600"
                      : "border border-white/10 bg-[#192238] text-gray-200"
                  }`}
                >
                  {item.text}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <input
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") sendMessage();
            }}
            placeholder="Напиши свой вопрос..."
            className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#101629] px-5 py-4 text-white outline-none focus:border-blue-500"
          />
          <button
            onClick={sendMessage}
            className="rounded-xl bg-blue-600 px-6 font-semibold transition hover:bg-blue-500"
          >
            Отправить
          </button>
        </div>

        <p className="mt-3 text-center text-xs text-gray-500">
          Ответы сейчас демонстрационные и не генерируются настоящей нейросетью.
        </p>
      </section>
    </main>
  );
}
