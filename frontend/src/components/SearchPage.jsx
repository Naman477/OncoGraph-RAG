import React, { useState } from 'react';
import axios from 'axios';
import { Search, BookOpen, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SearchPage = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [searching, setSearching] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query.trim()) return;

        setSearching(true);
        setHasSearched(true);
        try {
            const res = await axios.get(`http://localhost:8002/search?q=${query}`);
            setResults(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setSearching(false);
        }
    };

    return (
        <div className="h-full flex flex-col max-w-4xl mx-auto">
            <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-violet-400">
                    Knowledge Base
                </h2>
                <p className="text-slate-400">Search clinical guidelines and protocols</p>
            </div>

            <div className="mb-8 relative z-10">
                <form onSubmit={handleSearch} className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-violet-500 rounded-xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
                    <div className="relative flex items-center bg-surface border border-border rounded-xl overflow-hidden shadow-xl">
                        <Search className="ml-4 text-slate-400" size={20} />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search guidelines (e.g., 'HER2 treatment', 'Luminal B')..."
                            className="w-full bg-transparent border-none py-4 px-4 text-white placeholder-slate-500 focus:outline-none focus:ring-0 text-lg"
                        />
                        <button
                            type="submit"
                            disabled={searching}
                            className="mr-2 px-6 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {searching ? 'Searching...' : 'Search'}
                        </button>
                    </div>
                </form>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 pb-4">
                <AnimatePresence mode="popLayout">
                    {results.length > 0 ? (
                        <div className="space-y-4">
                            {results.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="bg-surface border border-border rounded-xl p-6 hover:border-primary/50 transition-all group shadow-lg"
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex items-center gap-2">
                                            <BookOpen size={18} className="text-blue-400" />
                                            <h3 className="text-lg font-bold text-slate-100 group-hover:text-blue-400 transition-colors">
                                                {item.topic}
                                            </h3>
                                        </div>
                                        <span className="px-2 py-1 rounded text-xs font-mono bg-slate-800 text-slate-400 border border-slate-700">
                                            ID: {item.id}
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                                        <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-800">
                                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Condition</span>
                                            <p className="text-slate-300 text-sm leading-relaxed">{item.condition}</p>
                                        </div>
                                        <div className="bg-emerald-900/10 p-3 rounded-lg border border-emerald-500/10">
                                            <span className="text-xs font-bold text-emerald-500/70 uppercase tracking-wider block mb-1">Recommendation</span>
                                            <p className="text-emerald-100/90 text-sm leading-relaxed">{item.recommendation}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between text-xs text-slate-500 pt-3 border-t border-border">
                                        <span>Source: {item.source}</span>
                                        <button className="flex items-center gap-1 hover:text-white transition-colors">
                                            View Details <ArrowRight size={12} />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        hasSearched && !searching && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex flex-col items-center justify-center h-64 text-slate-500"
                            >
                                <Search size={48} className="mb-4 opacity-20" />
                                <p>No results found for "{query}"</p>
                            </motion.div>
                        )
                    )}

                    {!hasSearched && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col items-center justify-center h-64 text-slate-600"
                        >
                            <BookOpen size={64} className="mb-6 opacity-10" />
                            <p className="text-lg font-medium mb-2">Search the Knowledge Base</p>
                            <p className="text-sm max-w-md text-center opacity-70">
                                Access clinical guidelines, treatment protocols, and medical research from verified sources.
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default SearchPage;
