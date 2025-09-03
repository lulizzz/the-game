'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { narrativeActs } from '@/lib/narrative-data';
import { 
  Play, 
  Expand, 
  Target, 
  CheckCircle, 
  Clock, 
  Users, 
  AlertTriangle,
  Skull,
  Eye,
  Lightbulb,
  Heart,
  ChevronDown,
  ChevronRight
} from 'lucide-react';

export default function ActsOverview() {
  const [selectedAct, setSelectedAct] = useState<string>('act1');
  const [expandedAct, setExpandedAct] = useState<string | null>(null);

  const actIcons = {
    act1: <Play className="w-6 h-6" />,
    act2: <Expand className="w-6 h-6" />,
    act3: <Target className="w-6 h-6" />,
    act4: <CheckCircle className="w-6 h-6" />
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'death': return <Skull className="w-4 h-4 text-red-400" />;
      case 'discovery': return <Eye className="w-4 h-4 text-blue-400" />;
      case 'reveal': return <Lightbulb className="w-4 h-4 text-yellow-400" />;
      case 'character_intro': return <Users className="w-4 h-4 text-green-400" />;
      case 'pulse': return <Heart className="w-4 h-4 text-purple-400" />;
      default: return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const selectedActData = narrativeActs.find(act => act.id === selectedAct);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700">
        <h2 className="text-2xl font-bold flex items-center gap-2 mb-4">
          <Play className="w-6 h-6" />
          Estrutura em 4 Atos - 28 Semanas
        </h2>
        <p className="text-gray-400">
          Arquitetura temporal inovadora que sustenta tensão e engajamento ao longo de 6+ meses
        </p>
      </div>

      {/* Timeline dos Atos */}
      <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
        <div className="relative">
          {/* Linha do tempo */}
          <div className="flex items-center justify-between mb-8 relative">
            <div className="absolute top-4 left-0 right-0 h-0.5 bg-gray-600" />
            
            {narrativeActs.map((act, index) => {
              const isSelected = selectedAct === act.id;
              const duration = act.weeks[1] - act.weeks[0] + 1;
              
              return (
                <motion.div
                  key={act.id}
                  className="relative z-10 cursor-pointer"
                  onClick={() => setSelectedAct(act.id)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                      isSelected
                        ? 'border-white shadow-lg shadow-white/50'
                        : 'border-gray-500 hover:border-gray-300'
                    }`}
                    style={{ backgroundColor: act.color }}
                  >
                    <div className="text-white text-xs">
                      {actIcons[act.id as keyof typeof actIcons]}
                    </div>
                  </div>
                  
                  <div className="absolute top-10 left-1/2 transform -translate-x-1/2 text-center">
                    <div className="text-sm font-semibold text-white whitespace-nowrap">
                      {act.name.split(' - ')[1] || act.name}
                    </div>
                    <div className="text-xs text-gray-400">
                      {duration} semanas
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Cards dos Atos */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
            {narrativeActs.map((act) => {
              const isSelected = selectedAct === act.id;
              const duration = act.weeks[1] - act.weeks[0] + 1;
              const eventsCount = act.events.length;
              
              return (
                <motion.div
                  key={act.id}
                  className={`p-4 rounded-lg border cursor-pointer transition-all duration-300 ${
                    isSelected
                      ? 'border-white bg-white/5 shadow-lg'
                      : 'border-gray-600 bg-gray-700/30 hover:border-gray-400'
                  }`}
                  onClick={() => setSelectedAct(act.id)}
                  whileHover={{ y: -2 }}
                  style={{ borderColor: isSelected ? act.color : undefined }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="p-2 rounded"
                      style={{ backgroundColor: act.color + '20' }}
                    >
                      {actIcons[act.id as keyof typeof actIcons]}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-sm">
                        {act.name}
                      </h3>
                      <p className="text-xs text-gray-400">
                        Semanas {act.weeks[0]}-{act.weeks[1]}
                      </p>
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-300 mb-4 line-clamp-3">
                    {act.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-gray-600/50 rounded p-2 text-center">
                      <div className="font-semibold text-white">{duration}</div>
                      <div className="text-gray-400">Semanas</div>
                    </div>
                    <div className="bg-gray-600/50 rounded p-2 text-center">
                      <div className="font-semibold text-white">{eventsCount}</div>
                      <div className="text-gray-400">Eventos</div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Detalhes do Ato Selecionado */}
      <AnimatePresence mode="wait">
        {selectedActData && (
          <motion.div
            key={selectedAct}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-gray-800/30 rounded-lg p-6 border border-gray-700"
            style={{ borderColor: selectedActData.color + '40' }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div
                className="p-3 rounded-lg"
                style={{ backgroundColor: selectedActData.color + '20' }}
              >
                {actIcons[selectedActData.id as keyof typeof actIcons]}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">
                  {selectedActData.name}
                </h3>
                <p className="text-gray-400">
                  {selectedActData.description}
                </p>
              </div>
            </div>

            {/* Métricas do Ato */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="bg-gray-700/50 rounded-lg p-4 text-center">
                <Clock className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                <div className="text-xl font-bold text-white">
                  {selectedActData.weeks[1] - selectedActData.weeks[0] + 1}
                </div>
                <div className="text-sm text-gray-400">Semanas</div>
              </div>
              
              <div className="bg-gray-700/50 rounded-lg p-4 text-center">
                <Users className="w-6 h-6 text-green-400 mx-auto mb-2" />
                <div className="text-xl font-bold text-white">
                  {selectedActData.charactersIntroduced}
                </div>
                <div className="text-sm text-gray-400">Personagens</div>
              </div>
              
              <div className="bg-gray-700/50 rounded-lg p-4 text-center">
                <AlertTriangle className="w-6 h-6 text-orange-400 mx-auto mb-2" />
                <div className="text-xl font-bold text-white">
                  {selectedActData.events.length}
                </div>
                <div className="text-sm text-gray-400">Eventos</div>
              </div>
              
              <div className="bg-gray-700/50 rounded-lg p-4 text-center">
                <Skull className="w-6 h-6 text-red-400 mx-auto mb-2" />
                <div className="text-xl font-bold text-white">
                  {selectedActData.events.filter(e => e.type === 'death').length}
                </div>
                <div className="text-sm text-gray-400">Mortes</div>
              </div>
            </div>

            {/* Timeline de Eventos */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Eventos Principais
              </h4>
              
              {selectedActData.events.map((event, index) => (
                <motion.div
                  key={event.id}
                  className="bg-gray-700/50 rounded-lg p-4 flex items-start gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="text-sm font-bold text-white bg-gray-600 rounded px-2 py-1">
                      S{event.week}
                    </div>
                    {getEventIcon(event.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h5 className="font-semibold text-white mb-1">
                      {event.title}
                    </h5>
                    <p className="text-sm text-gray-400 mb-2">
                      {event.description}
                    </p>
                    
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        event.impact === 'critical' ? 'bg-red-500/20 text-red-400' :
                        event.impact === 'high' ? 'bg-orange-500/20 text-orange-400' :
                        event.impact === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-gray-500/20 text-gray-400'
                      }`}>
                        {event.impact.toUpperCase()}
                      </span>
                      
                      {event.characters && (
                        <span className="text-xs text-gray-500">
                          {event.characters.join(', ')}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mecânica de Tensão Sustentável */}
      <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Heart className="w-5 h-5 text-purple-400" />
          Ciclos de Tensão Sustentável
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {[
            { name: 'Descoberta', color: 'bg-green-500', description: 'Novas pistas, novos personagens, esperança' },
            { name: 'Análise', color: 'bg-blue-500', description: 'Processamento de evidências, tempo para reflexão' },
            { name: 'Revelação', color: 'bg-orange-500', description: 'Plot twists, mortes inesperadas, paranoia' },
            { name: 'Conexão', color: 'bg-purple-500', description: 'Relacionamentos, desenvolvimento emocional' }
          ].map((cycle, index) => (
            <motion.div
              key={cycle.name}
              className="bg-gray-700/50 rounded-lg p-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-3 h-3 rounded-full ${cycle.color}`} />
                <h4 className="font-semibold text-white">{cycle.name}</h4>
              </div>
              <p className="text-sm text-gray-400">
                {cycle.description}
              </p>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-blue-400 mt-0.5" />
            <div>
              <h4 className="font-semibold text-blue-400 mb-2">Timing Realístico Integrado</h4>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• Análises laboratoriais: 3-7 dias</li>
                <li>• Entrevistas agendadas: Personagens têm disponibilidade real</li>
                <li>• Investigações burocráticas: Documentos demoram para serem obtidos</li>
                <li>• Relacionamentos: Confiança se constrói ao longo de semanas</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}