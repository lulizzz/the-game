export interface Act {
  id: string;
  name: string;
  weeks: [number, number];
  description: string;
  events: Event[];
  charactersIntroduced: number;
  color: string;
}

export interface Event {
  id: string;
  week: number;
  type: 'death' | 'discovery' | 'reveal' | 'character_intro' | 'pulse';
  title: string;
  description: string;
  impact: 'low' | 'medium' | 'high' | 'critical';
  characters?: string[];
}

export interface Character {
  id: string;
  name: string;
  role: string;
  introductionWeek: number;
  circle: 'internal' | 'social' | 'expanded' | 'final';
  hasKeyInfo: boolean;
  infoType?: 'truth' | 'intentional_lie' | 'accidental_lie' | 'neutral' | 'commercial';
  relationships: { characterId: string; type: string }[];
  trustLevel: number;
  psychologyProfile: PsychologyProfile;
}

export interface PsychologyProfile {
  coreState: string;
  traumaResponse?: 'denial' | 'anxiety' | 'hypervigilance' | 'breakdown';
  copingMechanisms: string[];
  communicationPattern: string;
  vulnerabilityLevel: 'low' | 'medium' | 'high' | 'critical';
  stressIndicators: string[];
}

export interface WeekData {
  week: number;
  act: string;
  intensity: 'discovery' | 'analysis' | 'revelation' | 'connection';
  events: Event[];
  newCharacters: Character[];
  playerActions: number;
  tensionLevel: number;
}

// Dados da narrativa estruturados
export const narrativeActs: Act[] = [
  {
    id: 'act1',
    name: 'ATO I - INSERÇÃO',
    weeks: [1, 4],
    description: 'Gancho inicial e estabelecimento do caso',
    color: '#10b981',
    charactersIntroduced: 12,
    events: [
      {
        id: 'e1',
        week: 1,
        type: 'character_intro',
        title: 'Contato Inicial',
        description: 'Sarah Soares contacta o jogador via WhatsApp após QR Code',
        impact: 'critical',
        characters: ['Sarah Soares']
      },
      {
        id: 'e2',
        week: 2,
        type: 'discovery',
        title: 'Caso Marina',
        description: 'Detalhes sobre o assassinato de Marina Soares',
        impact: 'high'
      },
      {
        id: 'e3',
        week: 3,
        type: 'death',
        title: 'Segunda Vítima',
        description: 'Serial killer mata durante investigação inicial',
        impact: 'critical'
      },
      {
        id: 'e4',
        week: 4,
        type: 'reveal',
        title: 'Padrão Identificado',
        description: 'Primeira evidência de serial killer em ação',
        impact: 'high'
      }
    ]
  },
  {
    id: 'act2',
    name: 'ATO II - EXPANSÃO',
    weeks: [5, 16],
    description: 'Investigação profunda e expansão da rede',
    color: '#3b82f6',
    charactersIntroduced: 25,
    events: [
      {
        id: 'e5',
        week: 6,
        type: 'character_intro',
        title: 'Círculo Social',
        description: '15 novos personagens conectados às vítimas',
        impact: 'medium',
        characters: ['Amigos', 'Colegas', 'Vizinhos']
      },
      {
        id: 'e6',
        week: 8,
        type: 'death',
        title: 'Terceira Vítima',
        description: 'Escalação da atividade do serial killer',
        impact: 'critical'
      },
      {
        id: 'e7',
        week: 10,
        type: 'discovery',
        title: 'Conexão Oculta',
        description: 'Link entre vítimas descoberto',
        impact: 'high'
      },
      {
        id: 'e8',
        week: 12,
        type: 'pulse',
        title: 'Ameaça Direta',
        description: 'Serial killer envia mensagem indireta ao jogador',
        impact: 'high'
      },
      {
        id: 'e9',
        week: 14,
        type: 'death',
        title: 'Quarta Vítima',
        description: 'Vítima conectada diretamente à investigação',
        impact: 'critical'
      }
    ]
  },
  {
    id: 'act3',
    name: 'ATO III - CONVERGÊNCIA',
    weeks: [17, 24],
    description: 'Afunilamento e tensão máxima',
    color: '#f59e0b',
    charactersIntroduced: 10,
    events: [
      {
        id: 'e10',
        week: 17,
        type: 'reveal',
        title: 'Suspeitos Finais',
        description: 'Lista reduzida a 5 possíveis assassinos',
        impact: 'high'
      },
      {
        id: 'e11',
        week: 19,
        type: 'pulse',
        title: 'Assassino Sabe',
        description: 'Evidências que o killer sabe da investigação',
        impact: 'critical'
      },
      {
        id: 'e12',
        week: 20,
        type: 'death',
        title: 'Quinta Vítima - Aceleração',
        description: 'Killer acelera timeline por pressão',
        impact: 'critical'
      },
      {
        id: 'e13',
        week: 22,
        type: 'discovery',
        title: 'Motivação Revelada',
        description: 'Padrão psicológico do assassino descoberto',
        impact: 'critical'
      },
      {
        id: 'e14',
        week: 24,
        type: 'reveal',
        title: 'Countdown Iniciado',
        description: 'Próxima vítima será em 72 horas',
        impact: 'critical'
      }
    ]
  },
  {
    id: 'act4',
    name: 'ATO IV - RESOLUÇÃO',
    weeks: [25, 28],
    description: 'Acusação final e consequências',
    color: '#ef4444',
    charactersIntroduced: 5,
    events: [
      {
        id: 'e15',
        week: 25,
        type: 'reveal',
        title: 'Decisão Final',
        description: 'Jogador deve apresentar as 3 informações',
        impact: 'critical'
      },
      {
        id: 'e16',
        week: 26,
        type: 'reveal',
        title: 'Confronto',
        description: 'Identidade do assassino é revelada',
        impact: 'critical'
      },
      {
        id: 'e17',
        week: 27,
        type: 'reveal',
        title: 'Consequências',
        description: 'Resultado da investigação - sucesso ou fracasso',
        impact: 'critical'
      },
      {
        id: 'e18',
        week: 28,
        type: 'reveal',
        title: 'Epílogo',
        description: 'Destino dos personagens sobreviventes',
        impact: 'medium'
      }
    ]
  }
];

export const characterCircles = {
  internal: {
    name: 'Círculo Interno',
    count: 10,
    weeks: [1, 2],
    description: 'Personagens iniciais diretamente conectados ao caso',
    characters: [
      'Sarah Soares - Irmã da vítima',
      'Detetive Silva - Investigador oficial',
      'Dr. Martinez - Médico legista',
      'João Costa - Namorado de Marina',
      'Ana Paula - Melhor amiga de Marina',
      'Roberto Alves - Chefe de Marina',
      'Lucia Santos - Vizinha que ouviu gritos',
      'Pedro Lima - Último a ver Marina viva',
      'Carla Mendes - Colega de trabalho',
      'Tiago Ferreira - Ex-namorado de Marina'
    ]
  },
  social: {
    name: 'Círculo Social',
    count: 20,
    weeks: [3, 8],
    description: 'Amigos, colegas e conhecidos das vítimas',
    characters: []
  },
  expanded: {
    name: 'Círculo Expandido',
    count: 25,
    weeks: [9, 20],
    description: 'Conexões indiretas e especialistas',
    characters: []
  },
  final: {
    name: 'Círculo Final',
    count: 10,
    weeks: [21, 26],
    description: 'Personagens chave para resolução',
    characters: []
  }
};

export const tensionCycles = [
  { name: 'Descoberta', weeks: [1, 5, 9, 13, 17, 21, 25], description: 'Novas pistas e esperança' },
  { name: 'Análise', weeks: [2, 6, 10, 14, 18, 22, 26], description: 'Processamento e reflexão' },
  { name: 'Revelação', weeks: [3, 7, 11, 15, 19, 23, 27], description: 'Plot twists e paranoia' },
  { name: 'Conexão', weeks: [4, 8, 12, 16, 20, 24, 28], description: 'Desenvolvimento emocional' }
];

export const monetizationPoints = [
  { week: 3, type: 'analysis', item: 'Análise Laboratorial Expressa', price: '$4.99' },
  { week: 5, type: 'info', item: 'Dossiê Completo de Suspeito', price: '$2.99' },
  { week: 8, type: 'tool', item: 'Software de Análise de Padrões', price: '$9.99' },
  { week: 12, type: 'service', item: 'Investigador Particular - 1 semana', price: '$14.99' },
  { week: 16, type: 'access', item: 'Acesso a Arquivos Policiais', price: '$7.99' },
  { week: 20, type: 'consultation', item: 'Consulta com Profiler Criminal', price: '$19.99' },
  { week: 24, type: 'priority', item: 'Análise Prioritária de Evidências', price: '$12.99' }
];

// Dados psicológicos atualizados com base na consultoria do Dr. Marcos
export const sarahProfile: PsychologyProfile = {
  coreState: 'Complicated Grief + Professional Hypervigilance',
  traumaResponse: 'hypervigilance',
  copingMechanisms: [
    'Work hyperfocus (16-18h/dia)',
    'Over-documentation compulsiva',
    'Control rituals e rotinas',
    'Information hoarding',
    'Social isolation'
  ],
  communicationPattern: 'Mensagens longas quando ativada, timing inconsistente, sharing compulsivo',
  vulnerabilityLevel: 'critical',
  stressIndicators: [
    'Boundary blurring pessoal/profissional',
    'Fact-checking obsessivo',
    'Validation seeking constante',
    'Emotional regulation através do trabalho'
  ]
};

export const killerDeterioration = {
  weeks1_4: {
    state: 'Peak Control',
    characteristics: 'Calm, confident, enjoying game',
    stressLevel: 10,
    behaviors: ['Meticulous planning', 'No rush', 'Enjoying investigation posts']
  },
  weeks5_8: {
    state: 'Adaptation Stress',
    characteristics: 'Media attention creating internal conflict',
    stressLevel: 35,
    behaviors: ['More cautious', 'Paranoid checking', 'Obsessive monitoring']
  },
  weeks9_11: {
    state: 'Pressure Breakdown',
    characteristics: 'National attention triggering narcissism vs survival',
    stressLevel: 75,
    behaviors: ['Mistakes increase', 'Less planning', 'Careless digital behavior']
  },
  week12: {
    state: 'Final Collapse',
    characteristics: 'Complete decompensation, mask falls',
    stressLevel: 100,
    behaviors: ['Desperate control attempts', 'Possible confession', 'Violence escalation risk']
  }
};

export const communityTraumaProgression = {
  weeks1_3: {
    phase: 'Denial & Rationalization',
    psychology: 'Random crimes, not connected',
    youPopBehavior: 'Normal posting with occasional concern',
    copingMechanism: 'Cognitive minimization of threat'
  },
  weeks4_6: {
    phase: 'Recognition & Anxiety',
    psychology: 'Awareness dawning, media connecting cases',
    youPopBehavior: 'More safety-focused posts, check-ins',
    copingMechanism: 'Increased community solidarity'
  },
  weeks7_9: {
    phase: 'Hypervigilance & Fear',
    psychology: 'National attention validates threat',
    youPopBehavior: 'Defensive posting, privacy increases',
    copingMechanism: 'Route changes, group activities'
  },
  weeks10_12: {
    phase: 'Community Traumatization',
    psychology: 'Collective trauma, everyone affected',
    youPopBehavior: 'Some stop posting, others obsessively',
    copingMechanism: 'Trust breakdown, isolation increase'
  }
};

export const vulnerablePopulations = [
  {
    group: 'Young Adults',
    risk: 'high',
    reason: 'Primary demographic similarity to victims',
    symptoms: ['Sleep problems', 'Hypervigilance', 'Social withdrawal']
  },
  {
    group: 'Parents',
    risk: 'high', 
    reason: 'Protective anxiety for children',
    symptoms: ['Overprotective behaviors', 'Anxiety about children safety', 'Guilt about not preventing']
  },
  {
    group: 'Elderly',
    risk: 'medium',
    reason: 'Historical trauma may be retriggered',
    symptoms: ['Increased isolation', 'Memory problems', 'Physical health decline']
  },
  {
    group: 'Previous Trauma Survivors',
    risk: 'critical',
    reason: 'Retraumatization risk',
    symptoms: ['PTSD symptom return', 'Dissociation', 'Substance use increase']
  }
];

export const psychologyTypes = {
  protagonistProfiles: [
    {
      type: 'Guilt-Ridden Friend',
      psychology: 'Survivors guilt, missed warning signs',
      behavior: 'Overcompensating helpfulness masking self-blame',
      infoAccess: 'Victims personal secrets, relationship dynamics',
      characterArc: 'Learning self-forgiveness vs spiraling depression'
    },
    {
      type: 'Protective Parent', 
      psychology: 'Hypervigilant parental anxiety',
      behavior: 'Information gathering to protect own children',
      infoAccess: 'Community gossip, family networks',
      characterArc: 'Balancing protection with paranoia'
    },
    {
      type: 'Conflicted Professional',
      psychology: 'Professional ethics vs personal involvement',
      behavior: 'Sharing information against protocol due to moral obligation',
      infoAccess: 'Official records, procedural insights',
      characterArc: 'Career vs conscience decision-making'
    },
    {
      type: 'Suspicious Neighbor',
      psychology: 'Hypervigilance mixed with social awkwardness',
      behavior: 'Obsessive observation of others, conspiracy thinking', 
      infoAccess: 'Behavioral patterns, unusual activities',
      characterArc: 'Paranoia vs legitimate concerns'
    },
    {
      type: 'Former Victim Survivor',
      psychology: 'Trauma reactivation from previous experience',
      behavior: 'Alternating between helping and self-protection',
      infoAccess: 'Understanding predator behavior patterns',
      characterArc: 'Using past trauma to help vs retraumatization'
    }
  ],
  commercialProfiles: [
    {
      type: 'Opportunistic Entrepreneur',
      psychology: 'Capitalizing on crisis while maintaining plausible altruism',
      behavior: 'Offering services that sound helpful but cost money',
      complexity: 'Genuine desire to help mixed with financial motivation'
    },
    {
      type: 'Guilt-Motivated Service Provider', 
      psychology: 'Using professional skills to assuage helplessness',
      behavior: 'Providing services at cost/free due to community connection',
      complexity: 'Professional competence with emotional investment'
    }
  ]
};

export const digitalBehaviorPatterns = {
  normalPosting: {
    patterns: ['Social connection seeking', 'Identity performance', 'Information sharing', 'Relationship maintenance'],
    frequency: 'Regular, predictable',
    tone: 'Casual, social'
  },
  traumaAffected: {
    patterns: ['Hypervigilance documentation', 'Social support seeking', 'Identity fragmentation', 'Control attempts'],
    frequency: 'Erratic, intense bursts',
    tone: 'Emotional, urgent'
  },
  investigationAware: {
    patterns: ['Self-censorship', 'Performance anxiety', 'Information filtering', 'Social policing'],
    frequency: 'Decreased, careful',
    tone: 'Guarded, calculated'
  }
};

export function getWeekData(week: number): WeekData {
  const act = narrativeActs.find(a => week >= a.weeks[0] && week <= a.weeks[1]);
  const events = act?.events.filter(e => e.week === week) || [];
  const intensity = tensionCycles.find(c => c.weeks.includes(week))?.name.toLowerCase() as WeekData['intensity'];
  
  // Calculate tension based on week and events
  const baseTension = Math.min(week * 3, 75);
  const eventTension = events.reduce((sum, e) => {
    const impactValue = { low: 5, medium: 10, high: 20, critical: 30 }[e.impact];
    return sum + impactValue;
  }, 0);
  
  return {
    week,
    act: act?.name || '',
    intensity: intensity || 'discovery',
    events,
    newCharacters: [],
    playerActions: Math.floor(Math.random() * 10) + 5,
    tensionLevel: Math.min(baseTension + eventTension, 100)
  };
}