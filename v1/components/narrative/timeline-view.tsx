'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { narrativeActs, getWeekData, killerDeterioration } from '@/lib/narrative-data';
import { Calendar, Clock, Users, AlertTriangle, Skull, Eye, Lightbulb, Heart } from 'lucide-react';

interface TimelineViewProps {
  selectedWeek: number;
  onWeekSelect: (week: number) => void;
}

export default function TimelineView({ selectedWeek, onWeekSelect }: TimelineViewProps) {
  const weeks = Array.from({ length: 28 }, (_, i) => i + 1);
  
  const getEventIcon = (type: string) => {
    switch (type) {
      case 'death': return <Skull className="w-4 h-4 text-red-500" />;
      case 'discovery': return <Eye className="w-4 h-4 text-blue-500" />;
      case 'reveal': return <Lightbulb className="w-4 h-4 text-yellow-500" />;
      case 'character_intro': return <Users className="w-4 h-4 text-green-500" />;
      case 'pulse': return <Heart className="w-4 h-4 text-purple-500" />;
      default: return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const getActColor = (week: number) => {
    const act = narrativeActs.find(a => week >= a.weeks[0] && week <= a.weeks[1]);
    return act?.color || '#6b7280';
  };

  const selectedWeekData = getWeekData(selectedWeek);

  return (
    <div className="space-y-8">
      {/* Header com informações da semana selecionada */}
      <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Calendar className="w-6 h-6" />
            Semana {selectedWeek}
          </h2>
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-sm">
              {selectedWeekData.act}
            </span>
            <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-sm capitalize">
              {selectedWeekData.intensity}
            </span>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-orange-400" />
              <span className="text-sm">Tensão: {selectedWeekData.tensionLevel}%</span>
            </div>
          </div>
        </div>
        
        {selectedWeekData.events.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-300">Eventos da Semana</h3>
            {selectedWeekData.events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-700/50 rounded p-4 flex items-start gap-3"
              >
                {getEventIcon(event.type)}
                <div className="flex-1">
                  <h4 className="font-semibold text-white">{event.title}</h4>
                  <p className="text-gray-400 text-sm">{event.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`px-2 py-1 rounded text-xs ${
                      event.impact === 'critical' ? 'bg-red-500/20 text-red-400' :
                      event.impact === 'high' ? 'bg-orange-500/20 text-orange-400' :
                      event.impact === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-gray-500/20 text-gray-400'
                    }`}>
                      {event.impact.toUpperCase()}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Estado Psicológico do Killer */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-300 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-400" />
            Estado Psicológico do Serial Killer
          </h3>
          {(() => {
            let killerState = null;
            if (selectedWeek >= 1 && selectedWeek <= 4) {
              killerState = killerDeterioration.weeks1_4;
            } else if (selectedWeek >= 5 && selectedWeek <= 8) {
              killerState = killerDeterioration.weeks5_8;
            } else if (selectedWeek >= 9 && selectedWeek <= 11) {
              killerState = killerDeterioration.weeks9_11;
            } else if (selectedWeek === 12) {
              killerState = killerDeterioration.week12;
            }

            if (killerState) {
              return (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-500/10 border border-red-500/30 rounded p-4"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-red-300">{killerState.state}</h4>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-red-400">Estresse:</span>
                      <div className="w-20 bg-gray-600 rounded-full h-2">
                        <div 
                          className="bg-red-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${killerState.stressLevel}%` }}
                        />
                      </div>
                      <span className="text-sm text-red-300">{killerState.stressLevel}%</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-300 mb-3">{killerState.characteristics}</p>
                  <div className="space-y-1">
                    <div className="text-xs text-gray-400">Comportamentos observáveis:</div>
                    {killerState.behaviors.map((behavior: string, behaviorIndex: number) => (
                      <div key={behaviorIndex} className="text-xs text-gray-300 flex items-center gap-1">
                        <div className="w-1 h-1 rounded-full bg-red-400" />
                        {behavior}
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            }
            return (
              <div className="bg-gray-700/30 rounded p-4">
                <p className="text-sm text-gray-400">Período pós-investigação</p>
              </div>
            );
          })()}
        </div>
      </div>

      {/* Timeline Visual */}
      <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold mb-6">Timeline Completo - 28 Semanas</h3>
        
        <div className="relative">
          {/* Linha de fundo dos atos */}
          <div className="flex mb-4">
            {narrativeActs.map((act) => {
              const width = ((act.weeks[1] - act.weeks[0] + 1) / 28) * 100;
              return (
                <div
                  key={act.id}
                  className="h-2 rounded"
                  style={{ 
                    width: `${width}%`, 
                    backgroundColor: act.color + '40',
                    border: `1px solid ${act.color}`
                  }}
                />
              );
            })}
          </div>

          {/* Grid de semanas */}
          <div className="grid grid-cols-14 gap-1 lg:grid-cols-28">
            {weeks.map((week) => {
              const weekData = getWeekData(week);
              const isSelected = week === selectedWeek;
              const hasEvents = weekData.events.length > 0;
              
              return (
                <motion.button
                  key={week}
                  onClick={() => onWeekSelect(week)}
                  className={`
                    relative h-12 w-full rounded border-2 transition-all duration-200
                    ${isSelected 
                      ? 'border-white bg-white/20 shadow-lg scale-110' 
                      : 'border-gray-600 bg-gray-700/50 hover:bg-gray-600/50'
                    }
                  `}
                  style={{ 
                    backgroundColor: isSelected 
                      ? getActColor(week) + '40'
                      : hasEvents 
                        ? getActColor(week) + '20'
                        : undefined
                  }}
                  whileHover={{ scale: isSelected ? 1.1 : 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-xs font-bold text-white">{week}</span>
                  
                  {/* Indicadores de eventos */}
                  {hasEvents && (
                    <div className="absolute -top-1 -right-1 flex gap-1">
                      {weekData.events.slice(0, 3).map((event, i) => (
                        <div
                          key={i}
                          className="w-2 h-2 rounded-full"
                          style={{
                            backgroundColor: 
                              event.type === 'death' ? '#ef4444' :
                              event.type === 'discovery' ? '#3b82f6' :
                              event.type === 'reveal' ? '#eab308' :
                              event.type === 'character_intro' ? '#10b981' :
                              '#8b5cf6'
                          }}
                        />
                      ))}
                    </div>
                  )}
                  
                  {/* Barra de tensão */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-600 rounded-b">
                    <div 
                      className="h-full bg-red-500 rounded-b transition-all duration-500"
                      style={{ width: `${weekData.tensionLevel}%` }}
                    />
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Legenda dos atos */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-4 gap-4">
            {narrativeActs.map((act) => (
              <div key={act.id} className="flex items-center gap-3 p-3 bg-gray-700/30 rounded">
                <div 
                  className="w-4 h-4 rounded"
                  style={{ backgroundColor: act.color }}
                />
                <div>
                  <h4 className="font-semibold text-sm text-white">{act.name}</h4>
                  <p className="text-xs text-gray-400">
                    Semanas {act.weeks[0]}-{act.weeks[1]} • {act.charactersIntroduced} personagens
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legenda de eventos */}
      <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
        <h3 className="text-lg font-semibold mb-4">Tipos de Eventos</h3>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { type: 'death', label: 'Morte', color: 'text-red-500' },
            { type: 'discovery', label: 'Descoberta', color: 'text-blue-500' },
            { type: 'reveal', label: 'Revelação', color: 'text-yellow-500' },
            { type: 'character_intro', label: 'Novo Personagem', color: 'text-green-500' },
            { type: 'pulse', label: 'Pulse/Tensão', color: 'text-purple-500' }
          ].map(({ type, label, color }) => (
            <div key={type} className="flex items-center gap-2">
              {getEventIcon(type)}
              <span className={`text-sm ${color}`}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}