export const MSS_IMAGES = {
  logo: '/assets/aistudio/Logo_corporativo_moderno_MSS_Info_em_azul_tecnol_gico_3d3f5760.png',
} as const;

export const WHATSAPP_NUMBER = '5511982995172';
export const WHATSAPP_DISPLAY = '(11) 98299-5172';
export const CONTACT_EMAIL = 'contato@mssinfo.com.br';
export const BUSINESS_HOURS = 'Segunda a Sexta • 08h às 18h';

export interface AudienceCardData {
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  ctaLabel: string;
  whatsappSubject: string;
}

export const RESIDENTIAL_PROFILE: AudienceCardData = {
  title: 'Residencial e Home Office',
  subtitle: 'Pessoas Físicas',
  description:
    'Seu computador ou rede doméstica funcionando sem travamentos, com atendimento claro e sem termos complicados.',
  features: [
    'Formatação, upgrade de SSD e memória',
    'Remoção de vírus e otimização de sistema',
    'Configuração de roteadores, Wi-Fi Mesh e impressoras',
  ],
  ctaLabel: 'Suporte Residencial',
  whatsappSubject: 'Suporte Residencial e Home Office',
};

export interface SolutionItem {
  id: 'helpdesk' | 'redes' | 'manutencao';
  title: string;
  subtitle: string;
  description: string;
  subjectValue: string;
}

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'helpdesk',
    title: 'Help Desk e Suporte Técnico',
    subtitle: 'Remoto imediato ou visita técnica',
    description:
      'Resolução rápida de falhas em Windows, macOS, e-mails, impressoras e softwares sem interromper seu trabalho.',
    subjectValue: 'Help Desk e Suporte Técnico',
  },
  {
    id: 'redes',
    title: 'Redes, Wi-Fi e Conectividade',
    subtitle: 'Cabeamento e cobertura total',
    description:
      'Projeto e otimização de redes cabeadas, switches gerenciáveis, pontos de acesso e Wi-Fi Mesh para sinal estável em todo o ambiente.',
    subjectValue: 'Redes, Wi-Fi e Conectividade',
  },
  {
    id: 'manutencao',
    title: 'Manutenção e Upgrades',
    subtitle: 'Estações de trabalho e notebooks',
    description:
      'Limpeza interna, troca de pasta térmica, instalação de SSD NVMe e expansão de memória para dar nova vida aos seus equipamentos.',
    subjectValue: 'Manutenção e Upgrades',
  },
];

export function buildWhatsAppUrl(subject?: string): string {
  const message = subject
    ? `Olá MSS Info! Gostaria de atendimento sobre: ${subject}.`
    : 'Olá MSS Info! Preciso de suporte técnico.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
