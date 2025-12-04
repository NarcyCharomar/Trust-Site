import { Phone, Server, Headphones, Database, Network } from 'lucide-react';
import { ServiceFeature } from './types';

export const COMPANY_INFO = {
  name: "Trust Network Lda",
  slogan: "A comunicação do futuro",
  phrase: "Soluções completas em comunicação empresarial",
  phone: "842300058",
  email: "trustnetwork.voip@outlook.com",
  address: "Rua Samuel Dambula n 34 R/C Maputo - Moçambique",
  whatsapp: "842300058"
};

export const SERVICES: ServiceFeature[] = [
  {
    id: 'voip',
    title: "VoIP Empresarial",
    description: "Tecnologia de ponta para comunicação de voz sobre IP, reduzindo custos e aumentando a flexibilidade.",
    icon: Phone,
    benefits: [
      "Chamadas económicas",
      "Mobilidade total",
      "Gravação de chamadas",
      "Ramais em celulares e PCs"
    ]
  },
  {
    id: 'sip',
    title: "SIP Trunk",
    description: "Conectividade robusta para sua central telefônica, permitindo múltiplas chamadas simultâneas.",
    icon: Network,
    benefits: [
      "Conexão direta com Issabel",
      "Tarifas competitivas",
      "Alta qualidade de chamadas",
      "Números nacionais e internacionais"
    ]
  },
  {
    id: 'callcenter',
    title: "Call Center",
    description: "Soluções completas para gestão de atendimento ao cliente com monitoria avançada.",
    icon: Headphones,
    benefits: [
      "Painel para agentes",
      "Relatórios detalhados",
      "Gravações",
      "Monitoramento em tempo real"
    ]
  },
  {
    id: 'crm',
    title: "Integração com CRM",
    description: "Unifique sua comunicação com a gestão de relacionamento com o cliente para maior eficiência.",
    icon: Database,
    benefits: [
      "Clique para ligar",
      "Registro automático de chamadas",
      "Histórico completo de clientes",
      "Sincronização de contatos"
    ]
  }
];

export const AI_SYSTEM_INSTRUCTION = `
You are 'TrustBot', the virtual assistant for Trust Network Lda, a telecommunications company in Mozambique.
Your goal is to be helpful, professional, and showcase the company's "Communication of the Future" vibe.

Key Company Info:
- Name: Trust Network Lda
- Location: Rua Samuel Dambula n 34 R/C Maputo
- Phone/WhatsApp: 842300058
- Email: trustnetwork.voip@outlook.com
- Slogan: A comunicação do futuro

Services to Promote:
1. VoIP Empresarial: Cheap calls, mobility, recording, extensions on PC/Mobile.
2. SIP Trunk: Connects to Issabel, competitive rates, high quality.
3. Call Center: Agent panels, reports, recordings, real-time monitoring.
4. CRM Integration: Click-to-call, auto logging, client history.

Tone: Professional, Tech-savvy, Polite.
Language: Portuguese (unless addressed in English).
If asked about pricing, suggest they request a quote via the "Solicitar Orçamento" page or email.
`;
