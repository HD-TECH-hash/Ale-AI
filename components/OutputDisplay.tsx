
import React, { useState } from 'react';
import type { StructuredPrompt } from '../types';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { CopyIcon, DownloadIcon, CheckIcon, AlertTriangleIcon } from './ui/Icons';

interface OutputDisplayProps {
  prompt: StructuredPrompt | null;
  isLoading: boolean;
  error: string | null;
}

const PromptSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div>
    <h3 className="text-lg font-semibold text-primary-800 border-b border-primary-200 pb-2 mb-3">{title}</h3>
    {children}
  </div>
);

const formatPromptToText = (prompt: StructuredPrompt): string => {
  let text = `PAPEL/ROLE\n${prompt.role}\n\n`;
  text += `OBJETIVO\n${prompt.objective}\n\n`;
  text += `CONTEXTO\n${prompt.context}\n\n`;
  text += `INSTRUÇÕES PASSO A PASSO\n${prompt.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n`;
  text += `ESTILO E TOM\n${prompt.style_tone}\n\n`;
  text += `RESTRIÇÕES\n- ${prompt.constraints.join('\n- ')}\n\n`;
  text += `SAÍDA ESPERADA\n${prompt.expected_output}\n\n`;
  text += `CRITÉRIOS DE QUALIDADE\n- ${prompt.quality_criteria.join('\n- ')}\n\n`;
  text += `CHECAGEM DE AMBIGUIDADE\n${prompt.ambiguity_checks.map((q, i) => `${i + 1}. ${q}`).join('\n')}\n\n`;
  if (prompt.few_shot_examples && prompt.few_shot_examples.length > 0) {
    text += `EXEMPLOS\n${prompt.few_shot_examples.map(ex => `Input: ${ex.input}\nDesired Output: ${ex.desired_output}`).join('\n\n')}`;
  }
  return text;
};

export const OutputDisplay: React.FC<OutputDisplayProps> = ({ prompt, isLoading, error }) => {
  const [isCopied, setIsCopied] = useState(false);

  const fullPromptText = prompt ? formatPromptToText(prompt) : '';
  const wordCount = fullPromptText.split(/\s+/).filter(Boolean).length;
  const charCount = fullPromptText.length;

  const handleCopy = () => {
    if (!fullPromptText) return;
    navigator.clipboard.writeText(fullPromptText).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  };

  const handleExport = (format: 'txt' | 'json') => {
    if (!prompt) return;
    const content = format === 'json' ? JSON.stringify(prompt, null, 2) : fullPromptText;
    const blob = new Blob([content], { type: format === 'json' ? 'application/json' : 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prompt.${format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="space-y-4 animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          <div className="h-8 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-1/4 mt-6"></div>
          <div className="h-12 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-1/4 mt-6"></div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
      );
    }
    
    if (error) {
      return (
        <div className="flex flex-col items-center justify-center text-center text-red-600 p-8 bg-red-50 rounded-lg">
          <AlertTriangleIcon className="w-12 h-12 mb-4" />
          <p className="font-semibold">Erro ao gerar prompt</p>
          <p className="text-sm">{error}</p>
        </div>
      );
    }

    if (!prompt) {
      return (
        <div className="text-center text-gray-500 p-8">
          <p>Seu prompt refinado aparecerá aqui.</p>
          <p className="text-sm">Comece a digitar acima para gerar automaticamente.</p>
        </div>
      );
    }

    return (
      <div className="space-y-6 text-gray-700 leading-relaxed">
        <PromptSection title="Papel/Role">{prompt.role}</PromptSection>
        <PromptSection title="Objetivo">{prompt.objective}</PromptSection>
        <PromptSection title="Contexto">{prompt.context}</PromptSection>
        <PromptSection title="Instruções Passo a Passo">
          <ol className="list-decimal list-inside space-y-1">
            {prompt.steps.map((step, i) => <li key={i}>{step}</li>)}
          </ol>
        </PromptSection>
        <PromptSection title="Estilo e Tom">{prompt.style_tone}</PromptSection>
        <PromptSection title="Restrições">
          <ul className="list-disc list-inside space-y-1">
            {prompt.constraints.map((c, i) => <li key={i}>{c}</li>)}
          </ul>
        </PromptSection>
        <PromptSection title="Saída Esperada">{prompt.expected_output}</PromptSection>
        <PromptSection title="Critérios de Qualidade">
          <ul className="list-disc list-inside space-y-1">
            {prompt.quality_criteria.map((c, i) => <li key={i}>{c}</li>)}
          </ul>
        </PromptSection>
        <PromptSection title="Checagem de Ambiguidade">
           <ol className="list-decimal list-inside space-y-1">
            {prompt.ambiguity_checks.map((q, i) => <li key={i}>{q}</li>)}
          </ol>
        </PromptSection>
        {prompt.few_shot_examples && prompt.few_shot_examples.length > 0 && (
          <PromptSection title="Exemplos (Few-shot)">
            {prompt.few_shot_examples.map((ex, i) => (
              <div key={i} className="p-3 bg-gray-100 rounded-md text-sm mt-2">
                <p><strong className="font-semibold">Input:</strong> {ex.input}</p>
                <p><strong className="font-semibold">Desired Output:</strong> {ex.desired_output}</p>
              </div>
            ))}
          </PromptSection>
        )}
      </div>
    );
  };
  
  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4 border-b pb-4">
          <h2 className="text-2xl font-bold text-primary-900">Saída</h2>
          <div className="flex items-center gap-2 sm:gap-4">
              {prompt && (
                <div className="flex gap-2 text-sm">
                  <Badge>{wordCount} palavras</Badge>
                  <Badge>{charCount} caracteres</Badge>
                </div>
              )}
              <Button onClick={handleCopy} disabled={!prompt || isCopied} variant="outline">
                  {isCopied ? <CheckIcon className="w-4 h-4 mr-2" /> : <CopyIcon className="w-4 h-4 mr-2" />}
                  {isCopied ? 'Copiado!' : 'Copiar'}
              </Button>
              <Button onClick={() => handleExport('txt')} disabled={!prompt} variant="outline">
                  <DownloadIcon className="w-4 h-4 mr-2" /> .txt
              </Button>
              <Button onClick={() => handleExport('json')} disabled={!prompt} variant="outline">
                  <DownloadIcon className="w-4 h-4 mr-2" /> .json
              </Button>
          </div>
      </div>
      <div className="prose prose-blue max-w-none">
          {renderContent()}
      </div>
    </Card>
  );
};
