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

// Dados da narrativa estruturados - ARQUITETURA COMPACTA 12 SEMANAS
export const narrativeActs: Act[] = [
  {
    id: 'act1',
    name: 'ATO I - INSERÇÃO',
    weeks: [1, 3],
    description: 'Gancho inicial: Sarah contacta jogador, primeira morte ativa',
    color: '#10b981',
    charactersIntroduced: 8,
    events: [
      {
        id: 'e1',
        week: 1,
        type: 'character_intro',
        title: 'Contato Inicial - QR Code',
        description: 'Sarah Soares encontra jogador via QR Code desesperada após morte da Marina',
        impact: 'critical',
        characters: ['Sarah Soares']
      },
      {
        id: 'e2',
        week: 1,
        type: 'discovery',
        title: 'Caso Marina Revelado',
        description: 'Sarah apresenta evidências que irmã foi assassinada, não acidente',
        impact: 'high'
      },
      {
        id: 'e3',
        week: 2,
        type: 'character_intro',
        title: 'Círculo Interno',
        description: '7 personagens próximos à Marina: família, amigos, colegas',
        impact: 'medium',
        characters: ['Detective Silva', 'João Costa', 'Ana Paula']
      },
      {
        id: 'e4',
        week: 3,
        type: 'death',
        title: 'Segunda Vítima - Escalação',
        description: 'Serial killer mata durante investigação, confirmando padrão',
        impact: 'critical'
      }
    ]
  },
  {
    id: 'act2',
    name: 'ATO II - EXPANSÃO',
    weeks: [4, 8],
    description: 'Rede social expande, múltiplas mortes, atenção nacional',
    color: '#3b82f6', 
    charactersIntroduced: 20,
    events: [
      {
        id: 'e5',
        week: 4,
        type: 'character_intro',
        title: 'Rede Social Expandida',
        description: '12 novos personagens via conexões das vítimas',
        impact: 'medium',
        characters: ['Vizinhos', 'Colegas', 'Conhecidos']
      },
      {
        id: 'e6',
        week: 5,
        type: 'death',
        title: 'Terceira Vítima',
        description: 'Morte semanal estabelece padrão de 1 morte/semana',
        impact: 'critical'
      },
      {
        id: 'e7',
        week: 6,
        type: 'discovery',
        title: 'Atenção da Mídia',
        description: 'Caso ganha atenção nacional, pressão no killer aumenta',
        impact: 'high'
      },
      {
        id: 'e8',
        week: 7,
        type: 'death',
        title: 'Quarta Vítima',
        description: 'Killer sob pressão, comportamento começa a se degradar',
        impact: 'critical'
      },
      {
        id: 'e9',
        week: 8,
        type: 'character_intro',
        title: 'Especialistas e Comerciais',
        description: '8 personagens comerciais oferecem serviços de investigação',
        impact: 'medium',
        characters: ['Peritos', 'Consultores', 'Investigadores privados']
      }
    ]
  },
  {
    id: 'act3',
    name: 'ATO III - CONVERGÊNCIA',
    weeks: [9, 11],
    description: 'Killer em colapso, evidências convergem, countdown final',
    color: '#f59e0b',
    charactersIntroduced: 6,
    events: [
      {
        id: 'e10',
        week: 9,
        type: 'death',
        title: 'Quinta Vítima - Desespero',
        description: 'Killer em breakdown psicológico, mata de forma mais descuidada',
        impact: 'critical'
      },
      {
        id: 'e11',
        week: 9,
        type: 'pulse',
        title: 'Killer Consciente',
        description: 'Sinais que o assassino sabe da investigação e monitora YouPop!',
        impact: 'critical'
      },
      {
        id: 'e12',
        week: 10,
        type: 'reveal',
        title: 'Suspeitos Finais',
        description: 'Evidências convergem para 3-5 suspeitos principais',
        impact: 'high'
      },
      {
        id: 'e13',
        week: 10,
        type: 'discovery',
        title: 'Padrão Psicológico',
        description: 'Motivação e método do killer finalmente compreendidos',
        impact: 'critical'
      },
      {
        id: 'e14',
        week: 11,
        type: 'reveal',
        title: 'Countdown - 72h',
        description: 'Próxima vítima será morta em 72 horas - decisão final necessária',
        impact: 'critical'
      }
    ]
  },
  {
    id: 'act4',
    name: 'ATO IV - RESOLUÇÃO',
    weeks: [12, 12],
    description: 'Semana final: acusação, confronto, consequências',
    color: '#ef4444',
    charactersIntroduced: 2,
    events: [
      {
        id: 'e15',
        week: 12,
        type: 'reveal',
        title: 'Acusação Final',
        description: 'Jogador apresenta as 3 informações críticas e identifica killer',
        impact: 'critical'
      },
      {
        id: 'e16',
        week: 12,
        type: 'reveal',
        title: 'Confronto e Revelação',
        description: 'Killer é confrontado, verdade completa emerge',
        impact: 'critical'
      },
      {
        id: 'e17',
        week: 12,
        type: 'reveal',
        title: 'Consequências Imediatas',
        description: 'Sucesso salva próxima vítima / Fracasso resulta em mais uma morte',
        impact: 'critical'
      },
      {
        id: 'e18',
        week: 12,
        type: 'reveal',
        title: 'Epílogo e Impacto',
        description: 'Destino dos personagens, trauma comunitário, Sarah\'s recovery',
        impact: 'medium'
      }
    ]
  }
];

// REDISTRIBUIÇÃO COMPACTA - 36 personagens em 12 semanas
export const characterCircles = {
  internal: {
    name: 'Círculo Interno',
    count: 8,
    weeks: [1, 2],
    description: 'Personagens iniciais: Sarah + 7 próximos à Marina',
    characters: [
      'Sarah Soares - Irmã da vítima (jornalista)',
      'Detetive Silva - Investigador oficial',
      'Dr. Martinez - Médico legista',
      'João Costa - Namorado de Marina',
      'Ana Paula - Melhor amiga de Marina',
      'Roberto Alves - Chefe de Marina',
      'Lucia Santos - Vizinha que ouviu gritos',
      'Pedro Lima - Último a ver Marina viva'
    ]
  },
  social: {
    name: 'Círculo Social',
    count: 12,
    weeks: [3, 5],
    description: 'Rede social das vítimas expandida rapidamente',
    characters: [
      'Carla Mendes - Colega de trabalho',
      'Tiago Ferreira - Ex-namorado de Marina',
      'Prof. Helena - Professora da faculdade',
      'Miguel Santos - Vizinho do prédio',
      'Fernanda Lima - Amiga da academia',
      'Carlos Ramos - Colega do João',
      'Patricia Souza - Prima da Ana Paula',
      'Ricardo Neves - Bartender do local',
      'Juliana Costa - Irmã do João',
      'André Oliveira - Amigo do grupo',
      'Monica Pereira - Colega da Sarah',
      'Diego Almeida - Fotógrafo freelancer'
    ]
  },
  commercial: {
    name: 'Círculo Comercial',
    count: 8,
    weeks: [6, 8],
    description: 'Especialistas e serviços investigativos',
    characters: [
      'Dra. Amanda - Perita criminal privada',
      'Marcos Tech - Especialista em análise digital',
      'Investigador Bruno - PI experiente',
      'Laura Forense - Analista de evidências',
      'Prof. Eduardo - Profiler comportamental',
      'Técnico Raul - Especialista em segurança',
      'Detetive Clara - Ex-policial consultora',
      'Perito João - Análise laboratorial expressa'
    ]
  },
  final: {
    name: 'Círculo Final',
    count: 8,
    weeks: [9, 12],
    description: 'Personagens críticos para resolução + suspeitos',
    characters: [
      'Testemunha X - Informação crucial',
      'Suspeito A - Conexão com todas as vítimas',
      'Suspeito B - Comportamento suspeito',
      'Suspeito C - Álibis questionáveis',
      'Informante - Conhece segredos do killer',
      'Especialista Y - Decodifica padrão final',
      'Personagem Chave - Última peça do puzzle',
      'Survivor - Potencial próxima vítima'
    ]
  }
};

// CICLOS DE TENSÃO COMPACTOS - 12 SEMANAS
export const tensionCycles = [
  { name: 'Descoberta', weeks: [1, 4, 7, 10], description: 'Novas pistas, personagens, esperança' },
  { name: 'Análise', weeks: [2, 5, 8, 11], description: 'Processamento intensivo, conexões' },
  { name: 'Revelação', weeks: [3, 6, 9, 12], description: 'Plot twists, mortes, paranoia crescente' }
];

// MONETIZAÇÃO ACELERADA - 12 SEMANAS  
export const monetizationPoints = [
  { week: 2, type: 'analysis', item: 'Análise Laboratorial Expressa', price: '$4.99' },
  { week: 3, type: 'info', item: 'Dossiê Completo de Suspeito', price: '$2.99' },
  { week: 5, type: 'tool', item: 'Software de Análise de Padrões', price: '$9.99' },
  { week: 7, type: 'service', item: 'Investigador Particular - 2 semanas', price: '$19.99' },
  { week: 8, type: 'access', item: 'Acesso a Arquivos Policiais', price: '$7.99' },
  { week: 10, type: 'consultation', item: 'Consulta com Profiler Criminal', price: '$24.99' },
  { week: 11, type: 'priority', item: 'Análise Prioritária URGENTE', price: '$19.99' }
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
  
  // Calculate tension for 12-week timeline (more intense progression)
  const baseTension = Math.min(week * 7, 84); // Accelerated base tension
  const eventTension = events.reduce((sum, e) => {
    const impactValue = { low: 5, medium: 10, high: 20, critical: 35 }[e.impact];
    return sum + impactValue;
  }, 0);
  
  // Add killer deterioration bonus
  let killerStress = 0;
  if (week >= 1 && week <= 4) killerStress = 5;
  else if (week >= 5 && week <= 8) killerStress = 15;
  else if (week >= 9 && week <= 11) killerStress = 25;
  else if (week === 12) killerStress = 35;
  
  return {
    week,
    act: act?.name || '',
    intensity: intensity || 'discovery',
    events,
    newCharacters: [],
    playerActions: Math.floor(Math.random() * 15) + 8, // More actions in compact timeline
    tensionLevel: Math.min(baseTension + eventTension + killerStress, 100)
  };
}