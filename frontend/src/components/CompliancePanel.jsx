import React from 'react';
import { AlertTriangle, CheckCircle, Info, BookOpen, AlertOctagon } from 'lucide-react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

const CompliancePanel = ({ result }) => {
    const { entities_detected, relevant_guidelines, compliance_report } = result;
    const isCompliant = compliance_report.status === "Compliant";

    return (
        <div className="space-y-6">
            {/* Compliance Status Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className={clsx(
                    "rounded-xl p-5 border-l-4 shadow-lg transition-all",
                    isCompliant
                        ? "bg-emerald-900/20 border-l-emerald-500 border border-emerald-500/20"
                        : "bg-red-900/20 border-l-red-500 border border-red-500/20"
                )}
            >
                <div className="flex items-center gap-3 mb-3">
                    {isCompliant
                        ? <CheckCircle className="text-emerald-400 w-8 h-8" />
                        : <AlertOctagon className="text-red-400 w-8 h-8" />
                    }
                    <div>
                        <h3 className={clsx("text-xl font-bold", isCompliant ? "text-emerald-400" : "text-red-400")}>
                            {compliance_report.status}
                        </h3>
                        <p className="text-sm text-slate-400">
                            {isCompliant ? "Adherence to clinical guidelines confirmed." : "Potential deviations detected."}
                        </p>
                    </div>
                </div>

                {compliance_report.issues.length > 0 && (
                    <div className="mt-4 space-y-2">
                        {compliance_report.issues.map((issue, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-red-950/40 text-red-200 p-3 rounded-lg border border-red-500/20 text-sm flex gap-2 items-start"
                            >
                                <AlertTriangle size={16} className="mt-0.5 flex-shrink-0 text-red-400" />
                                <div>
                                    <strong className="text-red-300 uppercase text-xs tracking-wider">{issue.severity}:</strong>
                                    <span className="ml-2">{issue.message}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </motion.div>

            {/* Detected Entities */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <Info size={14} /> Detected Concepts
                </h4>
                <div className="flex flex-wrap gap-2">
                    {entities_detected.map((entity, idx) => (
                        <span
                            key={idx}
                            className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20 text-sm font-medium hover:bg-blue-500/20 transition-colors cursor-default"
                        >
                            {entity}
                        </span>
                    ))}
                </div>
            </motion.div>

            {/* Relevant Guidelines (RAG Context) */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <BookOpen size={14} /> Relevant Guidelines
                </h4>
                <div className="space-y-3">
                    {relevant_guidelines.map((g, idx) => (
                        <div
                            key={idx}
                            className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-all group"
                        >
                            <div className="flex justify-between items-start mb-2">
                                <span className="font-semibold text-blue-400 group-hover:text-blue-300 transition-colors">{g.topic}</span>
                                <span className="text-xs font-mono text-slate-500 bg-slate-900 px-2 py-0.5 rounded">{g.source}</span>
                            </div>
                            <div className="space-y-2 text-sm">
                                <div className="flex gap-2">
                                    <span className="text-slate-500 font-medium min-w-[70px]">Condition:</span>
                                    <span className="text-slate-300">{g.condition}</span>
                                </div>
                                <div className="flex gap-2">
                                    <span className="text-slate-500 font-medium min-w-[70px]">Rec:</span>
                                    <span className="text-emerald-300/90">{g.recommendation}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
};

export default CompliancePanel;
