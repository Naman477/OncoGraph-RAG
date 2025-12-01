import React from 'react';
import { AlertTriangle, CheckCircle, Info } from 'lucide-react';

const CompliancePanel = ({ result }) => {
    const { entities_detected, relevant_guidelines, compliance_report } = result;
    const isCompliant = compliance_report.status === "Compliant";

    return (
        <div className="space-y-6">
            {/* Compliance Status Card */}
            <div className={`card border-l-4 ${isCompliant ? 'border-l-green-500' : 'border-l-red-500'}`}>
                <div className="flex items-center gap-3 mb-2">
                    {isCompliant ? <CheckCircle className="text-green-500" /> : <AlertTriangle className="text-red-500" />}
                    <h3 className="text-lg font-bold">{compliance_report.status}</h3>
                </div>
                {compliance_report.issues.map((issue, idx) => (
                    <div key={idx} className="bg-red-500/10 text-red-200 p-3 rounded mt-2 text-sm">
                        <strong>{issue.severity}:</strong> {issue.message}
                    </div>
                ))}
                {isCompliant && <p className="text-green-400 text-sm">Adherence to clinical guidelines confirmed.</p>}
            </div>

            {/* Detected Entities */}
            <div>
                <h4 className="text-sm font-semibold text-slate-400 uppercase mb-2">Detected Concepts</h4>
                <div className="flex flex-wrap gap-2">
                    {entities_detected.map((entity, idx) => (
                        <span key={idx} className="badge bg-blue-500/20 text-blue-300 border border-blue-500/30">
                            {entity}
                        </span>
                    ))}
                </div>
            </div>

            {/* Relevant Guidelines (RAG Context) */}
            <div>
                <h4 className="text-sm font-semibold text-slate-400 uppercase mb-2">Relevant Guidelines (Graph + Vector)</h4>
                <div className="space-y-3">
                    {relevant_guidelines.map((g, idx) => (
                        <div key={idx} className="bg-slate-800 p-3 rounded border border-slate-700 text-sm">
                            <div className="flex justify-between items-start mb-1">
                                <span className="font-semibold text-blue-400">{g.topic}</span>
                                <span className="text-xs text-slate-500">{g.source}</span>
                            </div>
                            <p className="text-slate-300 mb-1"><strong className="text-slate-500">Condition:</strong> {g.condition}</p>
                            <p className="text-slate-300"><strong className="text-slate-500">Rec:</strong> {g.recommendation}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CompliancePanel;
