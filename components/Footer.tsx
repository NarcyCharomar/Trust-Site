import React from 'react';
import { Logo } from './Logo';
import { COMPANY_INFO } from '../constants';
import { Mail, Phone, MapPin, Facebook, Linkedin, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-trust-dark border-t border-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <Logo />
            <p className="text-gray-400 text-sm leading-relaxed">
              Transformando a comunicação empresarial em Moçambique com soluções de ponta em VoIP e tecnologia de redes.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-trust-green transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-trust-green transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-trust-green transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4 tracking-wide">Navegação</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-trust-green transition-colors">Início</Link></li>
              <li><Link to="/servicos" className="hover:text-trust-green transition-colors">Serviços</Link></li>
              <li><Link to="/sobre" className="hover:text-trust-green transition-colors">Sobre Nós</Link></li>
              <li><Link to="/contactos" className="hover:text-trust-green transition-colors">Contactos</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold mb-4 tracking-wide">Serviços</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/servicos" className="hover:text-trust-green transition-colors">VoIP Empresarial</Link></li>
              <li><Link to="/servicos" className="hover:text-trust-green transition-colors">SIP Trunk</Link></li>
              <li><Link to="/servicos" className="hover:text-trust-green transition-colors">Call Center</Link></li>
              <li><Link to="/servicos" className="hover:text-trust-green transition-colors">Integração CRM</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-4 tracking-wide">Contactos</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-trust-green shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-trust-green shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-white">{COMPANY_INFO.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-trust-green shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white break-all">{COMPANY_INFO.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} {COMPANY_INFO.name}. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};
