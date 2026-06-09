import React, { useState } from 'react';
import { Pin, Plus, X, RotateCcw } from 'lucide-react';

export default function NoteForm({
    onSubmit,
    editingNote,
    onCancelEdit,
    title, setTitle,
    content, setContent,
    category, setCategory,
    isImportant, setIsImportant
}) {
    const [isInputFocused, setIsInputFocused] = useState(false);
    const maxContentLength = 500;

    const handleClear = () => {
        setTitle('');
        setContent('');
        setCategory('Belajar');
        setIsImportant(false);
    };

    return (
        <div className="bg-white border border-stripi-hairline rounded-xl p-6 shadow-[0_1px_3px_rgba(0,55,112,0.08)] sticky top-24">
            <div className="mb-6">
                <h2 className="text-xl font-light text-stripi-ink tracking-tight">
                    {editingNote ? 'Mode Perbarui' : 'Catatan Baru'}
                </h2>
                <p className="text-xs text-stripi-ink-mute mt-1">
                    {editingNote ? 'Mengedit komponen data catatan terpilih.' : 'Simpan ide, tugas kuliah, atau jadwal praktikum Anda.'}
                </p>
            </div>

            {/* EVENT HANDLING 1: onSubmit */}
            <form onSubmit={onSubmit} className="space-y-4">
                <div>
                    <label className="block text-xs font-medium text-stripi-ink-secondary mb-1.5">Judul Catatan</label>
                    <input
                        type="text"
                        value={title}
                        // EVENT HANDLING 2 & 3: onChange & onBlur/onFocus untuk transisi border
                        onChange={(e) => setTitle(e.target.value)}
                        onFocus={() => setIsInputFocused(true)}
                        onBlur={() => setIsInputFocused(false)}
                        placeholder="e.g., Laporan Web Praktikum 5"
                        maxLength={50}
                        className={`w-full text-sm bg-white border rounded-md px-3.5 py-2 text-stripi-ink placeholder:text-slate-400 focus:outline-none transition-colors ${isInputFocused ? 'border-stripi-primary' : 'border-stripi-hairline-input'
                            }`}
                        required
                    />
                </div>

                <div>
                    <div className="flex justify-between items-center mb-1.5">
                        <label className="block text-xs font-medium text-stripi-ink-secondary">Isi Catatan</label>
                        {/* FITUR TAMBAHAN V: Character Counter */}
                        <span className="text-[11px] font-tabular text-stripi-ink-mute">
                            {content.length}/{maxContentLength} karakter
                        </span>
                    </div>
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Tulis ringkasan atau detail materi kuliah di sini..."
                        rows={5}
                        maxLength={maxContentLength}
                        className="w-full text-sm bg-white border border-stripi-hairline-input rounded-md px-3.5 py-2 text-stripi-ink placeholder:text-slate-400 focus:outline-none focus:border-stripi-primary transition-colors resize-none"
                        required
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-medium text-stripi-ink-secondary mb-1.5">Kategori</label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full text-sm bg-white border border-stripi-hairline-input rounded-md px-2 py-2 text-stripi-ink focus:outline-none focus:border-stripi-primary transition-colors"
                        >
                            <option value="Belajar">Belajar</option>
                            <option value="Kerja">Kerja</option>
                            <option value="Pribadi">Pribadi</option>
                        </select>
                    </div>

                    <div className="flex flex-col justify-end">
                        <button
                            type="button"
                            // EVENT HANDLING 4: onClick
                            onClick={() => setIsImportant(!isImportant)}
                            className={`w-full flex items-center justify-center gap-2 text-xs font-medium h-[38px] border rounded-md transition-all cursor-pointer ${isImportant
                                    ? 'bg-stripi-primary/10 border-stripi-primary text-stripi-primary-deep font-medium'
                                    : 'border-stripi-hairline text-stripi-ink-secondary hover:bg-slate-50'
                                }`}
                        >
                            <Pin size={14} className={isImportant ? 'fill-stripi-primary' : ''} />
                            {isImportant ? 'Prioritas Tinggi' : 'Set Penting'}
                        </button>
                    </div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                    <button
                        type="submit"
                        className="flex-1 bg-stripi-primary text-white text-sm font-medium py-2 px-4 rounded-full hover:bg-stripi-primary-deep active:bg-stripi-primary-press transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                        <Plus size={16} />
                        {editingNote ? 'Simpan Data' : 'Tambah Catatan'}
                    </button>

                    {/* CONDITIONAL RENDERING: Tombol pembatalan/reset dinamis */}
                    {editingNote ? (
                        <button
                            type="button"
                            onClick={onCancelEdit}
                            className="border border-stripi-hairline text-stripi-ink-secondary hover:bg-slate-50 p-2 rounded-full transition-colors cursor-pointer"
                            title="Batal Edit"
                        >
                            <X size={16} />
                        </button>
                    ) : (
                        (title || content) && (
                            <button
                                type="button"
                                onClick={handleClear}
                                className="border border-stripi-hairline text-stripi-ink-secondary hover:bg-slate-50 p-2 rounded-full transition-colors cursor-pointer"
                                title="Reset Form"
                            >
                                <RotateCcw size={16} />
                            </button>
                        )
                    )}
                </div>
            </form>
        </div>
    );
}
