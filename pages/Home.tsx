import React from 'react';
import { COMPANY_INFO, SERVICES } from '../constants';
import { Button } from '../components/Button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0 bg-trust-dark">
          <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-trust-blue/20 blur-[100px]" />
          <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-trust-green/10 blur-[100px]" />
        </div>

        <div className="container mx-auto px-4 z-10 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block mb-4 px-4 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
              <span className="text-trust-green font-medium tracking-wide text-sm uppercase">A comunicação do futuro</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Transforme a comunicação da sua <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">empresa</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-10 font-light">
              {COMPANY_INFO.phrase}. Reduza custos e aumente a eficiência com nossas soluções de VoIP e Call Center.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button to="/orcamento" variant="primary" className="w-full sm:w-auto text-lg px-8 py-4">
                Solicitar Orçamento
              </Button>
              <Button to="/contactos" variant="outline" className="w-full sm:w-auto text-lg px-8 py-4">
                Fale Connosco
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlights */}
      <section className="py-24 bg-trust-navy">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Nossas Soluções</h2>
            <div className="w-20 h-1 bg-trust-green mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="group bg-slate-900 border border-gray-800 p-8 rounded-2xl hover:border-trust-green/50 transition-all duration-300 hover:shadow-2xl hover:shadow-trust-green/10 hover:-translate-y-2">
                <div className="w-14 h-14 bg-trust-blue/20 rounded-xl flex items-center justify-center mb-6 text-trust-green group-hover:scale-110 transition-transform">
                  <service.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.benefits.slice(0, 2).map((benefit, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-500">
                      <CheckCircle2 size={14} className="text-trust-green" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
             <Button to="/servicos" variant="secondary">
                Ver Todos os Serviços <ArrowRight className="ml-2" size={18} />
             </Button>
          </div>
        </div>
      </section>
      
      {/* CTA Strip */}
      <section className="py-16 bg-gradient-to-r from-trust-blue to-blue-900">
         <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Pronto para modernizar sua empresa?</h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">Fale com um de nossos especialistas e descubra quanto você pode economizar com a Trust Network.</p>
            <Button to={`https://wa.me/${COMPANY_INFO.whatsapp}`} variant="secondary" className="font-bold">
               Conversar no WhatsApp
            </Button>
         </div>
      </section>
    </div>
  );
};
