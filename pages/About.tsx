import React from 'react';
import { Target, Eye, Heart, Award } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="bg-trust-dark min-h-screen">
      {/* Header */}
      <div className="py-20 bg-trust-navy relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Sobre a Trust Network</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Somos especialistas em conectar pessoas e negócios através da tecnologia.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        
        {/* Story / Intro */}
        <div className="max-w-4xl mx-auto mb-20 text-center">
           <h2 className="text-2xl font-bold text-white mb-6">Nossa História em Moçambique</h2>
           <p className="text-gray-300 leading-relaxed text-lg">
             A Trust Network nasceu da necessidade de modernizar a infraestrutura de comunicação das empresas moçambicanas. 
             Com anos de experiência no mercado local, entendemos os desafios de conectividade e custos que os negócios enfrentam.
             Nossa atuação foca em trazer soluções de VoIP, SIP Trunking e CRM que rivalizam com padrões internacionais, 
             mas adaptadas à realidade e necessidades de Moçambique.
           </p>
        </div>

        {/* Mission Vision Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          
          {/* Mission */}
          <div className="bg-slate-900 p-8 rounded-2xl border border-gray-800 text-center hover:border-trust-green/30 transition-colors">
            <div className="w-16 h-16 bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-400">
              <Target size={32} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Missão</h3>
            <p className="text-gray-400">
              Prover soluções de comunicação inovadoras e acessíveis, garantindo que empresas de todos os tamanhos possam operar com eficiência máxima.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-slate-900 p-8 rounded-2xl border border-gray-800 text-center hover:border-trust-green/30 transition-colors">
            <div className="w-16 h-16 bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-trust-green">
              <Eye size={32} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Visão</h3>
            <p className="text-gray-400">
              Ser a referência número um em telecomunicações corporativas em Moçambique, liderando a transição digital do país.
            </p>
          </div>

          {/* Values */}
          <div className="bg-slate-900 p-8 rounded-2xl border border-gray-800 text-center hover:border-trust-green/30 transition-colors">
            <div className="w-16 h-16 bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-purple-400">
              <Heart size={32} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Valores</h3>
            <p className="text-gray-400">
              Transparência, Inovação, Confiança e Foco total na satisfação do cliente.
            </p>
          </div>
        </div>

        {/* Experience Banner */}
        <div className="bg-gradient-to-r from-gray-800 to-slate-900 rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-8 border border-gray-700">
           <div className="flex items-center gap-6">
              <div className="p-4 bg-trust-green rounded-2xl text-trust-navy shadow-lg shadow-trust-green/20">
                 <Award size={40} />
              </div>
              <div>
                 <h3 className="text-2xl font-bold text-white">Experiência Comprovada</h3>
                 <p className="text-gray-400">Anos servindo empresas em Maputo e todo o país.</p>
              </div>
           </div>
           
           <div className="grid grid-cols-2 gap-8 text-center">
              <div>
                 <div className="text-4xl font-bold text-trust-green mb-1">+500</div>
                 <div className="text-xs uppercase tracking-wider text-gray-500">Clientes Felizes</div>
              </div>
              <div>
                 <div className="text-4xl font-bold text-blue-400 mb-1">24/7</div>
                 <div className="text-xs uppercase tracking-wider text-gray-500">Suporte Técnico</div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};