import React from 'react';

const TranscriptView = ({ transcript }) => {
    // Split by newlines to show dialogue
    const lines = transcript.transcript.split('\n');

    return (
        <div className="space-y-4">
            <div className="border-b border-slate-700 pb-2 mb-4">
                <h3 className="text-lg font-semibold text-blue-400">{transcript.diagnosis}</h3>
                <p className="text-sm text-slate-400">Patient ID: {transcript.patient_id}</p>
            </div>

            <div className="space-y-3">
                {lines.map((line, idx) => {
                    const [speaker, ...text] = line.split(':');
                    return (
                        <div key={idx} className="flex gap-3">
                            <div className="min-w-[60px] font-bold text-slate-300 text-sm">{speaker}:</div>
                            <div className="text-slate-200 bg-slate-800/50 p-2 rounded-lg rounded-tl-none w-full">
                                {text.join(':')}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default TranscriptView;
