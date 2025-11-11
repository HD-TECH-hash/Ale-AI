
import { GoogleGenAI, Type } from "@google/genai";
import type { RefinementOptions, StructuredPrompt } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This will be caught by the app's error handling
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    role: { type: Type.STRING, description: "O papel que a IA deve assumir. Ex: 'Você é um redator sênior...'" },
    objective: { type: Type.STRING, description: "O objetivo principal do prompt em uma frase." },
    context: { type: Type.STRING, description: "O contexto detalhado da tarefa." },
    steps: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Lista numerada de instruções passo a passo para a IA."
    },
    style_tone: { type: Type.STRING, description: "Descrição do estilo e tom de escrita desejado." },
    constraints: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Restrições e regras que a IA deve seguir."
    },
    expected_output: { type: Type.STRING, description: "Descrição explícita do formato da saída." },
    quality_criteria: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Critérios objetivos para avaliar a qualidade da resposta."
    },
    ambiguity_checks: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Perguntas que a IA deve fazer se faltarem informações."
    },
    few_shot_examples: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          input: { type: Type.STRING },
          desired_output: { type: Type.STRING }
        },
        required: ["input", "desired_output"]
      },
      description: "Exemplos opcionais de entrada e saída desejada (few-shot)."
    }
  },
  required: [
    "role", "objective", "context", "steps", "style_tone",
    "constraints", "expected_output", "quality_criteria", "ambiguity_checks"
  ]
};

const buildSystemInstruction = (options: RefinementOptions): string => `
Você é um Engenheiro de Prompts especialista. Sua tarefa é transformar uma solicitação simples de um usuário em um prompt detalhado, profissional e estruturado para um Grande Modelo de Linguagem (LLM).

Siga rigorosamente a estrutura canônica e as regras de refinamento. O prompt de saída deve estar no idioma '${options.language}'.

Regras de Refinamento:
- Eleve o vocabulário para um registro profissional sem soar rebuscado.
- Preserve todos os requisitos explícitos do usuário (datas, métricas, nomes, público-alvo, etc.).
- Priorize instruções claras, verificáveis e acionáveis. Evite floreios.
- Incorpore quaisquer 'Regras Fixas' fornecidas pelo usuário na seção 'constraints'.
- Gere 3 a 5 perguntas pertinentes na seção 'ambiguity_checks' para cobrir possíveis ambiguidades ou informações faltantes.
- Se o pedido for muito vago para criar exemplos úteis, omita o campo 'few_shot_examples'.
- O resultado DEVE ser um objeto JSON que valide com o schema fornecido. Não inclua markdown (como \`\`\`json) no início ou fim da sua resposta.
`;

const buildUserPrompt = (userInput: string, options: RefinementOptions): string => `
Por favor, refine a seguinte solicitação de usuário em um prompt estruturado:

**Solicitação do Usuário:** "${userInput}"

**Opções de Refinamento:**
- Tom/Estilo: ${options.tone}
- Comprimento Desejado: ${options.length}
- Público-Alvo: ${options.targetAudience || 'Não especificado'}
- Regras Fixas: ${options.fixedRules || 'Nenhuma'}
`;

export const refinePrompt = async (
  userInput: string,
  options: RefinementOptions
): Promise<StructuredPrompt> => {
  try {
    const systemInstruction = buildSystemInstruction(options);
    const userPrompt = buildUserPrompt(userInput, options);

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.5,
      },
    });

    const text = response.text.trim();
    const parsedJson = JSON.parse(text);

    return parsedJson as StructuredPrompt;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error && error.message.includes('API_KEY')) {
        throw new Error("Chave de API inválida ou não configurada.");
    }
    throw new Error("Falha ao gerar o prompt. A resposta da IA pode estar em um formato inesperado.");
  }
};
