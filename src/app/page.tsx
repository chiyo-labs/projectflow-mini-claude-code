'use client';

import { useProjectStore } from '@/hooks/useProjectStore';
import { Header } from '@/components/layout/Header';
import { TwoColumnLayout } from '@/components/layout/TwoColumnLayout';
import { ProjectInfoForm } from '@/components/input/ProjectInfoForm';
import { FeatureInputForm } from '@/components/input/FeatureInputForm';
import { PhaseSection } from '@/components/display/PhaseSection';
import { TreeView } from '@/components/display/TreeView';
import type { Phase } from '@/types';

const PHASES: Phase[] = ['MVP', 'v1.0', 'v2.0'];

export default function Home() {
  const { state, setProjectInfo, addFeature, resetAll } = useProjectStore();
  const { projectInfo, features } = state;

  return (
    <div className="min-h-screen flex flex-col">
      <Header projectName={projectInfo.name} onReset={resetAll} />
      <main className="flex-1">
        <TwoColumnLayout
          left={
            <>
              <ProjectInfoForm projectInfo={projectInfo} onChange={setProjectInfo} />
              <FeatureInputForm onAdd={addFeature} />
            </>
          }
          right={
            <>
              {PHASES.map((phase) => (
                <PhaseSection
                  key={phase}
                  phase={phase}
                  features={features.filter((f) => f.phase === phase)}
                />
              ))}
              <TreeView projectInfo={projectInfo} features={features} />
            </>
          }
        />
      </main>
    </div>
  );
}
