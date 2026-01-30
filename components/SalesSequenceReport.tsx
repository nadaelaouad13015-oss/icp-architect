
import React from 'react';
import { SalesSequence } from '../types';

export const SalesSequenceReport: React.FC<{ data: SalesSequence }> = ({ data }) => {
  return (
    <div className="space-y-12 py-8 animate-fade-in">
      <div className="border-l-8 border-emerald-600 pl-6">
        <h2 className="text-4xl font-black text-slate-900">Séquence de Prospection</h2>
        <p className="text-slate-500 text-lg">14 jours de multi-canal pour maximiser tes réponses.</p>
      </div>

      <div className="grid gap-4">
        {data.days.map((d, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col md:flex-row">
            <div className={`md:w-32 p-4 text-center flex flex-col justify-center items-center gap-1 ${
              d.channel.toLowerCase().includes('linkedin') ? 'bg-indigo-600 text-white' : 
              d.channel.toLowerCase().includes('email') ? 'bg-slate-900 text-white' : 'bg-emerald-600 text-white'
            }`}>
              <span className="text-xs uppercase font-black opacity-60">Jour</span>
              <span className="text-2xl font-black">{d.day}</span>
              <span className="text-[10px] font-bold uppercase tracking-widest">{d.channel}</span>
            </div>
            <div className="flex-1 p-6">
              <h4 className="font-bold text-slate-400 text-[10px] uppercase mb-1">Objectif: {d.goal}</h4>
              <p className="text-slate-700 whitespace-pre-wrap text-sm italic">"{d.message}"</p>
            </div>
          </div>
        ))}
      </div>

      <section className="bg-slate-50 p-8 rounded-2xl border-2 border-dashed border-slate-300">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
          <i className="fas fa-gift text-emerald-500"></i>
          Bonus Stratégiques
        </h3>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase text-slate-400">Objets Email (A/B Test)</p>
            {data.bonus.abTests.map((t, i) => (
              <div key={i} className="p-3 bg-white rounded-lg border border-slate-200 font-medium text-slate-700 text-sm">
                {t}
              </div>
            ))}
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-xs font-bold uppercase text-slate-400 mb-2">Relance Non-réponse</p>
              <p className="text-sm text-slate-600 italic">"{data.bonus.noResponseRelance}"</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase text-slate-400 mb-2">Clôture Élégante</p>
              <p className="text-sm text-slate-600 italic">"{data.bonus.elegantClose}"</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
