
export type Tone = 'Profissional' | 'Amigável' | 'Técnico' | 'Conciso';
export type Length = 'Curto' | 'Médio' | 'Longo';
export type Language = 'pt-BR' | 'en-US';

export interface RefinementOptions {
  tone: Tone;
  length: Length;
  targetAudience: string;
  language: Language;
  fixedRules: string;
}

export interface StructuredPrompt {
  role: string;
  objective: string;
  context: string;
  steps: string[];
  style_tone: string;
  constraints: string[];
  expected_output: string;
  quality_criteria: string[];
  ambiguity_checks: string[];
  few_shot_examples?: { input: string; desired_output: string; }[];
}
