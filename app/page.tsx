
"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Home() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !message.trim()) {
      alert("Please enter your name and message.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.from("feedback").insert([
      {
        name: name.trim(),
        message: message.trim(),
      },
    ]);

    setLoading(false);

    if (error) {
      alert("Submission failed: " + error.message);
      return;
    }

    alert("Your little note was sent successfully! ❤️");
    setName("");
    setMessage("");
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100 px-5 py-12 flex items-center justify-center">
      <div className="w-full max-w-xl">
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">💌</div>
          <h1 className="text-4xl sm:text-5xl font-bold text-rose-700">
            A Little Note for Maha
          </h1>
          <p className="text-rose-500 mt-3 text-lg">
            Some memories stay forever ♡
          </p>
        </div>

        <div className="bg-white/90 backdrop-blur rounded-3xl shadow-xl p-7 sm:p-10 border border-pink-100">
          <h2 className="text-2xl font-semibold text-center text-rose-700 mb-3">
            Heyy, my dear friend! 🌷
          </h2>

          <p className="text-gray-600 text-center leading-7 mb-8">
            Our college journey is coming to an end.
            I would love to know your thoughts, memories
            and little messages about me.
            Take a moment and write from your heart!
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Your Name ♡
              </label>
              <input
                type="text"
                placeholder="Enter your beautiful name..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                maxLength={100}
                className="w-full rounded-xl border border-pink-200 px-4 py-3 outline-none focus:ring-2 focus:ring-pink-300 text-gray-700"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Your Little Message 💗
              </label>
              <textarea
                placeholder="Share your memories, thoughts, feelings and anything you want to tell me..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                maxLength={3000}
                rows={6}
                className="w-full rounded-xl border border-pink-200 px-4 py-3 outline-none focus:ring-2 focus:ring-pink-300 text-gray-700 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold py-4 shadow-lg hover:scale-[1.02] transition-transform disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send My Little Note ♡"}
            </button>
          </form>

          <p className="text-center text-sm text-gray-400 mt-6">
            Made with love and memories ♡
          </p>
        </div>

        <p className="text-center text-rose-500 mt-7 text-sm">
          Thank you for being part of my journey! 🌸
        </p>
      </div>
    </main>
  );
}
