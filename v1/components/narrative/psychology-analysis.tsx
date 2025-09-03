'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  sarahProfile, 
  killerDeterioration, 
  communityTraumaProgression, 
  vulnerablePopulations,
  psychologyTypes,
  digitalBehaviorPatterns 
} from '@/lib/narrative-data';
import { 
  Brain, 
  Heart, 
  Users, 
  AlertTriangle, 
  Eye, 
  Shield, 
  Smartphone,
  TrendingDown,
  Activity,
  User,
  MessageSquare,
  Clock
} from 'lucide-react';

export default function PsychologyAnalysis() {
  const [selectedSection, setSelectedSection] = useState('sarah');

  const sections = [
    { id: 'sarah', name: 'Sarah Soares', icon: <User className="w-4 h-4" />, color: 'blue' },
    { id: 'killer', name: 'Serial Killer', icon: <AlertTriangle className="w-4 h-4" />, color: 'red' },
    { id: 'community', name: 'Trauma Comunitário', icon: <Users className="w-4 h-4" />, color: 'purple' },
    { id: 'characters', name: 'Perfis de Personagens', icon: <Brain className="w-4 h-4" />, color: 'green' },
    { id: 'digital', name: 'Comportamento Digital', icon: <Smartphone className="w-4 h-4" />, color: 'orange' }
  ];

  const getSectionColor = (color: string) => {
    const colors = {
      blue: 'border-blue-500/30 bg-blue-500/10',
      red: 'border-red-500/30 bg-red-500/10', 
      purple: 'border-purple-500/30 bg-purple-500/10',
      green: 'border-green-500/30 bg-green-500/10',
      orange: 'border-orange-500/30 bg-orange-500/10'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const renderSarahProfile = () => (
    <div className="space-y-6">
      {/* Perfil Principal */}
      <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-blue-400" />
          Sarah Soares - Perfil Psicológico Complexo
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-white mb-3">Estado Psicológico Central</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-400" />
                <span className="text-sm text-gray-300">Luto Complicado pela Marina</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-orange-400" />
                <span className="text-sm text-gray-300">Hipervigilância Profissional</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-yellow-400" />
                <span className="text-sm text-gray-300">Culpa do Sobrevivente</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-purple-400" />
                <span className="text-sm text-gray-300">Busca por Controle via Investigação</span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Nível de Vulnerabilidade</h4>
            <div className="bg-red-500/20 rounded-lg p-4 border border-red-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-red-300 font-semibold">CRÍTICO</span>
                <AlertTriangle className="w-5 h-5 text-red-400" />
              </div>
              <div className="w-full bg-gray-600 rounded-full h-2">
                <div className="bg-red-500 h-2 rounded-full" style={{ width: '90%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mecanismos de Enfrentamento */}
      <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
        <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-green-400" />
          Mecanismos de Enfrentamento
        </h4>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {sarahProfile.copingMechanisms.map((mechanism, index) => (
            <motion.div
              key={index}
              className="bg-gray-700/50 rounded p-3 flex items-start gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Activity className="w-4 h-4 text-blue-400 mt-0.5" />
              <span className="text-sm text-gray-300">{mechanism}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Comportamento WhatsApp */}
      <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
        <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-green-400" />
          Padrões de Comunicação WhatsApp
        </h4>
        <div className="bg-gray-700/30 rounded-lg p-4">
          <p className="text-gray-300 text-sm mb-3">{sarahProfile.communicationPattern}</p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-lg font-bold text-white">Longas</div>
              <div className="text-xs text-gray-400">Quando emocionalmente ativada</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-white">Inconsistente</div>
              <div className="text-xs text-gray-400">Tempo de resposta variável</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-white">Compulsivo</div>
              <div className="text-xs text-gray-400">Compartilhamento de evidências</div>
            </div>
          </div>
        </div>
      </div>

      {/* Arco do Personagem */}
      <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
        <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
          <TrendingDown className="w-5 h-5 text-purple-400" />
          Potencial Arco de Desenvolvimento
        </h4>
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white font-bold text-sm">1</div>
              <div className="w-0.5 h-8 bg-green-500 mt-1" />
            </div>
            <div>
              <h5 className="font-semibold text-green-400">Início</h5>
              <p className="text-sm text-gray-300">Determinada, focada, mas emocionalmente frágil</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-sm">2</div>
              <div className="w-0.5 h-8 bg-orange-500 mt-1" />
            </div>
            <div>
              <h5 className="font-semibold text-orange-400">Meio</h5>
              <p className="text-sm text-gray-300">Obsessão aumenta, limites se deterioram</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white font-bold text-sm">3</div>
            <div>
              <h5 className="font-semibold text-red-400">Final</h5>
              <p className="text-sm text-gray-300">Deve aprender enfrentamento saudável ou risco de colapso psicológico</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderKillerDeterioration = () => (
    <div className="space-y-6">
      <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-red-400" />
          Deterioração Psicológica Progressiva - 12 Semanas
        </h3>
        <p className="text-gray-400 mb-6">
          Assassino organizado de alto funcionamento com deterioração realística baseada em padrões documentados
        </p>
      </div>

      {Object.entries(killerDeterioration).map(([phase, data], index) => (
        <motion.div
          key={phase}
          className="bg-gray-800/30 rounded-lg p-6 border border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.2 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-white flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ 
                  backgroundColor: 
                    data.stressLevel <= 25 ? '#10b981' :
                    data.stressLevel <= 50 ? '#f59e0b' :
                    data.stressLevel <= 75 ? '#ef4444' : '#dc2626'
                }}
              />
              {data.state} - {phase.replace('weeks', 'Semanas ').replace('_', '-')}
            </h4>
            <div className="text-right">
              <div className="text-sm text-gray-400">Nível de Estresse</div>
              <div className="text-lg font-bold text-white">{data.stressLevel}%</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h5 className="font-semibold text-gray-300 mb-2">Características Psicológicas</h5>
              <p className="text-sm text-gray-400 mb-4">{data.characteristics}</p>
              
              <div className="w-full bg-gray-600 rounded-full h-2 mb-2">
                <div 
                  className="h-2 rounded-full transition-all duration-1000"
                  style={{ 
                    width: `${data.stressLevel}%`,
                    backgroundColor: 
                      data.stressLevel <= 25 ? '#10b981' :
                      data.stressLevel <= 50 ? '#f59e0b' :
                      data.stressLevel <= 75 ? '#ef4444' : '#dc2626'
                  }}
                />
              </div>
            </div>

            <div>
              <h5 className="font-semibold text-gray-300 mb-2">Comportamentos Observáveis</h5>
              <div className="space-y-2">
                {data.behaviors.map((behavior, behaviorIndex) => (
                  <div key={behaviorIndex} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2" />
                    <span className="text-sm text-gray-300">{behavior}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );

  const renderCommunityTrauma = () => (
    <div className="space-y-6">
      <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-purple-400" />
          Progressão do Trauma Comunitário
        </h3>
        <p className="text-gray-400 mb-6">
          Impacto psicológico coletivo que se desenvolve ao longo de 12 semanas
        </p>
      </div>

      {Object.entries(communityTraumaProgression).map(([phase, data], index) => (
        <motion.div
          key={phase}
          className="bg-gray-800/30 rounded-lg p-6 border border-gray-700"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.15 }}
        >
          <h4 className="font-semibold text-white mb-4">
            {phase.replace('weeks', 'Semanas ').replace('_', '-')}: {data.phase}
          </h4>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="bg-gray-700/50 rounded p-4">
              <h5 className="font-semibold text-purple-300 mb-2 flex items-center gap-2">
                <Brain className="w-4 h-4" />
                Psicologia
              </h5>
              <p className="text-sm text-gray-300">{data.psychology}</p>
            </div>
            
            <div className="bg-gray-700/50 rounded p-4">
              <h5 className="font-semibold text-blue-300 mb-2 flex items-center gap-2">
                <Smartphone className="w-4 h-4" />
                YouPop! Behavior
              </h5>
              <p className="text-sm text-gray-300">{data.youPopBehavior}</p>
            </div>
            
            <div className="bg-gray-700/50 rounded p-4">
              <h5 className="font-semibold text-green-300 mb-2 flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Enfrentamento
              </h5>
              <p className="text-sm text-gray-300">{data.copingMechanism}</p>
            </div>
          </div>
        </motion.div>
      ))}

      {/* Populações Vulneráveis */}
      <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
        <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-yellow-400" />
          Populações Vulneráveis
        </h4>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {vulnerablePopulations.map((population, index) => (
            <motion.div
              key={population.group}
              className="bg-gray-700/50 rounded-lg p-4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-center justify-between mb-3">
                <h5 className="font-semibold text-white">{population.group}</h5>
                <span className={`px-2 py-1 rounded text-xs font-semibold ${
                  population.risk === 'critical' ? 'bg-red-500/20 text-red-400' :
                  population.risk === 'high' ? 'bg-orange-500/20 text-orange-400' :
                  'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {population.risk.toUpperCase()}
                </span>
              </div>
              <p className="text-sm text-gray-400 mb-3">{population.reason}</p>
              <div className="space-y-1">
                <div className="text-xs text-gray-500">Sintomas comuns:</div>
                {population.symptoms.map((symptom, symptomIndex) => (
                  <div key={symptomIndex} className="text-xs text-gray-300 flex items-center gap-1">
                    <div className="w-1 h-1 rounded-full bg-gray-400" />
                    {symptom}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCharacterProfiles = () => (
    <div className="space-y-6">
      {/* Protagonistas */}
      <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Brain className="w-5 h-5 text-green-400" />
          Perfis Psicológicos - Protagonistas
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {psychologyTypes.protagonistProfiles.map((profile, index) => (
            <motion.div
              key={profile.type}
              className="bg-gray-700/50 rounded-lg p-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <h4 className="font-semibold text-white mb-2">{profile.type}</h4>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-blue-300">Psicologia:</span>
                  <p className="text-gray-300">{profile.psychology}</p>
                </div>
                <div>
                  <span className="text-green-300">Comportamento:</span>
                  <p className="text-gray-300">{profile.behavior}</p>
                </div>
                <div>
                  <span className="text-purple-300">Acesso à Informação:</span>
                  <p className="text-gray-300">{profile.infoAccess}</p>
                </div>
                <div>
                  <span className="text-orange-300">Arco do Personagem:</span>
                  <p className="text-gray-300">{profile.characterArc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Personagens Comerciais */}
      <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-purple-400" />
          Perfis Psicológicos - Personagens Comerciais
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {psychologyTypes.commercialProfiles.map((profile, index) => (
            <motion.div
              key={profile.type}
              className="bg-gray-700/50 rounded-lg p-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <h4 className="font-semibold text-white mb-2">{profile.type}</h4>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-blue-300">Psicologia:</span>
                  <p className="text-gray-300">{profile.psychology}</p>
                </div>
                <div>
                  <span className="text-green-300">Comportamento:</span>
                  <p className="text-gray-300">{profile.behavior}</p>
                </div>
                <div>
                  <span className="text-purple-300">Complexidade:</span>
                  <p className="text-gray-300">{profile.complexity}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderDigitalBehavior = () => (
    <div className="space-y-6">
      <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Smartphone className="w-5 h-5 text-orange-400" />
          Padrões de Comportamento Digital
        </h3>
        <p className="text-gray-400 mb-6">
          Análise psicológica dos padrões de posting na YouPop! e comunicação via WhatsApp
        </p>
      </div>

      {Object.entries(digitalBehaviorPatterns).map(([behaviorType, data], index) => (
        <motion.div
          key={behaviorType}
          className="bg-gray-800/30 rounded-lg p-6 border border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.15 }}
        >
          <h4 className="font-semibold text-white mb-4 capitalize">
            {behaviorType.replace(/([A-Z])/g, ' $1').replace('Posting', ' - Posting')}
          </h4>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="bg-gray-700/50 rounded p-4">
              <h5 className="font-semibold text-blue-300 mb-2">Padrões</h5>
              <div className="space-y-1">
                {data.patterns.map((pattern, patternIndex) => (
                  <div key={patternIndex} className="text-sm text-gray-300 flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    {pattern}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gray-700/50 rounded p-4">
              <h5 className="font-semibold text-green-300 mb-2">Frequência</h5>
              <p className="text-sm text-gray-300">{data.frequency}</p>
            </div>
            
            <div className="bg-gray-700/50 rounded p-4">
              <h5 className="font-semibold text-purple-300 mb-2">Tom</h5>
              <p className="text-sm text-gray-300">{data.tone}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );

  const renderSection = () => {
    switch(selectedSection) {
      case 'sarah': return renderSarahProfile();
      case 'killer': return renderKillerDeterioration();  
      case 'community': return renderCommunityTrauma();
      case 'characters': return renderCharacterProfiles();
      case 'digital': return renderDigitalBehavior();
      default: return renderSarahProfile();
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700">
        <h2 className="text-2xl font-bold flex items-center gap-2 mb-4">
          <Brain className="w-6 h-6" />
          Análise Psicológica - Dr. Marcos Ribeiro
        </h2>
        <p className="text-gray-400">
          Consultoria psicológica detalhada para representação autêntica e responsável 
          de trauma, luto e comportamento humano sob pressão extrema.
        </p>
      </div>

      {/* Navigation */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => setSelectedSection(section.id)}
            className={`p-4 rounded-lg border transition-all duration-300 ${
              selectedSection === section.id
                ? getSectionColor(section.color)
                : 'border-gray-600 bg-gray-700/30 hover:border-gray-400'
            }`}
          >
            <div className="flex flex-col items-center gap-2">
              {section.icon}
              <span className="text-sm font-semibold text-white">{section.name}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Content */}
      <motion.div
        key={selectedSection}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {renderSection()}
      </motion.div>

      {/* Guidelines */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-green-400">
            <Shield className="w-5 h-5" />
            Elementos Aprovados
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 mt-2" />
              <span className="text-sm text-gray-300">Complexidade psicológica da Sarah como investigadora movida pelo trauma</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 mt-2" />
              <span className="text-sm text-gray-300">Deterioração realística do serial killer (organizado → desorganizado)</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 mt-2" />
              <span className="text-sm text-gray-300">Progressão do trauma comunitário ao longo de 12 semanas</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 mt-2" />
              <span className="text-sm text-gray-300">Comportamentos autênticos de testemunhas/suspeitos</span>
            </div>
          </div>
        </div>

        <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-orange-400">
            <AlertTriangle className="w-5 h-5" />
            Representação Responsável
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-orange-400 mt-2" />
              <span className="text-sm text-gray-300">Evitar romantização do trauma - mostrar impacto realístico</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-orange-400 mt-2" />
              <span className="text-sm text-gray-300">Luto não-linear - recuperação tem altos e baixos</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-orange-400 mt-2" />
              <span className="text-sm text-gray-300">Diversidade psicológica - pessoas reagem diferentemente</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-orange-400 mt-2" />
              <span className="text-sm text-gray-300">Sensibilidade cultural na representação emocional</span>
            </div>
          </div>
        </div>
      </div>

      {/* Status Final */}
      <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-white">Status: PSICOLOGICAMENTE VIÁVEL ✅</h3>
            <p className="text-sm text-gray-400">Framework estabelecido para desenvolvimento autêntico de personagens</p>
          </div>
        </div>
        <p className="text-sm text-gray-300">
          A arquitetura v3.0 permite desenvolvimento de personagens psicologicamente autênticos 
          com representação responsável de trauma, luto e impacto comunitário. Pronto para 
          que Ricardo desenvolva perfis completos usando estes fundamentos psicológicos.
        </p>
      </div>
    </div>
  );
}