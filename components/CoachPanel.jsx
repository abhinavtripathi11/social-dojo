"use client";

// Side panel. Shows the coach's notes on the user's latest message.
export default function CoachPanel({ note, loading }) {
  return (
    <aside className="coach">
      <div className="coach__header">
        <span className="coach__badge">Coach</span>
        <h2>Live feedback</h2>
      </div>

      {!note && !loading && (
        <p className="coach__empty">
          Say something to Alex and I&apos;ll give you feedback on each message —
          what worked, and one thing to try next.
        </p>
      )}

      {loading && <p className="coach__empty">Thinking about your last message…</p>}

      {note && !loading && (
        <div className="coach__cards">
          <div className="card card--good">
            <h3>✅ What worked</h3>
            <p>{note.validation}</p>
          </div>
          <div className="card card--tip">
            <h3>💡 Try this</h3>
            <p>{note.feedback}</p>
          </div>
          {note.tip && (
            <div className="card card--next">
              <h3>➡️ Next move</h3>
              <p>{note.tip}</p>
            </div>
          )}
        </div>
      )}
    </aside>
  );
}
