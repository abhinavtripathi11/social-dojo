"use client";

import { useEffect, useRef, useState } from "react";

// The conversation column: message bubbles + input box.
export default function ChatPanel({ messages, onSend, loading }) {
  const [draft, setDraft] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  function submit(e) {
    e.preventDefault();
    const text = draft.trim();
    if (!text || loading) return;
    setDraft("");
    onSend(text);
  }

  return (
    <section className="chat">
      <div className="chat__log">
        {messages.map((m, i) => (
          <div key={i} className={`bubble bubble--${m.role}`}>
            <span className="bubble__who">{m.role === "user" ? "You" : "Alex"}</span>
            <p>{m.content}</p>
          </div>
        ))}
        {loading && (
          <div className="bubble bubble--assistant">
            <span className="bubble__who">Alex</span>
            <p className="typing"><span></span><span></span><span></span></p>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <form className="chat__input" onSubmit={submit}>
        <input
          type="text"
          value={draft}
          placeholder="Say something to Alex…"
          onChange={(e) => setDraft(e.target.value)}
          disabled={loading}
          autoFocus
        />
        <button type="submit" disabled={loading || !draft.trim()}>
          Send
        </button>
      </form>
    </section>
  );
}
