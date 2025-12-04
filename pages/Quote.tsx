import React, { useState } from 'react';
import { SERVICES } from '../constants';
import { Button } from '../components/Button';
import { FileText, CheckCircle } from 'lucide-react';

export const Quote: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-trust-dark flex items-center justify-center p-4">
        <div className="bg-slate-900 border border-trust-green p-8 rounded-2xl max-w-md text-center">
          <div className="w-20 h-20 bg-trust-green/20 rounded-full flex items-center justify-center mx-auto mb-6 text-trust-green">
            <CheckCircle size={40} />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Pedido Enviado!</h2>
          <p className="text-gray-400 mb-8">
            Obrigado por contactar a Trust Network. Nossa equipa comercial irá analisar o seu pedido e entrará em contacto em breve.
          </p>
          <Button to="/" variant="secondary">Voltar ao Início</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-trust-dark py-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-trust-blue/20 rounded-full text-trust-blue mb-4">
             <FileText size={32} />
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Solicitar Orçamento</h1>
          <p className="text-gray-400">
            Preencha o formulário abaixo para receber uma proposta personalizada para sua empresa.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-trust-navy p-8 md:p-10 rounded-2xl border border-gray-700 shadow-2xl space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Nome Completo</label>
              <input required type="text" className="w-full bg-slate-800 border border-gray-600 rounded-lg p-3 text-white focus:border-trust-green focus:ring-1 focus:ring-trust-green outline-none transition-colors" placeholder="João Silva" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Empresa</label>
              <input required type="text" className="w-full bg-slate-800 border border-gray-600 rounded-lg p-3 text-white focus:border-trust-green focus:ring-1 focus:ring-trust-green outline-none transition-colors" placeholder="Sua Empresa Lda" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Telefone / WhatsApp</label>
              <input required type="tel" className="w-full bg-slate-800 border border-gray-600 rounded-lg p-3 text-white focus:border-trust-green focus:ring-1 focus:ring-trust-green outline-none transition-colors" placeholder="84 123 4567" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email Corporativo</label>
              <input required type="email" className="w-full bg-slate-800 border border-gray-600 rounded-lg p-3 text-white focus:border-trust-green focus:ring-1 focus:ring-trust-green outline-none transition-colors" placeholder="joao@empresa.com" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Serviço de Interesse</label>
            <select className="w-full bg-slate-800 border border-gray-600 rounded-lg p-3 text-white focus:border-trust-green focus:ring-1 focus:ring-trust-green outline-none transition-colors appearance-none">
              <option value="">Selecione um serviço...</option>
              {SERVICES.map(service => (
                <option key={service.id} value={service.id}>{service.title}</option>
              ))}
              <option value="other">Outro / Consultoria Geral</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Detalhes do Projeto</label>
            <textarea required rows={5} className="w-full bg-slate-800 border border-gray-600 rounded-lg p-3 text-white focus:border-trust-green focus:ring-1 focus:ring-trust-green outline-none transition-colors" placeholder="Descreva suas necessidades (ex: número de ramais, integração com CRM específico, etc.)"></textarea>
          </div>

          <div className="pt-4">
            <Button fullWidth type="submit" variant="primary" className="py-4 text-lg">
              Enviar Solicitação
            </Button>
            <p className="text-center text-xs text-gray-500 mt-4">
              Ao enviar, você concorda em ser contactado pela Trust Network para fins comerciais.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};
