import React, { useEffect, useState } from "react";
import { Plus, Trash2, Save, Search, FileText, Edit } from "lucide-react";

// Responsive Notes App (single-file React component)
// TailwindCSS required for styling. Uses localStorage to persist notes.

export default function App() {
  const STORAGE_KEY = "notes_app_v1";

  const [notes, setNotes] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setNotes(JSON.parse(raw));
    } catch (e) {
      console.error("Failed to load notes:", e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch (e) {
      console.error("Failed to save notes:", e);
    }
  }, [notes]);

  const filtered = notes
    .slice()
    .reverse()
    .filter((n) => n.title.toLowerCase().includes(query.toLowerCase()) || n.body.toLowerCase().includes(query.toLowerCase()));

  const activeNote = notes.find((n) => n.id === activeId) || filtered[0] || null;

  useEffect(() => {
    if (activeNote) setActiveId(activeNote.id);
  }, [query]);

  function createNote() {
    const id = Date.now().toString();
    const newNote = {
      id,
      title: "Untitled",
      body: "",
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setNotes((s) => [...s, newNote]);
    setActiveId(id);
  }

  function updateNote(id, patch) {
    setNotes((s) => s.map((n) => (n.id === id ? { ...n, ...patch, updatedAt: Date.now() } : n)));
  }

  function deleteNote(id) {
    const idx = notes.findIndex((n) => n.id === id);
    const newNotes = notes.filter((n) => n.id !== id);
    setNotes(newNotes);
    if (id === activeId) {
      // pick next available note
      const next = newNotes[newNotes.length - 1];
      setActiveId(next ? next.id : null);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto bg-white shadow-md rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-3">
        {/* Sidebar */}
        <aside className="md:col-span-1 border-r hidden md:block">
          <div className="p-4 flex items-center justify-between">
            <h1 className="text-lg font-semibold flex items-center gap-2">
              <FileText className="w-5 h-5" /> Notes
            </h1>
            <button
              onClick={createNote}
              className="inline-flex items-center gap-2 bg-slate-900 text-white px-3 py-1 rounded-lg text-sm"
              aria-label="Create note"
            >
              <Plus className="w-4 h-4" /> New
            </button>
          </div>

          <div className="p-3">
            <div className="relative mb-3">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search notes..."
                className="w-full pl-10 pr-3 py-2 rounded-lg border focus:outline-none"
              />
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </div>

            <div className="space-y-2 max-h-[60vh] overflow-auto pr-2">
              {filtered.length === 0 && <p className="text-sm text-slate-500">No notes yet — create one.</p>}

              {filtered.map((n) => (
                <button
                  key={n.id}
                  onClick={() => setActiveId(n.id)}
                  className={`w-full text-left p-3 rounded-lg flex items-start justify-between hover:bg-slate-50 ${
                    n.id === activeId ? "bg-slate-100" : ""
                  }`}
                >
                  <div>
                    <div className="font-medium truncate" title={n.title}>{n.title}</div>
                    <div className="text-xs text-slate-500 truncate">{n.body.slice(0, 80)}</div>
                  </div>
                  <div className="ml-3 flex-shrink-0 flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveId(n.id);
                        updateNote(n.id, { title: n.title + " (editing)" });
                      }}
                      className="p-1 rounded-md hover:bg-slate-100"
                      title="Quick edit"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm("Delete this note?")) deleteNote(n.id);
                      }}
                      className="p-1 rounded-md hover:bg-red-50"
                      title="Delete note"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Main area */}
        <main className="md:col-span-2 p-4 md:p-6">
          {/* Mobile header */}
          <div className="flex items-center justify-between md:hidden mb-4">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5" />
              <h2 className="font-semibold">Notes</h2>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={createNote} className="inline-flex items-center gap-2 bg-slate-900 text-white px-3 py-1 rounded-lg text-sm">
                <Plus className="w-4 h-4" /> New
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="md:col-span-1">
              <div className="border rounded-lg p-4 h-full flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-sm text-slate-600">Your notes</div>
                  <div className="text-xs text-slate-500">{notes.length} total</div>
                </div>

                <div className="flex-1 overflow-auto">
                  {filtered.length === 0 ? (
                    <div className="p-6 text-center text-slate-500">No notes — tap "New" to start.</div>
                  ) : (
                    <ul className="space-y-3">
                      {filtered.map((n) => (
                        <li key={n.id} className={`p-3 rounded-lg border ${n.id === activeId ? "border-slate-300 bg-slate-50" : ""}`}>
                          <button className="w-full text-left" onClick={() => setActiveId(n.id)}>
                            <div className="font-medium truncate">{n.title}</div>
                            <div className="text-xs text-slate-500 truncate">{n.body.slice(0, 140)}</div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </section>

            <section className="md:col-span-1">
              <div className="border rounded-lg p-4 h-full flex flex-col">
                {!activeNote ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-slate-500">
                    <div className="mb-3"><FileText className="w-10 h-10" /></div>
                    <div className="text-center">Select a note or create a new one.</div>
                  </div>
                ) : (
                  <>
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <input
                        value={activeNote.title}
                        onChange={(e) => updateNote(activeNote.id, { title: e.target.value })}
                        className="w-full text-lg font-semibold focus:outline-none"
                      />
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            updateNote(activeNote.id, { body: activeNote.body });
                            alert("Saved to localStorage");
                          }}
                          className="inline-flex items-center gap-2 px-3 py-1 rounded-lg border"
                        >
                          <Save className="w-4 h-4" /> Save
                        </button>
                        <button
                          onClick={() => {
                            if (confirm("Delete this note?")) deleteNote(activeNote.id);
                          }}
                          className="inline-flex items-center gap-2 px-2 py-1 rounded-lg border text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <textarea
                      value={activeNote.body}
                      onChange={(e) => updateNote(activeNote.id, { body: e.target.value })}
                      placeholder="Write something..."
                      className="flex-1 w-full min-h-[220px] resize-none focus:outline-none border rounded-md p-3"
                    />

                    <div className="mt-3 text-xs text-slate-500">
                      <div>Created: {new Date(activeNote.createdAt).toLocaleString()}</div>
                      <div>Updated: {new Date(activeNote.updatedAt).toLocaleString()}</div>
                    </div>
                  </>
                )}
              </div>
            </section>
          </div>
        </main>
      </div>

      <footer className="max-w-6xl mx-auto mt-4 text-xs text-slate-500">Notes are saved locally in your browser. No account needed.</footer>
    </div>
  );
}
