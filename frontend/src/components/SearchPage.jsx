import React, { useState } from 'react';
import axios from 'axios';
import { Search } from 'lucide-react';

const SearchPage = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [searching, setSearching] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query.trim()) return;

        setSearching(true);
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
        <div className="p-4 h-full flex flex-col">
            <div className="mb-6">
                <h2 className="text-2xl font-bold mb-4">Knowledge Base Search</h2>
                <form onSubmit={handleSearch} className="flex gap-2">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-3 text-slate-400" size={20} />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search guidelines (e.g., 'HER2 treatment', 'Luminal B')..."
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                        />
                    </div>
                    <button type="submit" className="btn btn-primary">
                        {searching ? 'Searching...' : 'Search'}
                    </button>
                </form>
            </div>

            <div className="flex-1 scrollable space-y-4">
                {results.length > 0 ? (
                    results.map((item, idx) => (
                        <div key={idx} className="card hover:border-blue-500/50 transition-colors">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-lg font-bold text-blue-400">{item.topic}</h3>
                                <span className="badge badge-success bg-blue-500/10 text-blue-300 border-blue-500/20 border">{item.id}</span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                <div>
                                    <span className="text-slate-500 block mb-1">Condition</span>
                                    <p className="text-slate-200">{item.condition}</p>
                                </div>
                                <div>
                                    <span className="text-slate-500 block mb-1">Recommendation</span>
                                    <p className="text-slate-200">{item.recommendation}</p>
                                </div>
                            </div>
                            <div className="mt-3 pt-3 border-t border-slate-700/50 text-xs text-slate-500">
                                Source: {item.source}
                            </div>
                        </div>
                    ))
                ) : (
                    !searching && query && <div className="text-center text-slate-500 mt-10">No results found.</div>
                )}

                {!query && (
                    <div className="text-center text-slate-600 mt-20">
                        <Search size={48} className="mx-auto mb-4 opacity-20" />
                        <p>Enter a query to search the NCCN/ESMO Guidelines Knowledge Base.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SearchPage;
