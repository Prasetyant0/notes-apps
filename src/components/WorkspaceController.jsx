import React from 'react';
import { Search, X } from 'lucide-react';

export default function WorkspaceController({
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory
}) {
    const categories = ['All', 'Belajar', 'Kerja', 'Pribadi'];

    return (
        <div className="bg-white border border-stripi-hairline rounded-xl p-4 shadow-[0_1px_3px_rgba(0,55,112,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">

            {/* FITUR TAMBAHAN III: Live Search Text Filter */}
            <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stripi-ink-mute" size={16} />
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari judul atau isi catatan..."
                    className="w-full text-sm bg-stripi-canvas-soft border border-stripi-hairline rounded-full pl-10 pr-4 py-1.5 text-stripi-ink placeholder:text-slate-400 focus:outline-none focus:border-stripi-primary focus:bg-white transition-all"
                />
                {searchQuery && (
                    <button
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-stripi-ink-mute hover:text-stripi-ink cursor-pointer"
                    >
                        <X size={14} />
                    </button>
                )}
            </div>

            {/* FITUR TAMBAHAN II: Kategori / Label filter tabs */}
            <div className="flex items-center gap-1.5 self-start sm:self-auto">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all cursor-pointer ${selectedCategory === cat
                                ? 'bg-stripi-primary text-white shadow-sm'
                                : 'text-stripi-ink-mute hover:text-stripi-ink bg-stripi-canvas-soft'
                            }`}
                    >
                        {cat === 'All' ? 'Semua' : cat}
                    </button>
                ))}
            </div>
        </div>
    );
}
