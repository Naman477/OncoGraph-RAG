import React from 'react';
import { FileText, User, Stethoscope } from 'lucide-react';
import { motion } from 'framer-motion';

const TranscriptView = ({ transcript }) => {
    if (!transcript) return null;

    // Split transcript into turns if possible, or just paragraphs
    const paragraphs = transcript.transcript.split('\n').filter(p => p.trim());

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-700 pb-4">
                <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <User size={20} className="text-blue-400" />
                        Patient: {transcript.patient_id}
                    </h3>
                    <p className="text-sm text-slate-400 mt-1">
                        Consultation Transcript
                    </p>
                </div>
                <div className="bg-slate-800 px-3 py-1 rounded-full text-xs font-mono text-slate-300 border border-slate-700">
                    ID: {transcript.id}
                </div>
            </div>

            <div className="space-y-4">
                {paragraphs.map((para, idx) => {
                    const isDoctor = para.toLowerCase().startsWith('doctor:') || para.toLowerCase().startsWith('dr:');
                    const isPatient = para.toLowerCase().startsWith('patient:') || para.toLowerCase().startsWith('pt:');

                    let content = para;
                    if (isDoctor) content = para.replace(/^(doctor:|dr:)\s*/i, '');
                    if (isPatient) content = para.replace(/^(patient:|pt:)\s*/i, '');

                    return (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className={`flex gap-4 ${isDoctor ? 'flex-row-reverse' : ''}`}
                        >
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${isDoctor ? 'bg-blue-600' : 'bg-emerald-600'}`}>
                                {isDoctor ? <Stethoscope size={16} className="text-white" /> : <User size={16} className="text-white" />}
                            </div>

                            <div className={`flex-1 p-4 rounded-2xl text-sm leading-relaxed ${isDoctor
                                    ? 'bg-blue-900/30 border border-blue-800/50 rounded-tr-none text-blue-100'
                                    : 'bg-slate-800/50 border border-slate-700 rounded-tl-none text-slate-200'
                                }`}>
                                <span className="block text-xs font-bold mb-1 opacity-70 uppercase tracking-wider">
                                    {isDoctor ? 'Doctor' : 'Patient'}
                                </span>
                                {content}
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

export default TranscriptView;
