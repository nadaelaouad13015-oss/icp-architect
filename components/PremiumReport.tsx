
import React from 'react';
import { PremiumICP } from '../types';

interface PremiumReportProps {
  data: PremiumICP;
}

export const PremiumReport: React.FC<PremiumReportProps> = ({ data }) => {
  return (
    <div className="space-y-16 py-10 animate-fade-in">
      <div className="flex flex-col md:flex-row items-center gap-10 bg-white p-10 rounded-[3rem] premium-shadow border border-slate-100">
        <div className="relative">
          <div className="w-32 h-32 rounded-[2.5rem] bg-indigo-600 flex items-center justify-center text-white text-4xl font-black shadow-[0_20px_40px_-10px_rgba(79,70,229,0.5)]">
            {data.clarityScore.score}
          </div>
          <div className="absolute -bottom-2 -right-2 bg-slate-900 text-white text-[10px] font-black px-3 py-1 rounded-full border-4 border-white">/10</div>
        </div>
        <div className="space-y-2 text-center md:text-left">
          <h3 className="text-3xl font-black text-slate-900 tracking-tighter">Score de Clarté Stratégique</h3>
          <p className="text-slate-500 text-lg leading-relaxed italic max-w-2xl">"{data.clarityScore.recommendation}"</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        <section className="bg-white p-10 rounded-[3rem] premium-shadow border border-slate-100">
          <h3 className="text-xl font-black mb-8 text-slate-900 flex items-center gap-4 uppercase tracking-widest text-[12px]">
            <div className="w-10 h-10 bg-slate-50 rounded-2xl flex items-center justify-center text-indigo-500">
              <i className="fas fa-map-pin"></i>
            </div>
            Zone d'Acquisition
          </h3>
          <p className="text-slate-600 leading-relaxed font-medium text-lg">{data.location}</p>
        </section>

        <section className="bg-white p-10 rounded-[3rem] premium-shadow border border-slate-100">
          <h3 className="text-xl font-black mb-8 text-slate-900 flex items-center gap-4 uppercase tracking-widest text-[12px]">
            <div className="w-10 h-10 bg-slate-50 rounded-2xl flex items-center justify-center text-amber-500">
              <i className="fas fa-bolt"></i>
            </div>
            Signaux de Timing
          </h3>
          <ul className="space-y-4">
            {data.triggers.map((t, i) => (
              <li key={i} className="flex gap-4 items-start group">
                <div className="w-6 h-6 rounded-lg bg-amber-50 flex items-center justify-center text-[10px] text-amber-600 font-black mt-0.5 group-hover:bg-amber-500 group-hover:text-white transition-all">{i+1}</div>
                <p className="text-slate-600 font-medium">{t}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="bg-white p-12 rounded-[3.5rem] premium-shadow border border-slate-100 overflow-hidden">
        <h3 className="text-xl font-black mb-10 text-slate-900 flex items-center gap-4 uppercase tracking-widest text-[12px]">
          <div className="w-10 h-10 bg-slate-50 rounded-2xl flex items-center justify-center text-rose-500">
            <i className="fas fa-shield-halved"></i>
          </div>
          Arsenal de Traitement des Objections
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Objection Dominante</th>
                <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest pl-10">Réponse de Force</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {data.objections.map((obj, i) => (
                <tr key={i} className="group hover:bg-slate-50 transition-colors">
                  <td className="py-8 pr-10 align-top">
                    <p className="font-extrabold text-slate-900 text-lg leading-tight group-hover:text-indigo-600 transition-colors">{obj.objection}</p>
                  </td>
                  <td className="py-8 pl-10 align-top border-l border-slate-50">
                    <p className="serif-italic text-xl text-slate-600 leading-relaxed italic">"{obj.response}"</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-slate-900 text-white p-12 md:p-16 rounded-[4rem] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
        
        <h3 className="text-2xl font-black mb-12 flex items-center gap-5 border-b border-white/10 pb-8">
          <i className="fas fa-paper-plane text-indigo-400"></i>
          Messaging de Conversion
        </h3>
        
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-10">
            <div className="space-y-4">
              <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em] block">LinkedIn Hook</span>
              <div className="bg-white/5 p-8 rounded-3xl border border-white/10 italic text-slate-200 text-lg leading-relaxed shadow-inner">
                {data.messages.linkedin}
              </div>
            </div>
            <div className="space-y-4">
              <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em] block">Email Opener</span>
              <div className="bg-white/5 p-8 rounded-3xl border border-white/10 italic text-slate-200 text-lg leading-relaxed shadow-inner">
                {data.messages.email}
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em] block">Elevator Pitch (30s)</span>
            <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-10 rounded-[3rem] shadow-2xl text-xl font-bold leading-relaxed relative group">
              <div className="absolute -top-4 -left-4 w-10 h-10 bg-white text-indigo-900 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                <i className="fas fa-quote-left text-xs"></i>
              </div>
              "{data.messages.elevatorPitch}"
            </div>
          </div>
        </div>
      </section>

      <div className="grid lg:grid-cols-3 gap-12">
        <section className="lg:col-span-2 bg-white p-12 rounded-[3.5rem] premium-shadow border border-slate-100">
          <h3 className="text-xl font-black mb-10 text-slate-900 flex items-center gap-4 uppercase tracking-widest text-[12px]">
            <div className="w-10 h-10 bg-slate-50 rounded-2xl flex items-center justify-center text-indigo-500">
              <i className="fas fa-language"></i>
            </div>
            Champ Lexical Stratégique
          </h3>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-l-4 border-emerald-500 pl-4">Résonance Positive</p>
              <div className="flex flex-wrap gap-3">
                {data.keywords.toUse.map((kw, i) => (
                  <span key={i} className="px-5 py-2.5 bg-emerald-50 text-emerald-700 text-xs font-black rounded-2xl border border-emerald-100 hover:bg-emerald-100 transition-colors">{kw}</span>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-l-4 border-rose-500 pl-4">Zones de Friction</p>
              <div className="flex flex-wrap gap-3">
                {data.keywords.toAvoid.map((kw, i) => (
                  <span key={i} className="px-5 py-2.5 bg-rose-50 text-rose-700 text-xs font-black rounded-2xl border border-rose-100 hover:bg-rose-100 transition-colors">{kw}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-rose-50/50 p-12 rounded-[3.5rem] border border-rose-100 flex flex-col items-center text-center justify-center space-y-6">
          <div className="w-20 h-20 bg-rose-100 text-rose-600 rounded-[2rem] flex items-center justify-center text-3xl">
            <i className="fas fa-user-xmark"></i>
          </div>
          <h3 className="text-xl font-black text-rose-900 uppercase tracking-widest text-[12px]">Anti-ICP</h3>
          <p className="text-rose-800/70 text-base leading-relaxed font-semibold italic">
            "{data.antiICP}"
          </p>
          <p className="text-[10px] font-black text-rose-400 uppercase tracking-widest">Ne perdez pas de temps ici.</p>
        </section>
      </div>
    </div>
  );
};
