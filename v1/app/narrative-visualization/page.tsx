'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import TimelineView from '@/components/narrative/timeline-view';
import CharacterNetwork from '@/components/narrative/character-network';
import ActsOverview from '@/components/narrative/acts-overview';
import MetricsDashboard from '@/components/narrative/metrics-dashboard';
import TensionGraph from '@/components/narrative/tension-graph';
import PsychologyAnalysis from '@/components/narrative/psychology-analysis';
import IntegratedSystem from '@/components/narrative/integrated-system';

export default function NarrativeVisualization() {
  const [selectedWeek, setSelectedWeek] = useState(1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white">
      <div className="container mx-auto p-8">
        <header className="mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent mb-4">
            THE GAME - Visualização Narrativa
          </h1>
          <p className="text-gray-400 text-lg">
            Arquitetura compacta da investigação serial killer - 12 semanas intensas com 36 personagens e análise psicológica detalhada
          </p>
        </header>

        <Tabs defaultValue="integrated" className="w-full">
          <TabsList className="grid grid-cols-7 w-full mb-8 bg-gray-800/50">
            <TabsTrigger value="integrated">Sistema Integrado</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
            <TabsTrigger value="acts">Atos</TabsTrigger>
            <TabsTrigger value="characters">Personagens</TabsTrigger>
            <TabsTrigger value="psychology">Psicologia</TabsTrigger>
            <TabsTrigger value="tension">Tensão</TabsTrigger>
            <TabsTrigger value="metrics">Métricas</TabsTrigger>
          </TabsList>

          <TabsContent value="integrated" className="space-y-6">
            <IntegratedSystem />
          </TabsContent>

          <TabsContent value="timeline" className="space-y-6">
            <TimelineView selectedWeek={selectedWeek} onWeekSelect={setSelectedWeek} />
          </TabsContent>

          <TabsContent value="acts" className="space-y-6">
            <ActsOverview />
          </TabsContent>

          <TabsContent value="characters" className="space-y-6">
            <CharacterNetwork />
          </TabsContent>

          <TabsContent value="psychology" className="space-y-6">
            <PsychologyAnalysis />
          </TabsContent>

          <TabsContent value="tension" className="space-y-6">
            <TensionGraph />
          </TabsContent>

          <TabsContent value="metrics" className="space-y-6">
            <MetricsDashboard />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}