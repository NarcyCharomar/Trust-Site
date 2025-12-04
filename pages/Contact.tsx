import React, { useState } from 'react';
import { COMPANY_INFO } from '../constants';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { Button } from '../components/Button';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const { name, email, subject, message } = formData;
    const destEmail = "trustnetwork.vendas@outlook.com";
    
    const emailBody = `Nome: ${name}
Email: ${email}

Mensagem:
${message}`;

    const mailtoLink = `mailto:${destEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
    
    window.location.href = mailtoLink;
  };

  return (
    <div className="bg-trust-dark min-h-screen py-20">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-white mb-16">Fale Connosco</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Info Cards */}
          <div className="space-y-6">
            <div className="bg-slate-900 p-8 rounded-2xl border border-gray-800 flex items-center gap-6">
              <div className="bg-trust-blue/20 p-4 rounded-full text-trust-blue">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Telefone</h3>
                <p className="text-gray-400">{COMPANY_INFO.phone}</p>
                <p className="text-xs text-gray-500 mt-1">Seg - Sex, 8h às 17h</p>
              </div>
            </div>

            <div className="bg-slate-900 p-8 rounded-2xl border border-gray-800 flex items-center gap-6">
              <div className="bg-green-500/20 p-4 rounded-full text-green-500">
                <MessageCircle size={24} />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">WhatsApp</h3>
                <p className="text-gray-400">{COMPANY_INFO.whatsapp}</p>
                <a href={`https://wa.me/${COMPANY_INFO.whatsapp}`} className="text-xs text-trust-green mt-1 hover:underline block">Iniciar conversa</a>
              </div>
            </div>

            <div className="bg-slate-900 p-8 rounded-2xl border border-gray-800 flex items-center gap-6">
              <div className="bg-purple-500/20 p-4 rounded-full text-purple-500">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Email</h3>
                <p className="text-gray-400">{COMPANY_INFO.email}</p>
              </div>
            </div>

            <div className="bg-slate-900 p-8 rounded-2xl border border-gray-800 flex items-center gap-6">
              <div className="bg-red-500/20 p-4 rounded-full text-red-500">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Localização</h3>
                <p className="text-gray-400 max-w-xs">{COMPANY_INFO.address}</p>
              </div>
            </div>
          </div>

          {/* Simple Form / Map Placeholder */}
          <div className="bg-trust-navy p-8 rounded-2xl border border-gray-700">
             <h3 className="text-2xl font-bold text-white mb-6">Envie uma mensagem rápida</h3>
             <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Nome</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-slate-800 border border-gray-600 rounded-lg p-3 text-white focus:border-trust-green focus:ring-1 focus:ring-trust-green outline-none" 
                    placeholder="Seu nome" 
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-slate-800 border border-gray-600 rounded-lg p-3 text-white focus:border-trust-green focus:ring-1 focus:ring-trust-green outline-none" 
                    placeholder="seu@email.com" 
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Assunto</label>
                  <input 
                    type="text" 
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-slate-800 border border-gray-600 rounded-lg p-3 text-white focus:border-trust-green focus:ring-1 focus:ring-trust-green outline-none" 
                    placeholder="Ex: Dúvida sobre VoIP" 
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Mensagem</label>
                  <textarea 
                    rows={4} 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-slate-800 border border-gray-600 rounded-lg p-3 text-white focus:border-trust-green focus:ring-1 focus:ring-trust-green outline-none" 
                    placeholder="Como podemos ajudar?"
                    required
                  ></textarea>
                </div>
                <Button fullWidth type="submit" variant="primary">
                   Enviar Mensagem
                </Button>
             </form>
          </div>
        </div>
      </div>
    </div>
  );
};