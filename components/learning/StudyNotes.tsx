"use client";

import { useState } from "react";
import type { StudyNote } from "../../lib/skills";

type NoteDraft = { title: string; body: string };

export function StudyNotes({
  notes,
  onCreate,
  onUpdate,
  onDelete,
}: {
  notes: StudyNote[];
  onCreate: (draft: NoteDraft) => void;
  onUpdate: (id: string, draft: NoteDraft) => void;
  onDelete: (id: string) => void;
}) {
  const [creating, setCreating] = useState(notes.length === 0);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  function beginEdit(note: StudyNote) {
    setCreating(false);
    setEditingId(note.id);
    setTitle(note.title);
    setBody(note.body);
    setConfirmDeleteId(null);
  }

  function beginCreate() {
    setEditingId(null);
    setTitle("");
    setBody("");
    setConfirmDeleteId(null);
    setCreating(true);
  }

  function cancel() {
    setCreating(false);
    setEditingId(null);
    setTitle("");
    setBody("");
  }

  function save() {
    const draft = { title: title.trim(), body: body.trim() };
    if (!draft.title || !draft.body) return;
    if (editingId) onUpdate(editingId, draft);
    else onCreate(draft);
    cancel();
  }

  return (
    <section className="study-notes" aria-labelledby="study-notes-title">
      <div className="study-notes-heading">
        <div>
          <div className="eyebrow">YOUR PRIVATE STUDY SPACE</div>
          <h3 id="study-notes-title">My study notes</h3>
          <p>Capture your own explanations, questions and revision reminders for this skill.</p>
        </div>
        {!creating && !editingId && (
          <button type="button" className="outline-button" onClick={beginCreate}>Add note</button>
        )}
      </div>

      <div className="study-notes-privacy" role="note">
        Saved only in this browser on this device. Do not write patient names, case identifiers, clinical records or other identifiable health information here.
      </div>

      {(creating || editingId) && (
        <div className="study-note-editor">
          <label>
            Note title
            <input value={title} onChange={(event) => setTitle(event.target.value)} maxLength={80} placeholder="e.g. Questions to ask in the skills lab" />
          </label>
          <label>
            Your notes
            <textarea value={body} onChange={(event) => setBody(event.target.value)} maxLength={4000} rows={5} placeholder="Write a personal explanation, a reminder or a question to revisit." />
            <span className="study-note-count">{body.length}/4,000 characters</span>
          </label>
          <div className="study-note-actions">
            <button type="button" className="primary-button" onClick={save} disabled={!title.trim() || !body.trim()}>{editingId ? "Save changes" : "Save note"}</button>
            <button type="button" className="secondary-button" onClick={cancel}>Cancel</button>
          </div>
        </div>
      )}

      {notes.length > 0 ? (
        <div className="study-note-list">
          {notes.slice().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).map((note) => (
            <article className="study-note" key={note.id}>
              <div className="study-note-content">
                <h4>{note.title}</h4>
                <p>{note.body}</p>
                <time dateTime={note.updatedAt}>Updated {new Date(note.updatedAt).toLocaleString()}</time>
              </div>
              <div className="study-note-actions">
                {confirmDeleteId === note.id ? (
                  <>
                    <span className="study-note-confirm">Delete this note?</span>
                    <button type="button" className="text-link danger-link" onClick={() => { onDelete(note.id); setConfirmDeleteId(null); }}>Delete</button>
                    <button type="button" className="text-link" onClick={() => setConfirmDeleteId(null)}>Keep</button>
                  </>
                ) : (
                  <>
                    <button type="button" className="text-link" onClick={() => beginEdit(note)}>Edit</button>
                    <button type="button" className="text-link danger-link" onClick={() => setConfirmDeleteId(note.id)}>Delete</button>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : !creating ? (
        <div className="study-notes-empty">
          <strong>No notes for this skill yet.</strong>
          <p>Add a reminder or a question to return to before your next class or skills-lab session.</p>
          <button type="button" className="text-link" onClick={beginCreate}>Create your first note</button>
        </div>
      ) : null}
    </section>
  );
}
