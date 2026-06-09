import React from 'react';
import { FileText } from 'lucide-react';

export default function Header({ totalNotes, importantNotes }) {
    return (
        <header className="relative z-10 border-b border-stripi-hairline bg-white/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-stripi-primary flex items-center justify-center text-white shadow-sm">
                        <FileText size={18} />
                    </div>
                    <span className="text-xl font-light tracking-tight text-stripi-ink">
                        Stripi<span className="font-medium text-stripi-primary">Notes</span>
                    </span>
                </div>

                {/* STATISTIK: Menggunakan font-tabular untuk stabilitas render numerik */}
                <div className="flex items-center gap-6 text-sm font-tabular text-stripi-ink-mute">
                    <div>
                        Total Catatan: <span className="font-medium text-stripi-ink">{totalNotes}</span>
                    </div>
                    <div className="w-px h-4 bg-stripi-hairline" />
                    <div>
                        Penting: <span className="font-medium text-stripi-primary">{importantNotes}</span>
                    </div>
                </div>
            </div>
        </header>
    );
}
