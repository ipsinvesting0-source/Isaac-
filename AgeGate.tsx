import React from 'react';
import { ShieldAlert, CheckCircle2, XCircle } from 'lucide-react';

interface AgeGateProps {
  onVerify: () => void;
  onDeny: () => void;
}

export const AgeGate: React.FC<AgeGateProps> = ({ onVerify, onDeny }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4">
      <div className="max-w-md w-full bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-8 text-center">
          <div className="mx-auto bg-neutral-800 w-20 h-20 rounded-full flex items-center justify-center mb-6">
            <ShieldAlert className="w-10 h-10 text-rose-500" />
          </div>
          
          <h2 className="text-2xl font-bold text-white mb-2">Verificação de Idade</h2>
          <p className="text-neutral-400 mb-8">
            Este site contém conteúdo destinado a um público adulto. 
            Você deve ter 18 anos ou mais para entrar.
          </p>

          <div className="space-y-3">
            <button
              onClick={onVerify}
              className="w-full py-4 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 group"
            >
              <CheckCircle2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Tenho mais de 18 anos
            </button>
            
            <button
              onClick={onDeny}
              className="w-full py-4 bg-transparent hover:bg-neutral-800 text-neutral-400 font-medium rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <XCircle className="w-5 h-5" />
              Sair do site
            </button>
          </div>
        </div>
        <div className="bg-neutral-950 p-4 text-center border-t border-neutral-800">
          <p className="text-xs text-neutral-600">
            Ao entrar, você concorda com nossos Termos de Serviço e Política de Privacidade.
          </p>
        </div>
      </div>
    </div>
  );
};