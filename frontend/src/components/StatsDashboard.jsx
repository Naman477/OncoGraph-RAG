import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { motion } from 'framer-motion';
import { Activity, AlertTriangle, CheckCircle, FileText } from 'lucide-react';

const StatsDashboard = () => {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        axios.get('http://localhost:8002/stats')
            .then(res => setStats(res.data))
            .catch(err => console.error(err));
    }, []);

    if (!stats) return (
        <div className="flex items-center justify-center h-full text-slate-400 gap-2">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-slate-400"></div>
            Loading analytics...
        </div>
    );

    const pieData = [
        { name: 'Compliant', value: stats.compliant_cases },
        { name: 'Non-Compliant', value: stats.non_compliant_cases },
    ];
    const COLORS = ['#10b981', '#ef4444'];

    const StatCard = ({ title, value, icon: Icon, color, delay }) => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            className="bg-surface border border-border rounded-xl p-5 shadow-lg relative overflow-hidden group"
        >
            <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity ${color}`}>
                <Icon size={64} />
            </div>
            <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">{title}</h3>
            <p className={`text-3xl font-bold ${color.replace('bg-', 'text-')}`}>{value}</p>
        </motion.div>
    );

    return (
        <div className="space-y-6 pb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard title="Total Cases" value={stats.total_cases} icon={FileText} color="text-white" delay={0} />
                <StatCard title="Compliance Rate" value={`${stats.compliance_rate}%`} icon={Activity} color="text-blue-400" delay={0.1} />
                <StatCard title="Compliant" value={stats.compliant_cases} icon={CheckCircle} color="text-emerald-400" delay={0.2} />
                <StatCard title="Issues Found" value={stats.non_compliant_cases} icon={AlertTriangle} color="text-red-400" delay={0.3} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="bg-surface border border-border rounded-xl p-6 shadow-lg h-80"
                >
                    <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                        <Activity size={20} className="text-blue-400" />
                        Compliance Overview
                    </h3>
                    <ResponsiveContainer width="100%" height="80%">
                        <PieChart>
                            <Pie
                                data={pieData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                                stroke="none"
                            >
                                {pieData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                                itemStyle={{ color: '#f8fafc' }}
                            />
                            <Legend verticalAlign="bottom" height={36} />
                        </PieChart>
                    </ResponsiveContainer>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="bg-surface border border-border rounded-xl p-6 shadow-lg h-80"
                >
                    <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                        <AlertTriangle size={20} className="text-red-400" />
                        Top Compliance Issues
                    </h3>
                    <ResponsiveContainer width="100%" height="80%">
                        <BarChart data={stats.top_issues} layout="vertical" margin={{ left: 20 }}>
                            <XAxis type="number" hide />
                            <YAxis
                                dataKey="topic"
                                type="category"
                                width={120}
                                tick={{ fill: '#94a3b8', fontSize: 11 }}
                                tickLine={false}
                                axisLine={false}
                            />
                            <Tooltip
                                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                                itemStyle={{ color: '#f8fafc' }}
                            />
                            <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20}>
                                {stats.top_issues.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#3b82f6' : '#60a5fa'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>
            </div>
        </div>
    );
};

export default StatsDashboard;
