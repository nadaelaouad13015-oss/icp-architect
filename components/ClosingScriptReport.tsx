
import React from 'react';
import { ClosingScript } from '../types';

export const ClosingScriptReport: React.FC<{ data: ClosingScript }> = ({ data }) => {
  return (
    <div className="space-y-12 py-8 animate-fade-in">
      <div className="border-l-8 border-rose-600 pl-6">
        <h2 className="text-4xl font-black text-slate-900">Script de Closing Call</h2>
        <p className="text-slate-500 text-lg">Convertis tes prospects qualifiés en clients engagés.</p>
      </div>

      <div className="grid gap-8">
        <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-xl font-bold mb-4 text-indigo-600">1. Introduction (Le Cadre)</h3>
          <p className="text-slate-600 italic leading-relaxed">"{data.intro}"</p>
        </section>

        <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-xl font-bold mb-6 text-indigo-600">2. Découverte (Questions Puissantes)</h3>
          <div className="grid gap-3">
            {data.discoveryQuestions.map((q, i) => (
              <div key={i} className="flex gap-4 items-center p-4 bg-slate-50 rounded-xl border border-slate-100">
                <span className="w-6 h-6 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold text-xs">{i+1}</span>
                <p className="font-medium text-slate-700 text-sm">{q}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="grid md:grid-cols-2 gap-8">
          <section className="bg-emerald-50 p-8 rounded-2xl border border-emerald-100">
            <h3 className="text-xl font-bold mb-4 text-emerald-800">3. Reformulation</h3>
            <p className="text-emerald-900/70 text-sm italic">"{data.reformulation}"</p>
          </section>
          <section className="bg-indigo-900 text-white p-8 rounded-2xl shadow-xl">
            <h3 className="text-xl font-bold mb-4 text-indigo-300">4. Proposition de Valeur</h3>
            <p className="text-indigo-100 leading-relaxed font-medium">"{data.valueProp}"</p>
          </section>
        </div>

        <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-xl font-bold mb-6 text-rose-600">5. Traitement des Objections</h3>
          <div className="grid gap-4">
            {data.objectionHandling.map((obj, i) => (
              <div key={i} className="border-b border-slate-100 pb-4 last:border-0">
                <p className="font-bold text-slate-800 mb-1">{obj.objection}</p>
                <p className="text-slate-500 text-sm italic">"{obj.response}"</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-slate-900 p-8 rounded-2xl text-center text-white">
          <h3 className="text-xl font-bold mb-4">6. Le Closing Soft</h3>
          <p className="text-2xl font-black text-indigo-400 mb-6 italic">"{data.softClosing}"</p>
          <div className="text-xs text-slate-400 uppercase tracking-widest font-bold">
            Engagement verbal & Prochaines étapes
          </div>
        </section>
      </div>
    </div>
  );
};
