import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

const StatsDashboard = () => {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        axios.get('http://localhost:8002/stats')
            .then(res => setStats(res.data))
            .catch(err => console.error(err));
    }, []);

    if (!stats) return <div className="p-4 text-slate-400">Loading stats...</div>;

    const pieData = [
        { name: 'Compliant', value: stats.compliant_cases },
        { name: 'Non-Compliant', value: stats.non_compliant_cases },
    ];
    const COLORS = ['#10b981', '#ef4444'];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* KPI Cards */}
            <div className="col-span-1 md:col-span-2 grid grid-cols-4 gap-4 mb-4">
                <div className="card text-center">
                    <h3 className="text-slate-400 text-sm uppercase">Total Cases</h3>
                    <p className="text-3xl font-bold text-white">{stats.total_cases}</p>
                </div>
                <div className="card text-center">
                    <h3 className="text-slate-400 text-sm uppercase">Compliance Rate</h3>
                    <p className="text-3xl font-bold text-blue-400">{stats.compliance_rate}%</p>
                </div>
                <div className="card text-center">
                    <h3 className="text-slate-400 text-sm uppercase">Pass</h3>
                    <p className="text-3xl font-bold text-green-400">{stats.compliant_cases}</p>
                </div>
                <div className="card text-center">
                    <h3 className="text-slate-400 text-sm uppercase">Issues</h3>
                    <p className="text-3xl font-bold text-red-400">{stats.non_compliant_cases}</p>
                </div>
            </div>

            {/* Charts */}
            <div className="card h-64">
                <h3 className="text-lg font-bold mb-4">Compliance Overview</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {pieData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>

            <div className="card h-64">
                <h3 className="text-lg font-bold mb-4">Top Compliance Issues</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats.top_issues} layout="vertical">
                        <XAxis type="number" hide />
                        <YAxis dataKey="topic" type="category" width={100} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                        <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
                        <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default StatsDashboard;
