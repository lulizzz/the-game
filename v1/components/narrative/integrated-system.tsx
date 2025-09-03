'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { deathTimeline, engagementHooks, monetizationStrategy, retentionMechanics, totalRevenuePotential } from '@/lib/integrated-narrative';
import { 
  Skull, 
  DollarSign, 
  Clock, 
  AlertTriangle, 
  TrendingUp, 
  Target, 
  Calendar,
  Zap,
  Heart,
  Shield,
  Eye,
  Users
} from 'lucide-react';

export default function IntegratedSystem() {
  const [selectedWeek, setSelectedWeek] = useState(1);
  const [selectedTab, setSelectedTab] = useState('deaths');

  const selectedDeath = deathTimeline.find(d => d.week === selectedWeek);
  
  const getStressColor = (level: number) => {
    if (level <= 25) return 'text-green-400 bg-green-500/20';
    if (level <= 50) return 'text-yellow-400 bg-yellow-500/20';
    if (level <= 75) return 'text-orange-400 bg-orange-500/20';
    return 'text-red-400 bg-red-500/20';
  };

  const getEvidenceColor = (quality: string) => {
    switch(quality) {
      case 'excellent': return 'text-green-400 bg-green-500/20';
      case 'good': return 'text-blue-400 bg-blue-500/20';
      case 'moderate': return 'text-yellow-400 bg-yellow-500/20';
      case 'poor': return 'text-red-400 bg-red-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700">
        <h2 className="text-2xl font-bold flex items-center gap-2 mb-4">
          <Target className="w-6 h-6 text-red-400" />
          Sistema Integrado: Realismo + Psicologia + Monetização
        </h2>
        <p className="text-gray-400">
          Timeline balanceado: <span className="text-red-400 font-semibold">12 mortes em 12 semanas</span> 
          + Sistema completo de engagement e monetização
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'deaths', label: 'Timeline de Mortes', icon: <Skull className="w-4 h-4" /> },
          { id: 'hooks', label: 'Sistema de Hooks', icon: <Zap className="w-4 h-4" /> },
          { id: 'monetization', label: 'Monetização', icon: <DollarSign className="w-4 h-4" /> },
          { id: 'retention', label: 'Retenção', icon: <Heart className="w-4 h-4" /> }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setSelectedTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
              selectedTab === tab.id
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/50'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Timeline de Mortes */}
      {selectedTab === 'deaths' && (
        <div className="space-y-6">
          {/* Seletor de Semana */}
          <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
            <h3 className="text-xl font-semibold mb-4">Selecionar Semana</h3>
            <div className="grid grid-cols-4 lg:grid-cols-12 gap-2">
              {Array.from({ length: 12 }, (_, i) => i + 1).map(week => {
                const death = deathTimeline.find(d => d.week === week);
                return (
                  <button
                    key={week}
                    onClick={() => setSelectedWeek(week)}
                    className={`p-3 rounded-lg border transition-all ${
                      selectedWeek === week
                        ? 'border-red-500 bg-red-500/20'
                        : death
                          ? 'border-gray-500 bg-gray-700/50 hover:border-red-400'
                          : 'border-gray-600 bg-gray-800/50'
                    }`}
                  >
                    <div className="text-sm font-bold">{week}</div>
                    {death && (
                      <div className="flex items-center justify-center mt-1">
                        <Skull className="w-3 h-3 text-red-400" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detalhes da Morte Selecionada */}
          {selectedDeath && (
            <motion.div
              key={selectedWeek}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-800/30 rounded-lg p-6 border border-red-500/30"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-red-400 mb-2">
                    Semana {selectedDeath.week}: {selectedDeath.victim}
                  </h3>
                  <p className="text-gray-300">{selectedDeath.method}</p>
                  <p className="text-gray-400">Local: {selectedDeath.location}</p>
                </div>
                <div className="text-right">
                  <div className={`px-3 py-1 rounded-full text-sm font-semibold ${getStressColor(selectedDeath.killer_stress_level)}`}>
                    Stress: {selectedDeath.killer_stress_level}%
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-semibold mt-2 ${getEvidenceColor(selectedDeath.evidence_quality)}`}>
                    Evidência: {selectedDeath.evidence_quality}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-gray-700/50 rounded p-4">
                  <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    Resposta da Investigação
                  </h4>
                  <p className="text-gray-300 text-sm">{selectedDeath.investigation_response}</p>
                </div>

                <div className="bg-gray-700/50 rounded p-4">
                  <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    Hook do Jogador
                  </h4>
                  <p className="text-gray-300 text-sm">{selectedDeath.player_hook}</p>
                </div>
              </div>

              {selectedDeath.monetization_opportunity && (
                <div className="mt-4 bg-green-500/10 border border-green-500/30 rounded p-4">
                  <h4 className="font-semibold text-green-400 mb-2 flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    Oportunidade de Monetização
                  </h4>
                  <p className="text-green-300 text-sm">{selectedDeath.monetization_opportunity}</p>
                </div>
              )}
            </motion.div>
          )}

          {/* Resumo Estatístico */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <div className="bg-gray-700/50 rounded-lg p-4 text-center">
              <Skull className="w-8 h-8 text-red-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">12</div>
              <div className="text-sm text-gray-400">Total de Mortes</div>
            </div>
            
            <div className="bg-gray-700/50 rounded-lg p-4 text-center">
              <TrendingUp className="w-8 h-8 text-orange-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">100%</div>
              <div className="text-sm text-gray-400">Stress Final do Killer</div>
            </div>
            
            <div className="bg-gray-700/50 rounded-lg p-4 text-center">
              <Eye className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">6</div>
              <div className="text-sm text-gray-400">Evidências Excelentes</div>
            </div>
            
            <div className="bg-gray-700/50 rounded-lg p-4 text-center">
              <DollarSign className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">7</div>
              <div className="text-sm text-gray-400">Pontos de Monetização</div>
            </div>
          </div>
        </div>
      )}

      {/* Sistema de Hooks */}
      {selectedTab === 'hooks' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Hooks Diários */}
            <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Engagement Diário
              </h3>
              
              {Object.entries(engagementHooks.daily_hooks).map(([day, hook]) => (
                <motion.div
                  key={day}
                  className="mb-4 p-4 bg-gray-700/50 rounded"
                  whileHover={{ scale: 1.02 }}
                >
                  <h4 className="font-semibold text-white capitalize mb-2">{day}</h4>
                  <p className="text-sm text-gray-300 mb-2">{hook.trigger}</p>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded">
                      {hook.action_required}
                    </span>
                    {(hook as any).monetization && (
                      <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded">
                        💰 Monetização
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Progressão Semanal */}
            <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Hooks Semanais
              </h3>
              
              {Object.entries(engagementHooks.weekly_progression).slice(0, 4).map(([week, progression]) => (
                <motion.div
                  key={week}
                  className="mb-4 p-4 bg-gray-700/50 rounded"
                  whileHover={{ scale: 1.02 }}
                >
                  <h4 className="font-semibold text-white mb-2">{week.replace('_', ' ').toUpperCase()}</h4>
                  <div className="space-y-2 text-sm">
                    <div className="text-green-300">🎣 Hook: {progression.hook}</div>
                    <div className="text-orange-300">📈 Escalação: {progression.escalation}</div>
                    <div className="text-red-300">😱 Cliffhanger: {progression.cliffhanger}</div>
                    <div className="text-purple-300">🚪 Gate: {progression.resolution_gate}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Monetização */}
      {selectedTab === 'monetization' && (
        <div className="space-y-6">
          {/* Tiers Premium */}
          <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <DollarSign className="w-5 h-5" />
              Tiers de Assinatura
            </h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {monetizationStrategy.premium_tiers.map((tier, index) => (
                <motion.div
                  key={tier.name}
                  className="bg-gray-700/50 rounded-lg p-6 border border-gray-600"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <h4 className="text-lg font-bold text-white mb-2">{tier.name}</h4>
                  <div className="text-2xl font-bold text-green-400 mb-4">{tier.price}</div>
                  
                  <div className="space-y-2">
                    {tier.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-2" />
                        <span className="text-gray-300">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Microtransações */}
          <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
            <h3 className="text-xl font-semibold mb-6">Microtransações Pontuais</h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {monetizationStrategy.one_time_purchases.map((purchase, index) => (
                <motion.div
                  key={purchase.item}
                  className="bg-gray-700/50 rounded p-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-white">{purchase.item}</h4>
                    <span className="text-green-400 font-bold">{purchase.price}</span>
                  </div>
                  <p className="text-sm text-gray-400 mb-2">{purchase.trigger}</p>
                  <p className="text-sm text-gray-300">{purchase.benefit}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Potencial de Receita */}
          <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-green-400 mb-4">Potencial de Receita</h3>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              {Object.entries(totalRevenuePotential).map(([type, value]) => (
                <div key={type} className="text-center">
                  <div className="text-2xl font-bold text-white">{value}</div>
                  <div className="text-sm text-green-300 capitalize">
                    {type.replace('_', ' ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Sistema de Retenção */}
      {selectedTab === 'retention' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Mecânicas de Retenção */}
            <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5 text-red-400" />
                Mecânicas de Retenção
              </h3>
              
              {Object.entries(retentionMechanics).map(([category, mechanics]) => (
                <div key={category} className="mb-6">
                  <h4 className="font-semibold text-white mb-3 capitalize">
                    {category.replace('_', ' ')}
                  </h4>
                  <div className="space-y-2">
                    {Object.entries(mechanics).map(([key, value]) => (
                      <div key={key} className="flex items-start gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2" />
                        <div>
                          <span className="text-purple-300 font-medium">
                            {key.replace('_', ' ')}:
                          </span>
                          <span className="text-gray-300 ml-2">{value}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Pontos Críticos de Abandono */}
            <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-400" />
                Prevenção de Churn
              </h3>
              
              <div className="space-y-4">
                <div className="bg-orange-500/10 border border-orange-500/30 rounded p-4">
                  <h4 className="font-semibold text-orange-400 mb-2">Semana 2 - Barreira de Commitment</h4>
                  <p className="text-sm text-gray-300 mb-2">
                    <strong>Problema:</strong> Realidade do compromisso de 3 meses
                  </p>
                  <p className="text-sm text-gray-300">
                    <strong>Solução:</strong> Primeira morte pessoal aumenta investimento emocional
                  </p>
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded p-4">
                  <h4 className="font-semibold text-yellow-400 mb-2">Semana 6 - Fadiga de Repetição</h4>
                  <p className="text-sm text-gray-300 mb-2">
                    <strong>Problema:</strong> Fórmula se torna previsível
                  </p>
                  <p className="text-sm text-gray-300">
                    <strong>Solução:</strong> Killer quebra padrão e ameaça Sarah diretamente
                  </p>
                </div>

                <div className="bg-red-500/10 border border-red-500/30 rounded p-4">
                  <h4 className="font-semibold text-red-400 mb-2">Semana 10 - Impaciência com Resolução</h4>
                  <p className="text-sm text-gray-300 mb-2">
                    <strong>Problema:</strong> Jogadores querem resolução imediata
                  </p>
                  <p className="text-sm text-gray-300">
                    <strong>Solução:</strong> Sarah confronta killer, precisa de ajuda imediata
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Aprovações das Consultorias */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5" />
            ✅ Dra. Patricia - Realismo Investigativo
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full" />
              <span className="text-gray-300">12 mortes em 12 semanas - REALÍSTICO</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full" />
              <span className="text-gray-300">Sarah como jornalista - JUSTIFICADO</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full" />
              <span className="text-gray-300">Evidências visuais via WhatsApp - VIÁVEL</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full" />
              <span className="text-gray-300">Deterioração progressiva do killer - DOCUMENTADO</span>
            </div>
          </div>
        </div>

        <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-purple-400 mb-4 flex items-center gap-2">
            <Users className="w-5 h-5" />
            ✅ Dr. Marcos - Psicologia Comportamental
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full" />
              <span className="text-gray-300">Timeline de 12 semanas - PSICOLOGICAMENTE SÓLIDO</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full" />
              <span className="text-gray-300">Trauma comunitário progressivo - AUTÊNTICO</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full" />
              <span className="text-gray-300">Estado da Sarah - COMPLEXO E REALÍSTICO</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full" />
              <span className="text-gray-300">Representação responsável - ADEQUADA</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}