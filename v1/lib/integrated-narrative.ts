// TIMELINE INTEGRADO - PATRICIA + MARCOS RECOMMENDATIONS
// 12 semanas | 12-15 mortes | Realismo investigativo + Psicologia autêntica

export interface DeathEvent {
  week: number;
  victim: string;
  method: string;
  location: string;
  evidence_quality: 'poor' | 'moderate' | 'good' | 'excellent';
  killer_stress_level: number;
  investigation_response: string;
  player_hook: string;
  monetization_opportunity?: string;
}

export interface WeeklyHook {
  day: number;
  type: 'cliffhanger' | 'revelation' | 'threat' | 'breakthrough' | 'setback';
  trigger: string;
  resolution_timing: '24h' | '48h' | '72h' | 'next_week';
  monetization_gate?: boolean;
}

// CRONOGRAMA DE MORTES - 12 EM 12 SEMANAS (1 POR SEMANA)
export const deathTimeline: DeathEvent[] = [
  // ATO I - INSERÇÃO (Semanas 1-3): 3 MORTES
  {
    week: 1,
    victim: 'Marina Soares (Passado)',
    method: 'Estrangulamento + Posicionamento ritual',
    location: 'Apartamento próprio',
    evidence_quality: 'moderate',
    killer_stress_level: 10,
    investigation_response: 'Tratado como crime isolado pela polícia',
    player_hook: 'Sarah encontra inconsistências que polícia ignorou',
    monetization_opportunity: 'Análise de Cena do Crime ($4.99)'
  },
  {
    week: 2,
    victim: 'Júlia Mendes',
    method: 'Método similar + Nova signature',
    location: 'Park público, área isolada',
    evidence_quality: 'poor',
    killer_stress_level: 15,
    investigation_response: 'Polícia ainda não conecta os casos',
    player_hook: 'Sarah identifica padrão que autoridades perderam',
  },
  {
    week: 3,
    victim: 'Amanda Costa',
    method: 'Escalação - método mais violento',
    location: 'Estacionamento de shopping',
    evidence_quality: 'good',
    killer_stress_level: 25,
    investigation_response: 'Task force criada, caso ganha atenção',
    player_hook: 'Primeira evidência direta de serial killer',
    monetization_opportunity: 'Dossiê Completo de Vítimas ($2.99)'
  },

  // ATO II - EXPANSÃO (Semanas 4-8): 5 MORTES
  {
    week: 4,
    victim: 'Carla Oliveira',
    method: 'Método padronizado estabelecido',
    location: 'Residência, invasão noturna',
    evidence_quality: 'moderate',
    killer_stress_level: 30,
    investigation_response: 'FBI consultoria solicitada',
    player_hook: 'Killer deixa mensagem indireta para Sarah',
  },
  {
    week: 5,
    victim: 'Renata Silva',
    method: 'Primeira variação significativa',
    location: 'Local de trabalho após expediente',
    evidence_quality: 'excellent',
    killer_stress_level: 40,
    investigation_response: 'Perfil psicológico desenvolvido',
    player_hook: 'Breakthrough: Sarah descobre conexão entre vítimas',
    monetization_opportunity: 'Software de Análise de Padrões ($9.99)'
  },
  {
    week: 6,
    victim: 'Patrícia Ramos',
    method: 'Killer adapta método após atenção da mídia',
    location: 'Hotel, registro falso',
    evidence_quality: 'poor',
    killer_stress_level: 50,
    investigation_response: 'Atenção nacional, cobertura 24/7',
    player_hook: 'Killer responde diretamente à investigação da Sarah',
  },
  {
    week: 7,
    victim: 'Fernanda Lima',
    method: 'Sinais de pressa, menos cuidado',
    location: 'Via pública, risco maior',
    evidence_quality: 'good',
    killer_stress_level: 60,
    investigation_response: 'Operação policial massiva',
    player_hook: 'Sarah recebe ameaça direta',
    monetization_opportunity: 'Investigador Particular ($19.99)'
  },
  {
    week: 8,
    victim: 'Luciana Torres',
    method: 'Erro significativo cometido',
    location: 'Local com câmeras de segurança',
    evidence_quality: 'excellent',
    killer_stress_level: 70,
    investigation_response: 'Primeira evidência física sólida',
    player_hook: 'Jogador identifica possível suspeito em vídeo',
  },

  // ATO III - CONVERGÊNCIA (Semanas 9-11): 3 MORTES  
  {
    week: 9,
    victim: 'Mônica Santos',
    method: 'Deterioração psicológica visível',
    location: 'Próximo à casa da Sarah (intimidação)',
    evidence_quality: 'excellent',
    killer_stress_level: 80,
    investigation_response: 'Lista de suspeitos reduzida a 5',
    player_hook: 'Killer está se aproximando - medo pessoal',
    monetization_opportunity: 'Consulta com Profiler Criminal ($24.99)'
  },
  {
    week: 10,
    victim: 'Daniela Souza',
    method: 'Padrão quebrado - ato desesperado',
    location: 'Testemunha ocular escapa',
    evidence_quality: 'excellent',
    killer_stress_level: 90,
    investigation_response: 'Descrição física do suspeito',
    player_hook: 'Sarah reconhece descrição - conhece o killer',
  },
  {
    week: 11,
    victim: 'Tentativa em Isabela Cruz (SOBREVIVE)',
    method: 'Falha - completamente desorganizado',
    location: 'Local público, multidão',
    evidence_quality: 'excellent',
    killer_stress_level: 95,
    investigation_response: 'Testemunhas múltiplas, cerco se fecha',
    player_hook: 'Sarah deve escolher - confrontar ou chamar polícia',
    monetization_opportunity: 'Análise Prioritária URGENTE ($19.99)'
  },

  // ATO IV - RESOLUÇÃO (Semana 12): 1 TENTATIVA FINAL
  {
    week: 12,
    victim: 'Sarah Soares (ALVO FINAL)',
    method: 'Confronto direto',
    location: 'Determinado pelas escolhas do jogador',
    evidence_quality: 'excellent',
    killer_stress_level: 100,
    investigation_response: 'Operação de resgate em tempo real',
    player_hook: 'Decisões do jogador determinam se Sarah sobrevive',
  }
];

// SISTEMA DE HOOKS DIÁRIOS/SEMANAIS
export const engagementHooks = {
  // HOOKS DIÁRIOS (Micro-engajamento)
  daily_hooks: {
    // Segunda-feira: Revelar nova evidência
    monday: {
      trigger: 'Sarah encontra nova pista',
      content: 'Foto/documento via WhatsApp',
      action_required: 'Analisar e responder',
      time_pressure: '24h para resposta'
    },
    // Terça-feira: Desenvolvimento de personagem  
    tuesday: {
      trigger: 'Conversa emocional com personagem',
      content: 'Revelação pessoal importante',
      action_required: 'Escolher apoio ou pressionar',
      consequence: 'Afeta trust level e informações futuras'
    },
    // Quarta-feira: Análise técnica
    wednesday: {
      trigger: 'Evidência complexa precisa análise',
      content: 'Ferramentas SaaS disponíveis',
      action_required: 'Decidir investir ou não',
      monetization: 'Premium tools desbloqueiam insights'
    },
    // Quinta-feira: Confronto/tensão
    thursday: {
      trigger: 'Conflito entre personagens',
      content: 'Versões contraditórias da verdade',
      action_required: 'Decidir em quem confiar',
      stakes: 'Escolha errada = informação falsa'
    },
    // Sexta-feira: Cliffhanger de fim de semana
    friday: {
      trigger: 'Descoberta que muda tudo',
      content: 'Plot twist ou ameaça direta',
      action_required: 'Decisão crítica',
      resolution: 'Só resolve na segunda-feira'
    },
    // Sábado-Domingo: Processamento
    weekend: {
      trigger: 'Tempo para teorizar',
      content: 'Sarah compartilha reflexões',
      action_required: 'Ajudar a conectar pontos',
      reward: 'Insights exclusivos se participar'
    }
  },

  // HOOKS SEMANAIS (Macro-narrativa)
  weekly_progression: {
    week_1: {
      hook: 'Sarah descobre que irmã foi assassinada',
      escalation: 'Segunda morte conectada',
      cliffhanger: 'Killer sabe sobre a investigação',
      resolution_gate: 'Player deve decidir continuar ou parar'
    },
    week_2: {
      hook: 'Padrão emerge claramente',
      escalation: 'Terceira morte confirma serial killer',
      cliffhanger: 'Sarah recebe mensagem anônima com pista',
      resolution_gate: 'Pista leva a local perigoso'
    },
    week_3: {
      hook: 'Breakthrough na investigação',
      escalation: 'Mídia nacional pega o caso',
      cliffhanger: 'Killer muda MO em resposta à atenção',
      resolution_gate: 'Player deve adaptar estratégia'
    }
    // ... continua para todas as 12 semanas
  }
};

// ESTRATÉGIAS DE MONETIZAÇÃO INTEGRADAS
export const monetizationStrategy = {
  // FREEMIUM MODEL
  free_content: {
    basic_evidence: 'Fotos de baixa qualidade, análise básica',
    limited_tools: '3 usos grátis por semana',
    delayed_access: 'Informações liberadas 24h depois',
    community_features: 'Discussão com outros players'
  },

  // PREMIUM TIERS
  premium_tiers: [
    {
      name: 'Investigador Básico',
      price: '$4.99/semana',
      benefits: [
        'Evidências em alta resolução',
        'Ferramentas de análise ilimitadas',
        'Acesso imediato a informações',
        'Chat prioritário com Sarah'
      ]
    },
    {
      name: 'Detective Profissional', 
      price: '$9.99/semana',
      benefits: [
        'Tudo do Básico +',
        'Consultas com especialistas',
        'Análises laboratoriais expressas',
        'Dossiês completos de suspeitos',
        'Acesso a arquivos policiais'
      ]
    },
    {
      name: 'Task Force Elite',
      price: '$19.99/semana',
      benefits: [
        'Tudo do Profissional +',
        'Investigador particular dedicado',
        'Análise prioritária de evidências',
        'Acesso a testemunhas exclusivas',
        'Suporte 24/7 da Sarah'
      ]
    }
  ],

  // MICROTRANSAÇÕES PONTUAIS
  one_time_purchases: [
    {
      item: 'Análise de Cena do Crime',
      price: '$2.99',
      trigger: 'Nova morte descoberta',
      benefit: 'Detalhes forenses detalhados'
    },
    {
      item: 'Software de Reconhecimento Facial',
      price: '$7.99', 
      trigger: 'Suspeito em vídeo de segurança',
      benefit: 'Identificação automática'
    },
    {
      item: 'Consulta Psicológica Express',
      price: '$12.99',
      trigger: 'Behavioral analysis necessária',
      benefit: 'Profile do killer atualizado'
    },
    {
      item: 'Acesso VIP ao YouPop!',
      price: '$15.99',
      trigger: 'Investigação de redes sociais',
      benefit: 'Posts privados e histórico completo'
    }
  ],

  // TIME-GATED CONTENT
  urgency_monetization: {
    express_analysis: {
      scenario: 'Evidência crítica precisa análise',
      free_timeline: '72 horas',
      paid_timeline: '1 hora',
      price: '$4.99',
      hook: 'Sarah diz que tempo é crítico'
    },
    priority_access: {
      scenario: 'Testemunha só fala com "investigador credenciado"',
      free_option: 'Esperar Sarah conseguir acesso',
      paid_option: 'Comprar credencial falsa',
      price: '$8.99',
      risk: 'Pode ser descoberto'
    }
  }
};

// SISTEMA DE RETENTION HOOKS
export const retentionMechanics = {
  daily_rewards: {
    login_streak: 'Bonus de evidências por login consecutivo',
    daily_clue: 'Pista exclusiva por dia',
    sarah_status: 'Update do estado emocional da Sarah'
  },

  weekly_climax: {
    friday_cliffhanger: 'Sempre termina semana com tensão máxima',
    weekend_processing: 'Sarah precisa de ajuda para processar',
    monday_resolution: 'Resposta do cliffhanger',
    tuesday_escalation: 'Consequências das decisões'
  },

  investment_escalation: {
    sunk_cost: 'Quanto mais investido, mais difícil parar',
    character_bonds: 'Relacionamentos emocionais com NPCs', 
    story_ownership: 'Player sente responsabilidade pela investigação',
    fear_of_missing_out: 'Outros players avançando na história'
  }
};

// BREAK POINTS CRÍTICOS (Momentos de Abandono)
export const churnPrevention = {
  week_2_barrier: {
    problem: 'Realidade do commitment de 3 meses',
    solution: 'Primeira morte pessoal (conhecido da Sarah)',
    hook: 'Emotional investment increases dramatically'
  },

  week_6_fatigue: {
    problem: 'Repetition fatigue, fórmula predictable',
    solution: 'Killer breaks pattern, threatens Sarah directly', 
    hook: 'Personal stakes replace investigative curiosity'
  },

  week_10_climax: {
    problem: 'Impatience with resolution',
    solution: 'Sarah confronts killer, needs immediate help',
    hook: 'Player agency in life-or-death situation'
  }
};

export const totalRevenuePotential = {
  conservative_user: '$60-80 total (12 weeks)',
  engaged_user: '$120-160 total',
  whale_user: '$200+ total',
  average_expected: '$95 per player'
};