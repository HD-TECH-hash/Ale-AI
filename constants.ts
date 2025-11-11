
import type { RefinementOptions } from './types';

export const DEFAULT_REFINEMENT_OPTIONS: RefinementOptions = {
  tone: 'Profissional',
  length: 'Médio',
  targetAudience: '',
  language: 'pt-BR',
  fixedRules: '',
};

export const EXAMPLE_PROMPTS = {
  imovel: {
    userInput: 'Quero um anúncio elegante para um apartamento de temporada no Guarujá',
    targetAudience: 'Famílias e casais buscando luxo e conforto',
  },
  suporte: {
    userInput: 'Preciso de um e-mail de suporte pedindo mais detalhes do problema do cliente',
    targetAudience: 'Cliente com problema técnico',
  },
  roteiro: {
    userInput: 'Quero um roteiro de fim de semana em Praia Grande para família com 2 crianças',
    targetAudience: 'Pais com filhos pequenos',
  },
};
