import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { OutputDisplay } from './components/OutputDisplay';
import { Examples } from './components/Examples';
import { refinePrompt } from './services/geminiService';
import type { RefinementOptions, StructuredPrompt } from './types';
import { DEFAULT_REFINEMENT_OPTIONS, EXAMPLE_PROMPTS } from './constants';

// Debounce hook
const useDebounce = <T,>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

export default function App() {
  const [userInput, setUserInput] = useState<string>('');
  const [refinementOptions, setRefinementOptions] = useState<RefinementOptions>(DEFAULT_REFINEMENT_OPTIONS);
  const [generatedPrompt, setGeneratedPrompt] = useState<StructuredPrompt | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedUserInput = useDebounce(userInput, 1000);
  const debouncedOptions = useDebounce(refinementOptions, 1000);

  const handleGeneration = useCallback(async (input: string, options: RefinementOptions) => {
    if (!input.trim()) {
      setGeneratedPrompt(null);
      return;
    }
    
    setIsLoading(true);
    setError(null);
    try {
      const result = await refinePrompt(input, options);
      setGeneratedPrompt(result);
    } catch (err) {
      console.error(err);
      setError('Ocorreu um erro ao refinar o prompt. Verifique sua chave de API e tente novamente.');
      setGeneratedPrompt(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (debouncedUserInput.trim()) {
      handleGeneration(debouncedUserInput, debouncedOptions);
    }
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedUserInput, debouncedOptions]);

  const loadExample = (exampleKey: keyof typeof EXAMPLE_PROMPTS) => {
    const example = EXAMPLE_PROMPTS[exampleKey];
    setUserInput(example.userInput);
    setRefinementOptions(prev => ({ ...prev, targetAudience: example.targetAudience }));
  };

  return (
    <div className="min-h-screen bg-primary-50 text-gray-800 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <Header />
        <main className="space-y-8">
          <InputForm
            userInput={userInput}
            setUserInput={setUserInput}
            options={refinementOptions}
            setOptions={setRefinementOptions}
          />
          <OutputDisplay
            prompt={generatedPrompt}
            isLoading={isLoading}
            error={error}
          />
          <Examples loadExample={loadExample} />
        </main>
        <footer className="text-center text-sm text-gray-500 pt-4">
          <p>Desenvolvido por Alexandre Cavalcante</p>
        </footer>
      </div>
    </div>
  );
}