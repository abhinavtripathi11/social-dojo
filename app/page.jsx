"use client";

import { useState } from "react";
import Avatar from "@/components/Avatar";
import ChatPanel from "@/components/ChatPanel";
import CoachPanel from "@/components/CoachPanel";
import { OPENING_LINE } from "@/lib/prompts";

export default function Home() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: OPENING_LINE },
  ]);
  const [mood, setMood] = useState("happy");
  const [speaking, setSpeaking] = useState(false);
  const [coachNote, setCoachNote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSend(text) {
    setError(null);
    const next = [...messages, { role: "user", content: text }];
    setMessages(next);
    setLoading(true);
    setMood("thinking");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ history: next }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");

      setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
      setMood(data.mood || "neutral");
      setCoachNote(data.coach || null);

      // brief "speaking" animation
      setSpeaking(true);
      setTimeout(() => setSpeaking(false), 1800);
    } catch (e) {
      setError(e.message);
      setMood("neutral");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="layout">
      <div className="stage">
        <div className="stage__avatar">
          <Avatar mood={mood} speaking={speaking} />
          <div className="stage__name">
            <strong>Alex</strong>
            <span>You just met at a house party 🎉</span>
          </div>
        </div>
        <ChatPanel messages={messages} onSend={handleSend} loading={loading} />
        {error && <p className="error">⚠️ {error}</p>}
      </div>

      <CoachPanel note={coachNote} loading={loading} />
    </main>
  );
}
