'use client';

import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { monetizationPoints } from '@/lib/narrative-data';
import { 
  DollarSign, 
  Users, 
  Clock, 
  Target, 
  TrendingUp, 
  MessageSquare,
  Smartphone,
  Brain,
  Shield,
  Zap
} from 'lucide-react';

export default function MetricsDashboard() {
  // Dados de monetização
  const revenueData = [
    { week: 3, revenue: 4.99, type: 'analysis' },
    { week: 5, revenue: 2.99, type: 'info' },
    { week: 8, revenue: 9.99, type: 'tool' },
    { week: 12, revenue: 14.99, type: 'service' },
    { week: 16, revenue: 7.99, type: 'access' },
    { week: 20, revenue: 19.99, type: 'consultation' },
    { week: 24, revenue: 12.99, type: 'priority' }
  ];

  // Distribuição de personagens - TIMELINE COMPACTO
  const characterDistribution = [
    { name: 'Círculo Interno', value: 8, color: '#10b981' },
    { name: 'Círculo Social', value: 12, color: '#3b82f6' },
    { name: 'Círculo Comercial', value: 8, color: '#f59e0b' },
    { name: 'Círculo Final', value: 8, color: '#ef4444' }
  ];

  // Distribuição de informações
  const infoDistribution = [
    { name: 'Verdadeiros', value: 17.5, color: '#10b981' },
    { name: 'Mentirosos Intencionais', value: 12.5, color: '#ef4444' },
    { name: 'Mentirosos Acidentais', value: 22.5, color: '#f59e0b' },
    { name: 'Neutros', value: 32.5, color: '#3b82f6' },
    { name: 'Comerciais', value: 12.5, color: '#8b5cf6' }
  ];

  const totalRevenue = revenueData.reduce((sum, item) => sum + item.revenue, 0);
  
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-800 border border-gray-600 rounded-lg p-3 shadow-lg">
          <p className="text-white font-semibold">{payload[0].name}</p>
          <p className="text-blue-400">{`${payload[0].value}${payload[0].name.includes('Revenue') ? '$' : '%'}`}</p>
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
          <Target className="w-6 h-6" />
          Dashboard de Métricas & Viabilidade
        </h2>
        <p className="text-gray-400">
          Análise completa de viabilidade técnica, engajamento e potencial de receita
        </p>
      </div>

      {/* KPIs Principais */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <motion.div
          className="bg-gradient-to-br from-green-500/20 to-green-600/10 rounded-lg p-6 border border-green-500/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded bg-green-500/20">
              <DollarSign className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Receita Estimada</h3>
              <p className="text-sm text-gray-400">Por jogador/28 semanas</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-white mb-2">${totalRevenue}</div>
          <p className="text-sm text-green-400">+15% vs média do mercado</p>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 rounded-lg p-6 border border-blue-500/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded bg-blue-500/20">
              <Users className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Total Personagens</h3>
              <p className="text-sm text-gray-400">IA Conversacional</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-white mb-2">36</div>
          <p className="text-sm text-blue-400">Introdução acelerada</p>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 rounded-lg p-6 border border-purple-500/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded bg-purple-500/20">
              <Clock className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Duração</h3>
              <p className="text-sm text-gray-400">Experiência compacta</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-white mb-2">12</div>
          <p className="text-sm text-purple-400">Semanas (~3 meses)</p>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-orange-500/20 to-orange-600/10 rounded-lg p-6 border border-orange-500/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded bg-orange-500/20">
              <TrendingUp className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Retention</h3>
              <p className="text-sm text-gray-400">Estimado</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-white mb-2">78%</div>
          <p className="text-sm text-orange-400">Engajamento longo prazo</p>
        </motion.div>
      </div>

      {/* Gráficos de Análise */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Distribuição de Personagens */}
        <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Users className="w-5 h-5" />
            Distribuição de Personagens
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={characterDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  dataKey="value"
                >
                  {characterDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {characterDistribution.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }} />
                <span className="text-sm text-gray-300">{item.name}: {item.value} personagens</span>
              </div>
            ))}
          </div>
        </div>

        {/* Receita por Semana */}
        <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <DollarSign className="w-5 h-5" />
            Oportunidades de Monetização
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis 
                  dataKey="week" 
                  stroke="#9ca3af"
                  tick={{ fontSize: 12 }}
                />
                <YAxis 
                  stroke="#9ca3af"
                  tick={{ fontSize: 12 }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="revenue" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Tipologia de Informações */}
      <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
          <Brain className="w-5 h-5" />
          Distribuição de Tipos de Informação
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-6">
          {infoDistribution.map((info, index) => (
            <motion.div
              key={info.name}
              className="bg-gray-700/50 rounded-lg p-4 text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <div 
                className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center text-white font-bold text-lg"
                style={{ backgroundColor: info.color + '20', border: `2px solid ${info.color}` }}
              >
                {info.value}%
              </div>
              <h4 className="font-semibold text-white text-sm">{info.name}</h4>
            </motion.div>
          ))}
        </div>

        <div className="h-32">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={infoDistribution} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis type="number" stroke="#9ca3af" tick={{ fontSize: 12 }} />
              <YAxis type="category" dataKey="name" stroke="#9ca3af" tick={{ fontSize: 10 }} width={120} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value">
                {infoDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Desafios Técnicos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-red-400">
            <Shield className="w-5 h-5" />
            Desafios Críticos
          </h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Brain className="w-5 h-5 text-red-400 mt-0.5" />
              <div>
                <h4 className="font-semibold text-red-300">IA Consistency</h4>
                <p className="text-sm text-gray-300">Sistema de memória para 40+ personagens por 28 semanas</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-red-400 mt-0.5" />
              <div>
                <h4 className="font-semibold text-red-300">Engagement Maintenance</h4>
                <p className="text-sm text-gray-300">Manter interesse por 6+ meses sem perder jogadores</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Zap className="w-5 h-5 text-red-400 mt-0.5" />
              <div>
                <h4 className="font-semibold text-red-300">Production Scale</h4>
                <p className="text-sm text-gray-300">Volume massivo de content e sistema de QA</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-green-400">
            <Target className="w-5 h-5" />
            Elementos Viáveis
          </h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <MessageSquare className="w-5 h-5 text-green-400 mt-0.5" />
              <div>
                <h4 className="font-semibold text-green-300">WhatsApp Integration</h4>
                <p className="text-sm text-gray-300">Plataforma perfeita para experiência imersiva</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <TrendingUp className="w-5 h-5 text-green-400 mt-0.5" />
              <div>
                <h4 className="font-semibold text-green-300">Diferencial Único</h4>
                <p className="text-sm text-gray-300">Nenhum jogo atual opera nesta escala temporal</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <DollarSign className="w-5 h-5 text-green-400 mt-0.5" />
              <div>
                <h4 className="font-semibold text-green-300">Monetização Natural</h4>
                <p className="text-sm text-gray-300">Microtransações contextualizadas na narrativa</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Roadmap de Implementação */}
      <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
          <Smartphone className="w-5 h-5" />
          Requirements para Fase 2
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-4">
            <h4 className="font-semibold text-white">Consultores Especializados</h4>
            <div className="space-y-2 text-sm text-gray-300">
              <p>• Dra. Patricia - Procedimentos investigativos</p>
              <p>• Dr. Marcos - Perfis psicológicos de 40+ personagens</p>
              <p>• Ricardo - Characters com backstories interconectadas</p>
              <p>• Marina - Voice engines para IA</p>
              <p>• Lucas - Puzzles de longa duração</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-white">Sistemas Técnicos</h4>
            <div className="space-y-2 text-sm text-gray-300">
              <p>• Memory Bank por personagem</p>
              <p>• Narrative Constraints Engine</p>
              <p>• Temporal Awareness System</p>
              <p>• IA Validation System</p>
              <p>• WhatsApp Integration Layer</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-white">Gancho Inicial</h4>
            <div className="space-y-2 text-sm text-gray-300">
              <p>• Campanha QR Codes físicos</p>
              <p>• Vídeo de socorro da Sarah</p>
              <p>• Landing page otimizada</p>
              <p>• Conversion funnel WhatsApp</p>
              <p>• Analytics de descoberta</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}