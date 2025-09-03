'use client';

import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { getWeekData, narrativeActs, tensionCycles } from '@/lib/narrative-data';
import { TrendingUp, AlertTriangle, Activity } from 'lucide-react';

export default function TensionGraph() {
  // Gerar dados de tensão para 12 semanas
  const tensionData = Array.from({ length: 12 }, (_, i) => {
    const week = i + 1;
    const weekData = getWeekData(week);
    const act = narrativeActs.find(a => week >= a.weeks[0] && week <= a.weeks[1]);
    const cycle = tensionCycles.find(c => c.weeks.includes(week));
    
    return {
      week,
      tension: weekData.tensionLevel,
      events: weekData.events.length,
      act: act?.name.split(' - ')[1] || act?.name,
      actColor: act?.color,
      cycle: cycle?.name,
      description: cycle?.description
    };
  });

  // Dados para distribuição de eventos por tipo
  const eventTypeData = [
    { type: 'Mortes', count: 5, color: '#ef4444' },
    { type: 'Descobertas', count: 8, color: '#3b82f6' },
    { type: 'Revelações', count: 12, color: '#eab308' },
    { type: 'Novos Personagens', count: 15, color: '#10b981' },
    { type: 'Pulse/Tensão', count: 6, color: '#8b5cf6' }
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-gray-800 border border-gray-600 rounded-lg p-3 shadow-lg">
          <p className="text-white font-semibold">{`Semana ${label}`}</p>
          <p className="text-blue-400">{`Tensão: ${payload[0].value}%`}</p>
          <p className="text-gray-400">{`Ato: ${data.act}`}</p>
          <p className="text-gray-400">{`Ciclo: ${data.cycle}`}</p>
          {data.events > 0 && (
            <p className="text-yellow-400">{`Eventos: ${data.events}`}</p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700">
        <h2 className="text-2xl font-bold flex items-center gap-2 mb-4">
          <TrendingUp className="w-6 h-6" />
          Curva de Tensão Narrativa
        </h2>
        <p className="text-gray-400">
          Análise da evolução da tensão e intensidade emocional ao longo de 12 semanas compactas
        </p>
      </div>

      {/* Gráfico Principal de Tensão */}
      <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
          <Activity className="w-5 h-5" />
          Evolução da Tensão por Semana
        </h3>
        
        <div className="h-96 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={tensionData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <defs>
                <linearGradient id="tensionGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="week" 
                stroke="#9ca3af"
                tick={{ fontSize: 12 }}
              />
              <YAxis 
                stroke="#9ca3af"
                tick={{ fontSize: 12 }}
                domain={[0, 100]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey="tension" 
                stroke="#ef4444" 
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#tensionGradient)" 
              />
              <Line
                type="monotone"
                dataKey="events"
                stroke="#eab308"
                strokeWidth={2}
                dot={{ r: 4, fill: '#eab308' }}
                activeDot={{ r: 6 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Legenda dos Atos */}
        <div className="mt-4 flex flex-wrap gap-4">
          {narrativeActs.map((act) => (
            <div key={act.id} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded"
                style={{ backgroundColor: act.color }}
              />
              <span className="text-sm text-gray-400">
                S{act.weeks[0]}-{act.weeks[1]}: {act.name.split(' - ')[1]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Métricas de Tensão */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <motion.div
          className="bg-gray-800/30 rounded-lg p-6 border border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded bg-red-500/20">
              <AlertTriangle className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Pico Máximo</h3>
              <p className="text-sm text-gray-400">Tensão</p>
            </div>
          </div>
          <div className="text-2xl font-bold text-white">95%</div>
          <p className="text-sm text-gray-400">Semana 24 - Countdown</p>
        </motion.div>

        <motion.div
          className="bg-gray-800/30 rounded-lg p-6 border border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded bg-blue-500/20">
              <TrendingUp className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Média Geral</h3>
              <p className="text-sm text-gray-400">28 semanas</p>
            </div>
          </div>
          <div className="text-2xl font-bold text-white">62%</div>
          <p className="text-sm text-gray-400">Tensão sustentável</p>
        </motion.div>

        <motion.div
          className="bg-gray-800/30 rounded-lg p-6 border border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded bg-green-500/20">
              <Activity className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Ciclos</h3>
              <p className="text-sm text-gray-400">Padrão</p>
            </div>
          </div>
          <div className="text-2xl font-bold text-white">4</div>
          <p className="text-sm text-gray-400">Tipos de semanas</p>
        </motion.div>

        <motion.div
          className="bg-gray-800/30 rounded-lg p-6 border border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded bg-purple-500/20">
              <AlertTriangle className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Eventos</h3>
              <p className="text-sm text-gray-400">Total</p>
            </div>
          </div>
          <div className="text-2xl font-bold text-white">46</div>
          <p className="text-sm text-gray-400">Pontos de interesse</p>
        </motion.div>
      </div>

      {/* Distribuição de Eventos */}
      <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold mb-6">Distribuição de Eventos por Tipo</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {eventTypeData.map((eventType, index) => (
            <motion.div
              key={eventType.type}
              className="bg-gray-700/50 rounded-lg p-4 text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <div 
                className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center text-white font-bold text-lg"
                style={{ backgroundColor: eventType.color + '20', border: `2px solid ${eventType.color}` }}
              >
                {eventType.count}
              </div>
              <h4 className="font-semibold text-white text-sm mb-1">{eventType.type}</h4>
              <div className="w-full bg-gray-600 rounded-full h-2">
                <div 
                  className="h-2 rounded-full transition-all duration-1000"
                  style={{ 
                    width: `${(eventType.count / 46) * 100}%`,
                    backgroundColor: eventType.color 
                  }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">
                {Math.round((eventType.count / 46) * 100)}%
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Análise de Ciclos */}
      <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold mb-6">Ciclos de Intensidade</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {tensionCycles.map((cycle, index) => (
            <motion.div
              key={cycle.name}
              className="bg-gray-700/50 rounded-lg p-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <h4 className="font-semibold text-white mb-2">{cycle.name}</h4>
              <p className="text-sm text-gray-400 mb-3">{cycle.description}</p>
              
              <div className="space-y-1">
                <div className="text-xs text-gray-500">Semanas:</div>
                <div className="flex flex-wrap gap-1">
                  {cycle.weeks.slice(0, 7).map((week) => (
                    <span 
                      key={week}
                      className="px-2 py-1 bg-gray-600 rounded text-xs text-white"
                    >
                      {week}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-yellow-500 mt-0.5" />
            <div>
              <h4 className="font-semibold text-yellow-400 mb-2">Balanceamento Crítico</h4>
              <p className="text-sm text-gray-300">
                A alternância entre ciclos de descoberta, análise, revelação e conexão é essencial 
                para manter o engajamento sem causar fadiga emocional ao longo de 6+ meses.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}