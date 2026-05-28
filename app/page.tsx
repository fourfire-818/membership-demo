"use client";

import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);

  async function handleSubscribe() {
    if (loading) return;
    setLoading(true);

    const response = await fetch("/api/create-checkout-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });
    const data = await response.json();

    if (data.url) {
      window.location.href = data.url;
    } else {
      setLoading(false);
      console.error("Stripe session creation failed", data);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-white to-zinc-50 dark:from-black dark:to-zinc-900">
      <main className="w-full max-w-4xl px-6 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-4">
            英语回译训练系统
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-6">
            用回译法提升你的英语表达能力
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-300 max-w-2xl mx-auto">
            通过中译英、句型回译和错题复习，系统训练英语输出能力。
          </p>
        </div>

        {/* Pricing Card */}
        <div className="flex justify-center">
          <div className="w-full max-w-sm rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-black dark:text-white mb-4">
              月度会员
            </h2>
            <div className="mb-6">
              <span className="text-5xl font-bold text-black dark:text-white">
                $4.99
              </span>
              <span className="text-zinc-600 dark:text-zinc-400 ml-2">
                / month
              </span>
            </div>
            <p className="text-zinc-600 dark:text-zinc-300 mb-8">
              适合长期练习英语表达的学习者
            </p>
            <button
              onClick={handleSubscribe}
              disabled={loading}
              className="w-full bg-black dark:bg-white text-white dark:text-black font-medium py-3 rounded-lg hover:opacity-90 transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "正在跳转…" : "订阅月度会员"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
