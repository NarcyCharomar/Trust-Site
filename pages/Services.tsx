import React from 'react';
import { SERVICES } from '../constants';
import { Button } from '../components/Button';
import { Check, Server, Phone, Headphones, Mic, Award } from 'lucide-react';

export const Services: React.FC = () => {
  return (
    <div className="py-20 bg-trust-dark min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Nossos Serviços</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Oferecemos um ecossistema completo de comunicação para potenciar o seu negócio, desde telefonia básica até integrações complexas.
          </p>
        </div>

        {/* Standard Services List */}
        <div className="space-y-24 mb-32">
          {SERVICES.map((service, index) => (
            <div key={service.id} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
              {/* Content */}
              <div className="flex-1 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-trust-blue/20 rounded-lg text-trust-green">
                    <service.icon size={32} />
                  </div>
                  <h2 className="text-3xl font-bold text-white">{service.title}</h2>
                </div>
                
                <p className="text-gray-300 text-lg leading-relaxed">
                  {service.description}
                  <br/>
                  <span className="text-sm text-gray-500 mt-2 block">
                    Ideal para empresas que buscam modernização e redução de custos operacionais.
                  </span>
                </p>

                <div className="bg-trust-navy/50 p-6 rounded-2xl border border-gray-800">
                  <h3 className="text-white font-semibold mb-4">Principais Benefícios:</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="mt-1 bg-trust-green/20 p-1 rounded-full">
                          <Check size={14} className="text-trust-green" />
                        </div>
                        <span className="text-gray-300 text-sm">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4">
                   <Button to="/orcamento" variant="outline">
                      Pedir Cotação para {service.title}
                   </Button>
                </div>
              </div>

              {/* Visual/Image Placeholder */}
              <div className="flex-1 w-full">
                 <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-800 border border-gray-700 shadow-2xl flex items-center justify-center group">
                    <div className="absolute inset-0 bg-gradient-to-br from-trust-blue/20 to-trust-green/10 z-10"></div>
                    {/* Abstract tech representation */}
                    <service.icon size={120} className="text-white/5 group-hover:text-trust-green/20 transition-all duration-500 transform group-hover:scale-110" />
                    
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-900 to-transparent z-20">
                       <span className="text-trust-green font-mono text-xs uppercase tracking-widest">Tecnologia Trust Network</span>
                    </div>
                 </div>
              </div>
            </div>
          ))}
        </div>

        {/* TRUST VOIP SERVER Detailed Section */}
        <div className="border-t border-gray-800 pt-20">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center p-4 bg-trust-green/10 rounded-full text-trust-green mb-6">
              <Server size={48} />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">TRUST VOIP SERVER</h2>
            <p className="text-gray-300 max-w-4xl mx-auto text-lg leading-relaxed bg-slate-900/50 p-6 rounded-2xl border border-gray-800">
              O <span className="text-trust-green font-semibold">TRUST VOIP SERVER</span> é um Servidor de Comunicações Unificadas com tecnologia que permite que sua empresa realize ligações a partir de um desk-phone, computador, smartphone, tablet ou qualquer dispositivo conectado.
            </p>
          </div>

          <div className="space-y-16">
            
            {/* VoIP PABX */}
            <div className="bg-slate-900 border border-gray-800 rounded-3xl p-8 md:p-10 relative overflow-hidden group hover:border-trust-blue/50 transition-all duration-300">
              <div className="absolute top-0 right-0 p-32 bg-trust-blue/5 rounded-full blur-3xl group-hover:bg-trust-blue/10 transition-all"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-trust-blue rounded-lg text-white">
                    <Phone size={24} />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white">Módulo VoIP PABX</h3>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <p className="text-gray-300 mb-4 leading-relaxed">
                      Sua função principal é gerir chamadas corporativas com eficiência máxima, conectando:
                    </p>
                    <ul className="space-y-3 mb-6">
                      <li className="flex items-center gap-3 text-gray-400">
                        <span className="w-1.5 h-1.5 bg-trust-green rounded-full"></span>
                        Colaborador – Colaborador (mesmo escritório)
                      </li>
                      <li className="flex items-center gap-3 text-gray-400">
                        <span className="w-1.5 h-1.5 bg-trust-green rounded-full"></span>
                        Colaborador – Colaborador (matriz e filiais)
                      </li>
                      <li className="flex items-center gap-3 text-gray-400">
                        <span className="w-1.5 h-1.5 bg-trust-green rounded-full"></span>
                        Colaborador – Cliente
                      </li>
                    </ul>
                  </div>
                  
                  <div className="bg-trust-navy/80 p-6 rounded-xl border border-gray-700">
                    <h4 className="font-bold text-white mb-4">Vantagens Estratégicas</h4>
                    <ul className="space-y-4">
                      <li className="flex gap-3 text-sm text-gray-300">
                        <div className="mt-1 min-w-[20px]"><Award size={16} className="text-trust-green"/></div>
                        <span><strong>Relatórios Completos:</strong> Controle total de chamadas efetuadas e recebidas.</span>
                      </li>
                      <li className="flex gap-3 text-sm text-gray-300">
                         <div className="mt-1 min-w-[20px]"><Award size={16} className="text-trust-green"/></div>
                        <span><strong>Gravação de Chamadas:</strong> Segurança jurídica e auditoria de qualidade (o que foi dito e como foi dito).</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* CALL CENTER */}
            <div className="bg-slate-900 border border-gray-800 rounded-3xl p-8 md:p-10 relative overflow-hidden group hover:border-purple-500/50 transition-all duration-300">
              <div className="absolute top-0 right-0 p-32 bg-purple-500/5 rounded-full blur-3xl group-hover:bg-purple-500/10 transition-all"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                   <div className="p-3 bg-purple-600 rounded-lg text-white">
                    <Headphones size={24} />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white">Módulo CALL CENTER</h3>
                </div>

                <div className="space-y-6">
                  <p className="text-gray-300 leading-relaxed">
                    Central de Atendimento profissional para esclarecimento de dúvidas, suporte técnico, cobranças e vendas.
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-trust-navy/60 p-5 rounded-xl border border-gray-700 hover:bg-trust-navy transition-colors">
                      <h4 className="font-semibold text-white mb-2">Fluxo de Trabalho</h4>
                      <p className="text-sm text-gray-400">
                        Agentes fazem login no sistema e recebem/emitem chamadas automaticamente baseado nas campanhas ativas.
                      </p>
                    </div>
                    <div className="bg-trust-navy/60 p-5 rounded-xl border border-gray-700 hover:bg-trust-navy transition-colors">
                      <h4 className="font-semibold text-white mb-2">Ferramentas de Agente</h4>
                      <p className="text-sm text-gray-400">
                        Formulários integrados preenchidos durante o atendimento para registar as necessidades do cliente e da instituição.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* URA INTERATIVA */}
            <div className="bg-slate-900 border border-gray-800 rounded-3xl p-8 md:p-10 relative overflow-hidden group hover:border-orange-500/50 transition-all duration-300">
              <div className="absolute top-0 right-0 p-32 bg-orange-500/5 rounded-full blur-3xl group-hover:bg-orange-500/10 transition-all"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                   <div className="p-3 bg-orange-600 rounded-lg text-white">
                    <Mic size={24} />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white">Módulo URA INTERATIVA (IVR)</h3>
                </div>

                <div className="grid lg:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <p className="text-gray-300 leading-relaxed">
                      Automação inteligente (Unidade de Resposta Audível) para direcionar ligações de forma humanizada. O sistema reconhece os dígitos e encaminha para o setor correto ou soluciona o problema na hora.
                    </p>
                    
                    <div className="flex flex-wrap gap-3">
                      {['Agilidade', 'Otimização de Recursos', 'Redução de Custos', 'Melhor Experiência'].map((tag) => (
                        <span key={tag} className="px-3 py-1 bg-gray-800 text-gray-300 text-xs rounded-full border border-gray-700 uppercase tracking-wide font-semibold">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-black/40 p-6 rounded-xl border border-gray-700 font-mono text-sm relative">
                    <div className="absolute top-4 right-4 text-xs text-gray-500 uppercase tracking-wider">Exemplo de Script</div>
                    <div className="space-y-3 text-gray-400 pt-4">
                      <p className="text-white">"Seja bem-vindo a nossa instituição..."</p>
                      <div className="pl-4 border-l-2 border-trust-green space-y-2">
                        <p>1️⃣ Para consultas sobre vendas.</p>
                        <p>2️⃣ Para suporte técnico.</p>
                        <p>3️⃣ Para facturamento.</p>
                        <p>4️⃣ Para horário e localização.</p>
                        <p>5️⃣ Falar com um agente.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};