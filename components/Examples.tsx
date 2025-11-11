
import React from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { EXAMPLE_PROMPTS } from '../constants';

interface ExamplesProps {
  loadExample: (key: keyof typeof EXAMPLE_PROMPTS) => void;
}

export const Examples: React.FC<ExamplesProps> = ({ loadExample }) => {
  return (
    <Card>
        <h2 className="text-2xl font-bold text-primary-900 mb-4">Ajuda / Exemplos</h2>
        <div className="space-y-4">
            <p className="bg-primary-100 text-primary-800 p-3 rounded-lg text-sm">
                <strong>Dica rápida:</strong> Quanto mais claro o seu pedido, melhor será o refinamento do prompt final.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="secondary" onClick={() => loadExample('imovel')}>
                    Anúncio de Imóvel
                </Button>
                <Button variant="secondary" onClick={() => loadExample('suporte')}>
                    E-mail de Suporte
                </Button>
                <Button variant="secondary" onClick={() => loadExample('roteiro')}>
                    Roteiro Turístico
                </Button>
            </div>
        </div>
    </Card>
  );
};
