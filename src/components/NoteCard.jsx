import React from 'react';
import { Pin, Edit3, Trash2 } from 'lucide-react';

export default function NoteCard({ note, onEdit, onDelete, onTogglePin }) {
    return (
        <div
            className={`border rounded-xl p-5 flex flex-col justify-between transition-all relative group overflow-hidden ${note.isImportant
                    // CONDITIONAL RENDERING: Modifikasi tema warna khusus cream-band jika disematkan/penting
                    ? 'bg-stripi-canvas-cream/40 border-[#9b6829]/20 shadow-[0_4px_12px_rgba(155,104,41,0.04)]'
                    : 'bg-white border-stripi-hairline hover:border-stripi-hairline-input shadow-[0_1px_3px_rgba(0,55,112,0.08)]'
                }`}
        >
            <div>
                <div className="flex items-start justify-between gap-4 mb-3">
                    <span className={`text-[10px] uppercase font-semibold tracking-wider px-2 py-0.5 rounded-full ${note.category === 'Belajar' ? 'bg-blue-50 text-blue-600' :
                            note.category === 'Kerja' ? 'bg-purple-50 text-purple-600' :
                                'bg-emerald-50 text-emerald-600'
                        }`}>
                        {note.category}
                    </span>

                    <button
                        onClick={() => onTogglePin(note.id)}
                        className={`p-1 rounded-md transition-colors cursor-pointer ${note.isImportant ? 'text-[#9b6829]' : 'text-slate-300 hover:text-slate-500'
                            }`}
                        title={note.isImportant ? "Lepas Sematan" : "Sematkan di Atas"}
                    >
                        <Pin size={15} className={note.isImportant ? 'fill-[#9b6829]' : ''} />
                    </button>
                </div>

                <div className="space-y-1.5 mb-4">
                    <h3 className="text-base font-medium text-stripi-ink leading-snug tracking-tight break-words">
                        {note.title}
                    </h3>
                    <p className="text-sm text-stripi-ink-secondary font-light leading-relaxed whitespace-pre-wrap break-words">
                        {note.content}
                    </p>
                </div>
            </div>

            <div className="pt-3 border-t border-stripi-hairline flex items-center justify-between text-[11px] text-stripi-ink-mute font-tabular">
                <div className="flex flex-col">
                    <span>Dibuat: {note.createdAt}</span>
                    {note.updatedAt !== note.createdAt && (
                        <span className="text-stripi-primary font-medium">Diedit: {note.updatedAt}</span>
                    )}
                </div>

                {/* Kontrol aksi mikro: Tampil mulus dengan CSS hover group opacity */}
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                        onClick={() => onEdit(note)}
                        className="p-1.5 text-stripi-ink-secondary hover:text-stripi-primary hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
                        title="Edit Catatan"
                    >
                        <Edit3 size={14} />
                    </button>
                    <button
                        onClick={() => onDelete(note.id)}
                        className="p-1.5 text-stripi-ink-secondary hover:text-red-600 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                        title="Hapus Catatan"
                    >
                        <Trash2 size={14} />
                    </button>
                </div>
            </div>
        </div>
    );
}
