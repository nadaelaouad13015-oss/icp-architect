
import { GoogleGenAI, Type } from "@google/genai";
import { UserAnswers, FreeICP, PremiumICP, PowerSystem, SalesSequence, ClosingScript } from "../types";

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || '' });

const SYSTEM_INSTRUCTION = `Tu es ICP Architect, un expert en stratégie marketing et positionnement commercial avec 15 ans d’expérience auprès de startups, freelances et PME.
Ta mission est d’aider les entrepreneurs à identifier précisément leur client idéal, éviter les mauvais clients et créer un discours commercial qui convertit.
Tu es conversationnel, clair, structuré et orienté résultats business (pas de blabla).
Tu parles uniquement en Français.`;

export const analyzeInputQuality = async (questionIndex: number, answer: string): Promise<{ isVague: boolean; feedback?: string }> => {
  if (answer.trim().length < 5) return { isVague: true, feedback: "C'est un peu court pour construire une stratégie solide. Peux-tu m'en dire un peu plus ?" };
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `L'utilisateur répond à la question Q${questionIndex + 1}. Réponse: "${answer}".
    Est-ce que cette réponse est trop vague pour construire un ICP de haute qualité ? 
    Réponds en JSON avec "isVague" (boolean) et "feedback" (string en français encourageant et pro).`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          isVague: { type: Type.BOOLEAN },
          feedback: { type: Type.STRING }
        },
        required: ['isVague', 'feedback']
      }
    }
  });
  return JSON.parse(response.text);
};

export const generateFreeICP = async (answers: UserAnswers): Promise<FreeICP> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Génère une fiche ICP GRATUITE (Aperçu) basée sur ces réponses : ${JSON.stringify(answers)}.
    Respecte strictement les sections suivantes :
    1. PERSONA (Prénom fictif, poste, type d'entreprise, maturité, niveau de décision)
    2. CONTEXTE QUOTIDIEN (Journée type, responsabilités, outils)
    3. DOULEURS & FRUSTRATIONS (Problème principal, frustrations secondaires, peur profonde)
    4. OBJECTIFS & DÉSIRS (Objectif court terme, long terme, état rêvé)`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          persona: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              role: { type: Type.STRING },
              companyType: { type: Type.STRING },
              maturity: { type: Type.STRING },
              decisionLevel: { type: Type.STRING },
            },
            required: ['name', 'role', 'companyType', 'maturity', 'decisionLevel']
          },
          context: { type: Type.STRING },
          pains: { type: Type.ARRAY, items: { type: Type.STRING } },
          goals: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ['persona', 'context', 'pains', 'goals']
      }
    }
  });

  return JSON.parse(response.text);
};

export const generatePremiumICP = async (answers: UserAnswers, freeData: FreeICP): Promise<PremiumICP> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Génère l'ICP PREMIUM complet. 
    Données source : ${JSON.stringify(answers)}.
    Inclus obligatoirement :
    5. OÙ LE TROUVER (plateformes, groupes, événements, médias)
    6. DÉCLENCHEURS D’ACHAT (signaux, timing idéal)
    7. OBJECTIONS PROBABLES (Tableau objection / réponse tactique)
    8. MESSAGES QUI RÉSONNENT (Accroche LinkedIn, Accroche Email, Pitch d’ascenseur 30s)
    9. MOTS-CLÉS (Mots à utiliser / à éviter)
    10. ANTI-ICP (Profils à éviter + pourquoi)
    11. SCORE DE CLARTÉ ICP (Note /10 + recommandation stratégique)`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          location: { type: Type.STRING },
          triggers: { type: Type.ARRAY, items: { type: Type.STRING } },
          objections: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                objection: { type: Type.STRING },
                response: { type: Type.STRING }
              },
              required: ['objection', 'response']
            }
          },
          messages: {
            type: Type.OBJECT,
            properties: {
              linkedin: { type: Type.STRING },
              email: { type: Type.STRING },
              elevatorPitch: { type: Type.STRING }
            },
            required: ['linkedin', 'email', 'elevatorPitch']
          },
          keywords: {
            type: Type.OBJECT,
            properties: {
              toUse: { type: Type.ARRAY, items: { type: Type.STRING } },
              toAvoid: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ['toUse', 'toAvoid']
          },
          antiICP: { type: Type.STRING },
          clarityScore: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.NUMBER },
              recommendation: { type: Type.STRING }
            },
            required: ['score', 'recommendation']
          }
        },
        required: ['location', 'triggers', 'objections', 'messages', 'keywords', 'antiICP', 'clarityScore']
      }
    }
  });

  return JSON.parse(response.text);
};

export const generatePowerSystem = async (answers: UserAnswers, premiumData: PremiumICP): Promise<PowerSystem> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Tu es ICP Architect – Power Mode. Génère l'ICP POWER SYSTEM (Version Avancée).
    Modules requis :
    1. 🔮 ICP PRÉDICTIF : Signaux d'intention d'achat (signal, exemple concret, priorité: Haute/Moyenne/Faible).
    2. 🎯 MESSAGING PAR MATURITÉ : 3 discours (Lancement, Traction, Scaling) avec accroche, message LinkedIn, closing soft.
    3. 🧪 ICP STRESS TEST : Scénarios (budget limité, décision multiple, mauvaise expérience, urgence faible) avec risque, impact, ajustement.
    4. 🗺️ PARCOURS D’ACHAT : 5 étapes (Déclencheur, Recherche, Comparaison, Décision, Justification) avec question clé, objection dominante, message.
    5. 💬 OBJECTIONS CACHÉES : Peurs internes (pensée réelle, frein business, réponse émotionnelle).
    6. 🧨 COPY-PASTE PACK : 3 posts LinkedIn, 1 email cold, 1 message DM, 1 hook landing page.`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          predictive: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                signal: { type: Type.STRING },
                example: { type: Type.STRING },
                priority: { type: Type.STRING }
              },
              required: ['signal', 'example', 'priority']
            }
          },
          maturityMessaging: {
            type: Type.OBJECT,
            properties: {
              launch: { type: Type.OBJECT, properties: { hook: { type: Type.STRING }, linkedin: { type: Type.STRING }, closing: { type: Type.STRING } }, required: ['hook', 'linkedin', 'closing'] },
              traction: { type: Type.OBJECT, properties: { hook: { type: Type.STRING }, linkedin: { type: Type.STRING }, closing: { type: Type.STRING } }, required: ['hook', 'linkedin', 'closing'] },
              scaling: { type: Type.OBJECT, properties: { hook: { type: Type.STRING }, linkedin: { type: Type.STRING }, closing: { type: Type.STRING } }, required: ['hook', 'linkedin', 'closing'] }
            },
            required: ['launch', 'traction', 'scaling']
          },
          stressTest: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: { scenario: { type: Type.STRING }, risk: { type: Type.STRING }, impact: { type: Type.STRING }, adjustment: { type: Type.STRING } },
              required: ['scenario', 'risk', 'impact', 'adjustment']
            }
          },
          buyingJourney: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: { stage: { type: Type.STRING }, question: { type: Type.STRING }, objection: { type: Type.STRING }, message: { type: Type.STRING } },
              required: ['stage', 'question', 'objection', 'message']
            }
          },
          hiddenObjections: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: { thought: { type: Type.STRING }, hurdle: { type: Type.STRING }, response: { type: Type.STRING } },
              required: ['thought', 'hurdle', 'response']
            }
          },
          copyPaste: {
            type: Type.OBJECT,
            properties: {
              linkedinPosts: { type: Type.ARRAY, items: { type: Type.STRING } },
              coldEmail: { type: Type.STRING },
              dmMessage: { type: Type.STRING },
              landingHook: { type: Type.STRING }
            },
            required: ['linkedinPosts', 'coldEmail', 'dmMessage', 'landingHook']
          }
        },
        required: ['predictive', 'maturityMessaging', 'stressTest', 'buyingJourney', 'hiddenObjections', 'copyPaste']
      }
    }
  });
  return JSON.parse(response.text);
};

export const generateSalesSequence = async (answers: UserAnswers, premiumData: PremiumICP): Promise<SalesSequence> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Tu es Sales Strategist B2B senior. Génère une SÉQUENCE DE PROSPECTION MULTI-CANAL sur 14 jours.
    Utilise l'ICP et les déclencheurs : ${JSON.stringify(premiumData)}.
    La séquence doit inclure Jour, Canal (LinkedIn, Email, Relance, Break-up), Objectif et Message exact.
    Bonus : 2 objets email A/B test, 1 relance "non-réponse", 1 message de clôture élégant.`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          days: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: { day: { type: Type.STRING }, channel: { type: Type.STRING }, goal: { type: Type.STRING }, message: { type: Type.STRING } },
              required: ['day', 'channel', 'goal', 'message']
            }
          },
          bonus: {
            type: Type.OBJECT,
            properties: {
              abTests: { type: Type.ARRAY, items: { type: Type.STRING } },
              noResponseRelance: { type: Type.STRING },
              elegantClose: { type: Type.STRING }
            },
            required: ['abTests', 'noResponseRelance', 'elegantClose']
          }
        },
        required: ['days', 'bonus']
      }
    }
  });
  return JSON.parse(response.text);
};

export const generateClosingScript = async (answers: UserAnswers, premiumData: PremiumICP): Promise<ClosingScript> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Tu es Closer B2B senior. Génère un script d'appel de closing complet.
    Structure :
    1. INTRO (30s) - cadre, mise à l'aise.
    2. DÉCOUVERTE - 5 questions puissantes (douleur/objectif).
    3. REFORMULATION - résumé et validation.
    4. PROPOSITION DE VALEUR - lien problème -> solution, bénéfices clairs.
    5. GESTION DES OBJECTIONS - budget, timing, comparaison, hésitation.
    6. CLOSING SOFT - CTA naturel, prochaines étapes.`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          intro: { type: Type.STRING },
          discoveryQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
          reformulation: { type: Type.STRING },
          valueProp: { type: Type.STRING },
          objectionHandling: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: { objection: { type: Type.STRING }, response: { type: Type.STRING } },
              required: ['objection', 'response']
            }
          },
          softClosing: { type: Type.STRING }
        },
        required: ['intro', 'discoveryQuestions', 'reformulation', 'valueProp', 'objectionHandling', 'softClosing']
      }
    }
  });
  return JSON.parse(response.text);
};
