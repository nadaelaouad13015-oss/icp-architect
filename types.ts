
export enum Phase {
  DISCOVERY = 'DISCOVERY',
  FREE_ICP = 'FREE_ICP',
  PAYWALL = 'PAYWALL',
  PREMIUM_ICP = 'PREMIUM_ICP',
  POWER_SYSTEM = 'POWER_SYSTEM'
}

export interface UserAnswers {
  q1: string; // Business description
  q2: string; // Problem solved
  q3: string; // Best client
  q4: string; // Maturity
  q5: string; // Budget
  q6: string; // Differentiation
}

export interface FreeICP {
  persona: {
    name: string;
    role: string;
    companyType: string;
    maturity: string;
    decisionLevel: string;
  };
  context: string;
  pains: string[];
  goals: string[];
}

export interface PremiumICP {
  location: string;
  triggers: string[];
  objections: Array<{objection: string; response: string}>;
  messages: {
    linkedin: string;
    email: string;
    elevatorPitch: string;
  };
  keywords: {
    toUse: string[];
    toAvoid: string[];
  };
  antiICP: string;
  clarityScore: {
    score: number;
    recommendation: string;
  };
}

export interface PowerSystem {
  predictive: Array<{ signal: string; example: string; priority: 'Haute' | 'Moyenne' | 'Faible' }>;
  maturityMessaging: {
    launch: { hook: string; linkedin: string; closing: string };
    traction: { hook: string; linkedin: string; closing: string };
    scaling: { hook: string; linkedin: string; closing: string };
  };
  stressTest: Array<{ scenario: string; risk: string; impact: string; adjustment: string }>;
  buyingJourney: Array<{ stage: string; question: string; objection: string; message: string }>;
  hiddenObjections: Array<{ thought: string; hurdle: string; response: string }>;
  copyPaste: {
    linkedinPosts: string[];
    coldEmail: string;
    dmMessage: string;
    landingHook: string;
  };
}

export interface SalesSequence {
  days: Array<{ day: string; channel: string; goal: string; message: string }>;
  bonus: {
    abTests: string[];
    noResponseRelance: string;
    elegantClose: string;
  };
}

export interface ClosingScript {
  intro: string;
  discoveryQuestions: string[];
  reformulation: string;
  valueProp: string;
  objectionHandling: Array<{ objection: string; response: string }>;
  softClosing: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
  isSystem?: boolean;
}
