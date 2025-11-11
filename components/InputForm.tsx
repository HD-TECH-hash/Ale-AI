import React from 'react';
import type { RefinementOptions } from '../types';
import { Card } from './ui/Card';
import { Label } from './ui/Label';
import { Textarea } from './ui/Textarea';
import { Select } from './ui/Select';
import { Slider } from './ui/Slider';
import { Input } from './ui/Input';

interface InputFormProps {
  userInput: string;
  setUserInput: (value: string) => void;
  options: RefinementOptions;
  setOptions: React.Dispatch<React.SetStateAction<RefinementOptions>>;
}

export const InputForm: React.FC<InputFormProps> = ({ userInput, setUserInput, options, setOptions }) => {
  const handleOptionChange = <K extends keyof RefinementOptions,>(key: K, value: RefinementOptions[K]) => {
    setOptions(prev => ({ ...prev, [key]: value }));
  };
  
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    // Fix: Add 'as const' to ensure values are inferred as literal types, matching the 'Length' type.
    const lengthMap = { 1: 'Curto', 2: 'Médio', 3: 'Longo' } as const;
    handleOptionChange('length', lengthMap[value as 1 | 2 | 3]);
  }
  
  const getSliderValue = () => {
    if (options.length === 'Curto') return 1;
    if (options.length === 'Longo') return 3;
    return 2;
  }

  return (
    <Card>
      <div className="space-y-6">
        <div>
          <Label htmlFor="user-input">Descreva em poucas palavras o que você quer</Label>
          <Textarea
            id="user-input"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Ex: Criar um post para Instagram sobre o lançamento de um novo tênis de corrida..."
            rows={6}
            className="mt-1"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="tone-style">Tom/Estilo</Label>
            <Select
              id="tone-style"
              value={options.tone}
              onChange={(e) => handleOptionChange('tone', e.target.value as RefinementOptions['tone'])}
              className="mt-1"
            >
              <option>Profissional</option>
              <option>Amigável</option>
              <option>Técnico</option>
              <option>Conciso</option>
            </Select>
          </div>
          <div>
            <Label htmlFor="language">Idioma do Prompt de Saída</Label>
            <Select
              id="language"
              value={options.language}
              onChange={(e) => handleOptionChange('language', e.target.value as RefinementOptions['language'])}
              className="mt-1"
            >
              <option value="pt-BR">Português (Brasil)</option>
              <option value="en-US">Inglês (EUA)</option>
            </Select>
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="target-audience">Público-alvo</Label>
            <Input
              id="target-audience"
              type="text"
              value={options.targetAudience}
              onChange={(e) => handleOptionChange('targetAudience', e.target.value)}
              placeholder="Ex: Desenvolvedores júnior, entusiastas de marketing digital"
              className="mt-1"
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="length-slider" className="flex justify-between">
              <span>Comprimento</span>
              <span className="font-semibold text-primary-600">{options.length}</span>
            </Label>
            <Slider
                id="length-slider"
                min="1"
                max="3"
                step="1"
                value={getSliderValue()}
                onChange={handleSliderChange}
                className="mt-2"
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="fixed-rules">Regras fixas (opcional)</Label>
            <Textarea
              id="fixed-rules"
              value={options.fixedRules}
              onChange={(e) => handleOptionChange('fixedRules', e.target.value)}
              placeholder="Ex: Não usar jargões corporativos, mencionar o produto X, a resposta deve ser em markdown."
              rows={3}
              className="mt-1"
            />
          </div>
        </div>
      </div>
    </Card>
  );
};