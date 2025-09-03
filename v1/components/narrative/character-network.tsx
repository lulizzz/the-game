'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { characterCircles } from '@/lib/narrative-data';
import { Users, Info, Shield, AlertTriangle, DollarSign, MessageSquare } from 'lucide-react';

export default function CharacterNetwork() {
  const [selectedCircle, setSelectedCircle] = useState<string>('internal');
  
  const circles = Object.entries(characterCircles);
  
  const infoTypes = [
    { 
      type: 'truth', 
      label: 'Informantes Verdadeiros', 
      percentage: '15-20%',
      color: 'bg-green-500',
      description: 'Possuem 1 das 3 informações críticas',
      icon: <Shield className="w-4 h-4" />
    },
    { 
      type: 'intentional_lie', 
      label: 'Desinformantes Intencionais', 
      percentage: '10-15%',
      color: 'bg-red-500',
      description: 'Protegem o assassino conscientemente',
      icon: <AlertTriangle className="w-4 h-4" />
    },
    { 
      type: 'accidental_lie', 
      label: 'Desinformantes Acidentais', 
      percentage: '20-25%',
      color: 'bg-orange-500',
      description: 'Acreditam sinceramente em informações incorretas',
      icon: <MessageSquare className="w-4 h-4" />
    },
    { 
      type: 'neutral', 
      label: 'Neutros Informativos', 
      percentage: '30-35%',
      color: 'bg-blue-500',
      description: 'Têm informações factuais mas não críticas',
      icon: <Info className="w-4 h-4" />
    },
    { 
      type: 'commercial', 
      label: 'Comerciais/Serviços', 
      percentage: '10-15%',
      color: 'bg-purple-500',
      description: 'Vendem equipamentos, análises, informações',
      icon: <DollarSign className="w-4 h-4" />
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700">
        <h2 className="text-2xl font-bold flex items-center gap-2 mb-4">
          <Users className="w-6 h-6" />
          Rede de Personagens - 40-60 Caracteres
        </h2>
        <p className="text-gray-400">
          Distribuição estratégica de personagens em círculos concêntricos, 
          introduzidos gradualmente ao longo de 28 semanas
        </p>
      </div>

      {/* Visualização Circular */}
      <div className="bg-gray-800/30 rounded-lg p-8 border border-gray-700">
        <div className="relative w-full max-w-4xl mx-auto aspect-square">
          {/* Centro - Jogador */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
            <motion.div
              className="w-16 h-16 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center shadow-2xl"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <span className="text-white font-bold text-sm">YOU</span>
            </motion.div>
          </div>

          {/* Círculos Concêntricos */}
          {circles.map(([key, circle], index) => {
            const radius = 80 + (index * 60);
            const isSelected = selectedCircle === key;
            
            return (
              <motion.div
                key={key}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                style={{
                  width: radius * 2,
                  height: radius * 2,
                }}
                whileHover={{ scale: 1.05 }}
              >
                {/* Círculo de fundo */}
                <div
                  className={`absolute inset-0 rounded-full border-2 cursor-pointer transition-all duration-300 ${
                    isSelected 
                      ? 'border-white bg-white/5' 
                      : 'border-gray-600 hover:border-gray-400'
                  }`}
                  onClick={() => setSelectedCircle(key)}
                />
                
                {/* Pontos representando personagens */}
                {Array.from({ length: circle.count }, (_, i) => {
                  const angle = (i / circle.count) * 2 * Math.PI;
                  const x = Math.cos(angle) * (radius - 8);
                  const y = Math.sin(angle) * (radius - 8);
                  
                  return (
                    <motion.div
                      key={i}
                      className="absolute w-3 h-3 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 shadow-lg"
                      style={{
                        left: `calc(50% + ${x}px - 6px)`,
                        top: `calc(50% + ${y}px - 6px)`,
                      }}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: i * 0.1 + index * 0.5 }}
                      whileHover={{ scale: 1.5 }}
                    />
                  );
                })}

                {/* Label do círculo */}
                <div
                  className="absolute text-center text-white font-semibold text-sm"
                  style={{
                    left: `calc(50% - 60px)`,
                    top: `calc(50% - ${radius + 30}px)`,
                    width: '120px'
                  }}
                >
                  {circle.name}
                  <div className="text-xs text-gray-400">
                    {circle.count} personagens
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Legenda lateral */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-4 gap-4">
          {circles.map(([key, circle]) => (
            <motion.div
              key={key}
              className={`p-4 rounded-lg border cursor-pointer transition-all duration-300 ${
                selectedCircle === key
                  ? 'border-white bg-white/5'
                  : 'border-gray-600 bg-gray-700/30 hover:border-gray-400'
              }`}
              onClick={() => setSelectedCircle(key)}
              whileHover={{ scale: 1.02 }}
            >
              <h4 className="font-semibold text-white mb-1">{circle.name}</h4>
              <p className="text-sm text-gray-400 mb-2">{circle.description}</p>
              <div className="text-xs text-gray-500">
                Semanas {circle.weeks[0]}-{circle.weeks[1]}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Detalhes do círculo selecionado */}
      <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold mb-4">
          {characterCircles[selectedCircle as keyof typeof characterCircles].name}
        </h3>
        
        {selectedCircle === 'internal' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {characterCircles.internal.characters.map((character, index) => (
              <motion.div
                key={index}
                className="bg-gray-700/50 rounded p-3 flex items-center gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-white text-sm">{character}</span>
              </motion.div>
            ))}
          </div>
        )}

        {selectedCircle !== 'internal' && (
          <div className="text-gray-400">
            <p className="mb-4">{characterCircles[selectedCircle as keyof typeof characterCircles].description}</p>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="bg-gray-700/50 rounded p-4 text-center">
                <div className="text-2xl font-bold text-white">
                  {characterCircles[selectedCircle as keyof typeof characterCircles].count}
                </div>
                <div className="text-sm text-gray-400">Personagens</div>
              </div>
              <div className="bg-gray-700/50 rounded p-4 text-center">
                <div className="text-2xl font-bold text-white">
                  {characterCircles[selectedCircle as keyof typeof characterCircles].weeks[0]}-{characterCircles[selectedCircle as keyof typeof characterCircles].weeks[1]}
                </div>
                <div className="text-sm text-gray-400">Semanas</div>
              </div>
              <div className="bg-gray-700/50 rounded p-4 text-center">
                <div className="text-2xl font-bold text-white">
                  {Math.round((characterCircles[selectedCircle as keyof typeof characterCircles].weeks[1] - characterCircles[selectedCircle as keyof typeof characterCircles].weeks[0] + 1) / characterCircles[selectedCircle as keyof typeof characterCircles].count * 10) / 10}
                </div>
                <div className="text-sm text-gray-400">Chars/Semana</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Tipologia de Informações */}
      <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold mb-6">Tipologia de Informações por Personagem</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {infoTypes.map((infoType, index) => (
            <motion.div
              key={infoType.type}
              className="bg-gray-700/50 rounded-lg p-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`p-2 rounded ${infoType.color}/20 text-white`}>
                  {infoType.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">{infoType.label}</h4>
                  <span className="text-xs text-gray-400">{infoType.percentage}</span>
                </div>
              </div>
              <p className="text-sm text-gray-400">{infoType.description}</p>
              
              {/* Barra de progresso visual */}
              <div className="mt-3 w-full bg-gray-600 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${infoType.color} transition-all duration-1000`}
                  style={{ width: infoType.percentage }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-500 mt-0.5" />
            <div>
              <h4 className="font-semibold text-amber-400 mb-2">Desafio de IA</h4>
              <p className="text-sm text-gray-300">
                Cada personagem precisa de um sistema robusto de memória e consistência 
                para manter personalidade, informações e relacionamentos ao longo de 28 semanas 
                de conversas dinâmicas via WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}