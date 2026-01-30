
import React from 'react';
import { FreeICP } from '../types';

interface PersonaCardProps {
  data: FreeICP;
}

export const PersonaCard: React.FC<PersonaCardProps> = ({ data }) => {
  return (
    <div className="space-y-10 animate-fade-in">
      <section className="bg-white rounded-[2.5rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.08)] border border-slate-100 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full -mr-20 -mt-20 blur-3xl opacity-50"></div>
        
        <div className="p-10 md:p-14 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="flex items-center gap-8">
              <div className="w-24 h-24 bg-slate-900 rounded-[2rem] flex items-center justify-center text-white text-4xl shadow-2xl transform hover:rotate-6 transition-transform">
                <i className="fas fa-signature"></i>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-black uppercase tracking-[0.3em] text-indigo-600 block mb-2">Profil Persona Identifié</span>
                <h3 className="text-5xl font-extrabold text-slate-900 tracking-tighter">{data.persona.name}</h3>
                <p className="text-xl text-slate-500 font-medium">{data.persona.role} <span className="text-slate-300 mx-2">/</span> {data.persona.companyType}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-slate-50 px-6 py-4 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Stade de Maturité</p>
                <p className="text-sm font-black text-slate-900">{data.persona.maturity}</p>
              </div>
              <div className="bg-indigo-50 px-6 py-4 rounded-2xl border border-indigo-100">
                <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1">Niveau Décisionnel</p>
                <p className="text-sm font-black text-indigo-900">{data.persona.decisionLevel}</p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-6">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <span className="w-8 h-[1px] bg-slate-200"></span> Contexte Stratégique
              </h4>
              <p className="serif-italic text-3xl leading-snug text-slate-800">
                "{data.context}"
              </p>
            </div>

            <div className="lg:col-span-8 grid md:grid-cols-2 gap-10">
              <div className="bg-slate-50/50 p-8 rounded-[2rem] border border-slate-200/50">
                <h4 className="text-rose-600 font-extrabold mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 bg-rose-100 rounded-lg flex items-center justify-center">
                    <i className="fas fa-bolt text-xs"></i>
                  </div>
                  Pains & Frustrations
                </h4>
                <ul className="space-y-4">
                  {data.pains.map((pain, i) => (
                    <li key={i} className="flex gap-4 items-start group">
                      <div className="mt-2 w-1.5 h-1.5 rounded-full bg-rose-300 group-hover:scale-125 transition-transform"></div>
                      <p className="text-slate-600 font-medium leading-relaxed">{pain}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-indigo-50/50 p-8 rounded-[2rem] border border-indigo-200/50">
                <h4 className="text-indigo-600 font-extrabold mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <i className="fas fa-star text-xs"></i>
                  </div>
                  Objectifs & Ambitions
                </h4>
                <ul className="space-y-4">
                  {data.goals.map((goal, i) => (
                    <li key={i} className="flex gap-4 items-start group">
                      <div className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-300 group-hover:scale-125 transition-transform"></div>
                      <p className="text-slate-600 font-medium leading-relaxed">{goal}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
