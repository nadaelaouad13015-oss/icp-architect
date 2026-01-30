
import React from 'react';
import { PowerSystem } from '../types';

export const PowerSystemReport: React.FC<{ data: PowerSystem }> = ({ data }) => {
  return (
    <div className="space-y-12 py-8 animate-fade-in">
      <div className="border-l-8 border-purple-600 pl-6">
        <h2 className="text-4xl font-black text-slate-900">ICP Power System</h2>
        <p className="text-slate-500 text-lg">Le système avancé pour transformer l'intention en conversion.</p>
      </div>

      {/* 1. ICP PRÉDICTIF */}
      <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
          <i className="fas fa-crystal-ball text-purple-600"></i>
          1. ICP Prédictif (Signaux d'intention)
        </h3>
        <div className="grid gap-4">
          {data.predictive.map((p, i) => (
            <div key={i} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 gap-4">
              <div className="flex-1">
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                  p.priority === 'Haute' ? 'bg-rose-100 text-rose-700' : 
                  p.priority === 'Moyenne' ? 'bg-amber-100 text-amber-700' : 'bg-slate-200 text-slate-700'
                }`}>
                  Priorité {p.priority}
                </span>
                <h4 className="font-bold text-slate-800 mt-1">{p.signal}</h4>
                <p className="text-sm text-slate-500 italic">"{p.example}"</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. MESSAGING PAR MATURITÉ */}
      <section className="space-y-6">
        <h3 className="text-2xl font-bold flex items-center gap-3">
          <i className="fas fa-bullseye text-indigo-600"></i>
          2. Messaging par Maturité Business
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {(['launch', 'traction', 'scaling'] as const).map(key => (
            <div key={key} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col h-full">
              <h4 className="font-black text-indigo-600 uppercase tracking-widest text-xs mb-4">{key === 'launch' ? 'Lancement' : key === 'traction' ? 'Traction' : 'Scaling'}</h4>
              <div className="space-y-4 flex-1">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Accroche</p>
                  <p className="text-sm font-medium text-slate-700 italic">"{data.maturityMessaging[key].hook}"</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">LinkedIn</p>
                  <p className="text-xs text-slate-500 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">{data.maturityMessaging[key].linkedin}</p>
                </div>
              </div>
              <p className="mt-4 text-[10px] font-bold text-emerald-600 uppercase">Closing: {data.maturityMessaging[key].closing}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. STRESS TEST */}
      <section className="bg-rose-50 p-8 rounded-2xl border border-rose-100">
        <h3 className="text-2xl font-bold text-rose-800 mb-6 flex items-center gap-3">
          <i className="fas fa-vial"></i>
          3. ICP Stress Test
        </h3>
        <div className="grid gap-6">
          {data.stressTest.map((s, i) => (
            <div key={i} className="bg-white p-5 rounded-xl shadow-sm border border-rose-200">
              <h4 className="font-bold text-rose-900 mb-2">{s.scenario}</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <p><span className="font-bold text-rose-600">Risque:</span> {s.risk}</p>
                <p><span className="font-bold text-rose-600">Ajustement:</span> {s.adjustment}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. PARCOURS D'ACHAT */}
      <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
          <i className="fas fa-map-signs text-emerald-600"></i>
          4. Parcours d'Achat (5 Étapes)
        </h3>
        <div className="relative space-y-8 before:absolute before:inset-y-0 before:left-4 before:w-0.5 before:bg-slate-100">
          {data.buyingJourney.map((step, i) => (
            <div key={i} className="relative pl-12">
              <div className="absolute left-0 top-0 w-8 h-8 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center font-black text-sm border-2 border-white shadow-sm">
                {i+1}
              </div>
              <h4 className="font-bold text-slate-800">{step.stage}</h4>
              <div className="grid md:grid-cols-2 gap-4 mt-2 text-sm text-slate-600">
                <p><span className="font-bold text-emerald-600 block text-[10px] uppercase">Question Clé</span> {step.question}</p>
                <p><span className="font-bold text-emerald-600 block text-[10px] uppercase">Message Tactique</span> {step.message}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. OBJECTIONS CACHÉES */}
      <section className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl">
        <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
          <i className="fas fa-user-secret text-indigo-400"></i>
          5. Objections Cachées (Psychologie)
        </h3>
        <div className="grid gap-4">
          {data.hiddenObjections.map((obj, i) => (
            <div key={i} className="bg-white/5 p-5 rounded-xl border border-white/10">
              <p className="text-indigo-300 font-bold text-sm mb-1 italic">"{obj.thought}"</p>
              <p className="text-xs text-slate-400 mb-3"><span className="text-white">Le frein business:</span> {obj.hurdle}</p>
              <div className="bg-indigo-500/20 p-3 rounded-lg text-sm text-indigo-100">
                <span className="font-bold text-white">Réponse Émotionnelle:</span> {obj.response}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. COPY-PASTE PACK */}
      <section className="bg-indigo-50 p-8 rounded-2xl border border-indigo-100">
        <h3 className="text-2xl font-bold text-indigo-900 mb-8 flex items-center gap-3">
          <i className="fas fa-copy"></i>
          6. Copy-Paste Pack (Conversion Immédiate)
        </h3>
        <div className="space-y-8">
          <div>
            <h4 className="text-sm font-black text-indigo-400 uppercase mb-4 tracking-tighter">Posts LinkedIn Prêts à l'emploi</h4>
            <div className="grid md:grid-cols-3 gap-4">
              {data.copyPaste.linkedinPosts.map((post, i) => (
                <div key={i} className="bg-white p-4 rounded-xl shadow-sm text-xs text-slate-600 border border-indigo-200 h-48 overflow-y-auto whitespace-pre-wrap">
                  {post}
                </div>
              ))}
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-indigo-200">
              <h4 className="text-xs font-black text-indigo-400 uppercase mb-2">Cold Email</h4>
              <div className="text-xs text-slate-600 whitespace-pre-wrap italic leading-relaxed">
                {data.copyPaste.coldEmail}
              </div>
            </div>
            <div className="space-y-4">
               <div className="bg-white p-6 rounded-xl shadow-sm border border-indigo-200">
                <h4 className="text-xs font-black text-indigo-400 uppercase mb-2">Message DM</h4>
                <p className="text-xs text-slate-600 font-medium">"{data.copyPaste.dmMessage}"</p>
              </div>
              <div className="bg-indigo-600 text-white p-6 rounded-xl shadow-sm">
                <h4 className="text-xs font-black text-indigo-300 uppercase mb-2">Landing Hook (H1)</h4>
                <p className="text-lg font-bold">"{data.copyPaste.landingHook}"</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
