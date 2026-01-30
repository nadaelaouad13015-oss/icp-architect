
import React, { useState, useEffect } from 'react';
import { Phase, UserAnswers, Message, FreeICP, PremiumICP, PowerSystem, SalesSequence, ClosingScript } from './types';
import { analyzeInputQuality, generateFreeICP, generatePremiumICP, generatePowerSystem, generateSalesSequence, generateClosingScript } from './services/geminiService';
import { ChatInterface } from './components/ChatInterface';
import { PersonaCard } from './components/PersonaCard';
import { PremiumReport } from './components/PremiumReport';
import { PowerSystemReport } from './components/PowerSystemReport';
import { SalesSequenceReport } from './components/SalesSequenceReport';
import { ClosingScriptReport } from './components/ClosingScriptReport';
import { Button } from './components/Button';

const QUESTIONS = [
  "Décris-moi ton activité en une phrase. Que vends-tu exactement ?",
  "Quel problème principal résous-tu pour tes clients ?",
  "Qui est ton meilleur client actuel ou rêvé ?",
  "À quel stade de maturité se situe ce client ?",
  "Quel budget approximatif ce client peut-il investir ?",
  "Pourquoi te choisirait-on toi plutôt qu’un autre ?"
];

const INITIAL_MESSAGE: Message = {
  role: 'assistant',
  content: "Bienvenue dans votre atelier stratégique. Je suis ICP Architect.\n\nEnsemble, nous allons forger l'identité de votre client idéal pour propulser votre croissance. Commençons :\n\nQue proposez-vous exactement au marché aujourd'hui ?"
};

export default function App() {
  useEffect(() => {
    console.log("🚀 ICP Architect App Initialized");
  }, []);
  const [phase, setPhase] = useState<Phase>(Phase.DISCOVERY);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswers>({ q1: '', q2: '', q3: '', q4: '', q5: '', q6: '' });
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [isLoading, setIsLoading] = useState(false);
  
  const [freeData, setFreeData] = useState<FreeICP | null>(null);
  const [premiumData, setPremiumData] = useState<PremiumICP | null>(null);
  const [powerData, setPowerData] = useState<PowerSystem | null>(null);
  const [sequenceData, setSequenceData] = useState<SalesSequence | null>(null);
  const [scriptData, setScriptData] = useState<ClosingScript | null>(null);
  
  const [activeTab, setActiveTab] = useState<'power' | 'sequence' | 'script'>('power');

  const handleDiscoveryResponse = async (text: string) => {
    setIsLoading(true);
    setMessages(prev => [...prev, { role: 'user', content: text }]);

    try {
      const quality = await analyzeInputQuality(currentQuestionIndex, text);
      
      if (quality.isVague) {
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: quality.feedback || "Je souhaiterais un peu plus de relief dans votre réponse pour affiner ma réflexion..." 
        }]);
        setIsLoading(false);
        return;
      }

      const answerKey = `q${currentQuestionIndex + 1}` as keyof UserAnswers;
      const updatedAnswers = { ...answers, [answerKey]: text };
      setAnswers(updatedAnswers);

      const nextIndex = currentQuestionIndex + 1;
      
      if (nextIndex < QUESTIONS.length) {
        setCurrentQuestionIndex(nextIndex);
        setMessages(prev => [...prev, { role: 'assistant', content: QUESTIONS[nextIndex] }]);
      } else {
        setPhase(Phase.FREE_ICP);
        const data = await generateFreeICP(updatedAnswers);
        setFreeData(data);
        setPhase(Phase.PAYWALL);
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Mon système d'analyse a rencontré une interruption. Veuillez réitérer votre propos." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const unlockPremium = async () => {
    setIsLoading(true);
    try {
      if (freeData) {
        const data = await generatePremiumICP(answers, freeData);
        setPremiumData(data);
        setPhase(Phase.PREMIUM_ICP);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const unlockPowerSystem = async () => {
    setIsLoading(true);
    try {
      if (premiumData) {
        const [power, sequence, script] = await Promise.all([
          generatePowerSystem(answers, premiumData),
          generateSalesSequence(answers, premiumData),
          generateClosingScript(answers, premiumData)
        ]);
        setPowerData(power);
        setSequenceData(sequence);
        setScriptData(script);
        setPhase(Phase.POWER_SYSTEM);
        setActiveTab('power');
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative selection:bg-indigo-100 selection:text-indigo-900">
      {/* Background blobs */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <div className="absolute top-[10%] left-[5%] w-[40vw] h-[40vw] bg-indigo-200/20 rounded-full blur-[120px] float-animation"></div>
        <div className="absolute bottom-[10%] right-[5%] w-[35vw] h-[35vw] bg-rose-200/10 rounded-full blur-[100px] float-animation" style={{animationDelay: '-2s'}}></div>
      </div>

      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-slate-200/50">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="w-10 h-10 bg-slate-900 rounded-[0.9rem] flex items-center justify-center text-white transform group-hover:rotate-12 transition-transform duration-300 shadow-xl">
              <i className="fas fa-chess-king"></i>
            </div>
            <div>
              <h1 className="font-extrabold text-xl tracking-tight text-slate-900">ICP Architect</h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] leading-none">Power Strategy</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <nav className="flex items-center gap-6">
              <a href="#" className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors">Méthodologie</a>
              <a href="#" className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors">Pricing</a>
            </nav>
            <div className="h-6 w-[1px] bg-slate-200"></div>
            <div className="px-4 py-1.5 bg-indigo-50 rounded-full border border-indigo-100">
              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">
                Session Active : {phase.replace('_', ' ')}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-16">
        {phase === Phase.DISCOVERY && (
          <div className="grid lg:grid-cols-2 gap-16 items-center py-10">
            <div className="space-y-8 animate-fade-in">
              <div className="inline-block px-4 py-2 bg-slate-900 rounded-2xl shadow-xl">
                <span className="text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full"></span> IA Stratégique Déployée
                </span>
              </div>
              <h2 className="text-7xl font-extrabold text-slate-900 leading-[0.9] tracking-tighter">
                Forgez votre <br/>
                <span className="text-indigo-600">avantage</span><br/>
                commercial.
              </h2>
              <p className="text-slate-500 text-xl font-medium leading-relaxed max-w-md">
                Plus qu'un portrait robot, nous créons un système de vente prédictif basé sur votre expertise réelle.
              </p>
              <div className="flex gap-10 items-center pt-4">
                <div className="space-y-1">
                  <p className="text-3xl font-black text-slate-900">100%</p>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Actionnable</p>
                </div>
                <div className="space-y-1">
                  <p className="text-3xl font-black text-slate-900">15min</p>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Construction</p>
                </div>
              </div>
            </div>
            <div className="animate-fade-in [animation-delay:0.2s]">
              <ChatInterface 
                messages={messages} 
                onSendMessage={handleDiscoveryResponse} 
                isLoading={isLoading} 
              />
            </div>
          </div>
        )}

        {(phase === Phase.PAYWALL || phase === Phase.PREMIUM_ICP || phase === Phase.FREE_ICP || phase === Phase.POWER_SYSTEM) && freeData && (
          <div className="space-y-20">
            {phase !== Phase.POWER_SYSTEM && (
               <div className="text-center space-y-4">
                <div className="w-20 h-1 bg-indigo-600 mx-auto rounded-full"></div>
                <h2 className="text-6xl font-black text-slate-900 tracking-tighter">Votre Blueprint.</h2>
              </div>
            )}
            
            {phase !== Phase.POWER_SYSTEM && <PersonaCard data={freeData} />}

            {phase === Phase.PAYWALL && (
              <div className="max-w-3xl mx-auto bg-slate-900 rounded-[3rem] p-16 text-white shadow-[0_50px_100px_-20px_rgba(15,23,42,0.3)] relative overflow-hidden text-center animate-bounce-in">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>
                
                <div className="w-20 h-20 bg-white/10 rounded-[2rem] flex items-center justify-center text-4xl mb-8 mx-auto border border-white/20">
                  <i className="fas fa-lock-open text-indigo-400"></i>
                </div>
                
                <h3 className="text-4xl font-extrabold mb-6 tracking-tight">Accédez à l'Ingénierie de Vente.</h3>
                
                <div className="flex flex-col items-center gap-2 mb-10">
                  <div className="px-6 py-2 bg-indigo-600 rounded-2xl font-black text-2xl shadow-xl">
                    29€
                  </div>
                  <p className="text-indigo-400 text-[10px] font-black uppercase tracking-widest">Accès viager à ce profil</p>
                </div>

                <div className="grid md:grid-cols-2 gap-x-12 gap-y-6 text-left mb-12 max-w-xl mx-auto border-t border-white/10 pt-12">
                  <div className="flex gap-4 items-start">
                    <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center shrink-0 mt-0.5"><i className="fas fa-check text-[10px]"></i></div>
                    <p className="text-slate-300 text-sm font-medium italic">Mapping des canaux d'acquisition</p>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center shrink-0 mt-0.5"><i className="fas fa-check text-[10px]"></i></div>
                    <p className="text-slate-300 text-sm font-medium italic">Traitement chirurgical des objections</p>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center shrink-0 mt-0.5"><i className="fas fa-check text-[10px]"></i></div>
                    <p className="text-slate-300 text-sm font-medium italic">Scripts Outbound LinkedIn & Email</p>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center shrink-0 mt-0.5"><i className="fas fa-check text-[10px]"></i></div>
                    <p className="text-slate-300 text-sm font-medium italic">Score de viabilité stratégique</p>
                  </div>
                </div>

                <Button 
                  onClick={unlockPremium} 
                  isLoading={isLoading}
                  variant="secondary"
                  className="w-full sm:w-auto py-5 px-16 text-xl font-black rounded-3xl"
                >
                  DÉBLOQUER L'ANALYSE PREMIUM
                </Button>
              </div>
            )}

            {phase === Phase.PREMIUM_ICP && premiumData && (
              <>
                <PremiumReport data={premiumData} />
                
                <div className="mt-24 max-w-4xl mx-auto p-16 bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 rounded-[4rem] text-white text-center shadow-[0_60px_120px_-20px_rgba(79,70,229,0.4)] border border-white/10 relative overflow-hidden group">
                   <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
                   <div className="absolute -top-32 -right-32 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px] group-hover:bg-indigo-500/30 transition-colors duration-700"></div>
                   
                   <div className="relative z-10 space-y-10">
                     <div className="flex flex-col items-center gap-6">
                       <div className="w-24 h-24 bg-white/5 rounded-[2.5rem] flex items-center justify-center text-4xl border border-white/10 shadow-inner float-animation">
                         <i className="fas fa-rocket text-indigo-400"></i>
                       </div>
                       <div className="space-y-2">
                        <h3 className="text-5xl font-black tracking-tighter">ICP Power System</h3>
                        <p className="serif-italic text-indigo-200 text-2xl">L'Arsenal Complet de Prospection.</p>
                       </div>
                     </div>
                     
                     <div className="flex flex-wrap justify-center gap-4">
                       <div className="px-6 py-3 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-3">
                         <i className="fas fa-brain text-indigo-400"></i>
                         <span className="text-xs font-bold uppercase tracking-widest">Predictive Mapping</span>
                       </div>
                       <div className="px-6 py-3 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-3">
                         <i className="fas fa-list-check text-indigo-400"></i>
                         <span className="text-xs font-bold uppercase tracking-widest">Séquence 14 Jours</span>
                       </div>
                       <div className="px-6 py-3 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-3">
                         <i className="fas fa-phone-volume text-indigo-400"></i>
                         <span className="text-xs font-bold uppercase tracking-widest">Closing Framework</span>
                       </div>
                     </div>

                     <div className="p-8 bg-indigo-600/20 rounded-[2rem] border border-indigo-500/30 backdrop-blur-sm max-w-lg mx-auto">
                        <div className="flex items-center justify-center gap-4 mb-2">
                          <span className="text-indigo-400 line-through font-bold">136€</span>
                          <span className="text-4xl font-black">99€</span>
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-300">Offre Spéciale Bundle</p>
                     </div>

                     <Button 
                      onClick={unlockPowerSystem}
                      isLoading={isLoading}
                      variant="secondary"
                      className="py-6 px-20 text-2xl font-black rounded-3xl hover:shadow-[0_20px_50px_-10px_rgba(255,255,255,0.2)] transition-all hover:scale-105"
                     >
                      DÉPLOYER LA VERSION POWER
                    </Button>
                   </div>
                </div>
              </>
            )}

            {phase === Phase.POWER_SYSTEM && powerData && (
              <div className="space-y-16 animate-fade-in">
                <div className="sticky top-24 z-40 bg-white/60 backdrop-blur-2xl p-3 rounded-[2rem] shadow-2xl border border-white/50 max-w-2xl mx-auto flex gap-2">
                    <button 
                      onClick={() => setActiveTab('power')}
                      className={`flex-1 px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 ${activeTab === 'power' ? 'bg-slate-900 text-white shadow-xl scale-[1.02]' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      <i className="fas fa-bolt-lightning text-indigo-400"></i> Power
                    </button>
                    <button 
                      onClick={() => setActiveTab('sequence')}
                      className={`flex-1 px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 ${activeTab === 'sequence' ? 'bg-slate-900 text-white shadow-xl scale-[1.02]' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      <i className="fas fa-paper-plane text-emerald-400"></i> Séquence
                    </button>
                    <button 
                      onClick={() => setActiveTab('script')}
                      className={`flex-1 px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 ${activeTab === 'script' ? 'bg-slate-900 text-white shadow-xl scale-[1.02]' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      <i className="fas fa-microphone-lines text-rose-400"></i> Script
                    </button>
                </div>

                <div className="transition-all duration-700">
                  {activeTab === 'power' && <PowerSystemReport data={powerData} />}
                  {activeTab === 'sequence' && sequenceData && <SalesSequenceReport data={sequenceData} />}
                  {activeTab === 'script' && scriptData && <ClosingScriptReport data={scriptData} />}
                </div>

                <div className="bg-slate-900 text-white p-20 rounded-[4rem] text-center space-y-10 shadow-[0_80px_160px_-20px_rgba(0,0,0,0.4)] relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-10 opacity-5 select-none">
                    <i className="fas fa-crown text-[15rem]"></i>
                  </div>
                  <h3 className="text-5xl font-black tracking-tighter max-w-2xl mx-auto leading-none">Votre écosystème commercial est désormais souverain.</h3>
                  <p className="serif-italic text-slate-400 text-3xl">
                    Précision, clarté, exécution.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
                    <Button variant="secondary" className="px-10 py-5" onClick={() => window.print()}>
                      <i className="fas fa-print mr-2 opacity-50"></i> Archivage Stratégique
                    </Button>
                    <Button variant="ghost" className="px-10 py-5 text-white bg-white/5 border border-white/10 hover:bg-white/10">
                      <i className="fas fa-share-nodes mr-2 opacity-50"></i> Partage d'Excellence
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200/50 py-24 bg-white/30 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-16 text-center md:text-left">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white text-sm">
                <i className="fas fa-chess-king"></i>
              </div>
              <h4 className="font-extrabold text-slate-900 tracking-tight">ICP Architect</h4>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">
              L'outil d'ingénierie stratégique pour les leaders de demain. Transformez l'intuition en certitude.
            </p>
          </div>
          <div className="space-y-6">
            <h5 className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Expertise</h5>
            <ul className="space-y-3 text-slate-400 text-sm font-medium">
              <li className="hover:text-indigo-600 transition-colors cursor-pointer">Mapping de Persona</li>
              <li className="hover:text-indigo-600 transition-colors cursor-pointer">Copywriting Stratégique</li>
              <li className="hover:text-indigo-600 transition-colors cursor-pointer">Sales Enablement</li>
            </ul>
          </div>
          <div className="space-y-6">
            <h5 className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Suivez-nous</h5>
            <div className="flex justify-center md:justify-start gap-4">
              <a href="#" className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600 hover:bg-slate-900 hover:text-white transition-all"><i className="fab fa-linkedin-in"></i></a>
              <a href="#" className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600 hover:bg-slate-900 hover:text-white transition-all"><i className="fab fa-twitter"></i></a>
              <a href="#" className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600 hover:bg-slate-900 hover:text-white transition-all"><i className="fas fa-envelope"></i></a>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6 mt-20 pt-10 border-t border-slate-200/50 text-center">
          <p className="text-slate-300 text-[10px] font-black uppercase tracking-[0.4em]">© 2024 ICP Architect Power System. Conçu pour la conversion.</p>
        </div>
      </footer>
    </div>
  );
}
