import React, { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';
import Header from './components/Header';
import NoteForm from './components/NoteForm';
import WorkspaceController from './components/WorkspaceController';
import NoteCard from './components/NoteCard';

export default function App() {
  // --- 1. HOOK STATE MANAGEMENT ---
  // USEEFFECT & LOCALSTORAGE: Memuat data secara aman saat pertama kali render mount
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('stripi_notes_v4');
    return saved ? JSON.parse(saved) : [];
  });

  // State sinkronisasi untuk jembatan data form input
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Belajar');
  const [isImportant, setIsImportant] = useState(false);

  // Filter & Control States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [editingNote, setEditingNote] = useState(null);

  // --- 2. HOOK EFFECT (SIDE EFFECTS) ---
  // USEEFFECT & LOCALSTORAGE: Otomatis eksekusi penyimpanan data ter-update
  useEffect(() => {
    localStorage.setItem('stripi_notes_v4', JSON.stringify(notes));
  }, [notes]);

  // --- 3. OPERASI CRUD & HANDLER ---
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const timestamp = new Date().toLocaleString('id-ID', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });

    if (editingNote) {
      // CRUD: UPDATE OPERATION
      setNotes(prevNotes => prevNotes.map(item =>
        item.id === editingNote.id
          ? { ...item, title: title.trim(), content: content.trim(), category, isImportant, updatedAt: timestamp }
          : item
      ));
      setEditingNote(null);
    } else {
      // CRUD: CREATE OPERATION
      const newNote = {
        id: Date.now(),
        title: title.trim(),
        content: content.trim(),
        category,
        isImportant,
        createdAt: timestamp,
        updatedAt: timestamp
      };
      setNotes(prevNotes => [newNote, ...prevNotes]);
    }

    // Reset Form Input
    handleCancelEdit();
  };

  // CRUD: READ DATA PRE-POPULATION
  const handleTriggerEdit = (note) => {
    setEditingNote(note);
    setTitle(note.title);
    setContent(note.content);
    setCategory(note.category);
    setIsImportant(note.isImportant);
  };

  // CRUD: DELETE OPERATION
  const handleDeleteNote = (id) => {
    if (window.confirm('Hapus item catatan ini secara permanen? Data lokal akan hilang.')) {
      setNotes(prevNotes => prevNotes.filter(item => item.id !== id));
      if (editingNote?.id === id) handleCancelEdit();
    }
  };

  const handleTogglePin = (id) => {
    setNotes(prevNotes => prevNotes.map(item =>
      item.id === id ? { ...item, isImportant: !item.isImportant } : item
    ));
  };

  const handleCancelEdit = () => {
    setEditingNote(null);
    setTitle('');
    setContent('');
    setCategory('Belajar');
    setIsImportant(false);
  };

  // --- 4. DATA PROCESSING ALGORITHMS ---
  const filteredNotes = notes.filter(item => {
    const searchMatch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.content.toLowerCase().includes(searchQuery.toLowerCase());
    const categoryMatch = selectedCategory === 'All' || item.category === selectedCategory;
    return searchMatch && categoryMatch;
  });

  // FITUR TAMBAHAN IV: Catatan Penting dipisahkan & otomatis selalu berada di susunan teratas
  const sortedNotes = [...filteredNotes].sort((a, b) => {
    if (a.isImportant && !b.isImportant) return -1;
    if (!a.isImportant && b.isImportant) return 1;
    return b.id - a.id;
  });

  return (
    <div className="min-h-screen bg-stripi-canvas-soft relative">
      {/* BRANDING EFFECT: Stripi Gradient Mesh Backdrop Band */}
      <div className="absolute top-0 left-0 right-0 h-[38vh] bg-gradient-to-r from-[#f5e9d4] via-[#f96bee] to-[#533afd] opacity-15 blur-[120px] pointer-events-none z-0" />

      <Header
        totalNotes={notes.length}
        importantNotes={notes.filter(n => n.isImportant).length}
      />

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* KIRI: Manajemen Capture Form */}
        <section className="lg:col-span-4">
          <NoteForm
            onSubmit={handleSubmit}
            editingNote={editingNote}
            onCancelEdit={handleCancelEdit}
            title={title} setTitle={setTitle}
            content={content} setContent={setContent}
            category={category} setCategory={setCategory}
            isImportant={isImportant} setIsImportant={setIsImportant}
          />
        </section>

        {/* KANAN: Manajemen Workspace Grid */}
        <section className="lg:col-span-8 space-y-6">
          <WorkspaceController
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />

          {sortedNotes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sortedNotes.map(note => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onEdit={handleTriggerEdit}
                  onDelete={handleDeleteNote}
                  onTogglePin={handleTogglePin}
                />
              ))}
            </div>
          ) : (
            /* CONDITIONAL RENDERING: Tampilan kreatif saat workspace kosong */
            <div className="bg-white border border-stripi-hairline rounded-xl py-16 px-4 text-center shadow-[0_1px_3px_rgba(0,55,112,0.08)] flex flex-col items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-stripi-canvas-soft flex items-center justify-center text-stripi-ink-mute mb-4">
                {searchQuery || selectedCategory !== 'All' ? <AlertCircle size={22} /> : <CheckCircle size={22} />}
              </div>
              <h3 className="text-base font-medium text-stripi-ink">
                {searchQuery || selectedCategory !== 'All' ? 'Pencarian tidak ditemukan' : 'Workspace Kosong'}
              </h3>
              <p className="text-sm text-stripi-ink-mute max-w-xs mt-1">
                {searchQuery || selectedCategory !== 'All'
                  ? 'Ganti kata kunci pencarian atau reset filter kategori untuk memuat ulang.'
                  : 'Gunakan panel form input di sisi kiri untuk menyimpan catatan baru.'}
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
