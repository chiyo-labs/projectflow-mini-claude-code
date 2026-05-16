import { Card } from '@/components/ui/Card';
import { TreeNode } from './TreeNode';
import type { FeatureItem, Phase, ProjectInfo } from '@/types';

interface TreeViewProps {
  projectInfo: ProjectInfo;
  features: FeatureItem[];
}

const PHASES: Phase[] = ['MVP', 'v1.0', 'v2.0'];

export function TreeView({ projectInfo, features }: TreeViewProps) {
  const { name, targetUser, problem } = projectInfo;
  const hasContent = name || targetUser || problem || features.length > 0;

  if (!hasContent) {
    return (
      <Card title="ツリー表示">
        <p className="text-sm text-gray-400">左のフォームに入力すると、ここに構造が表示されます。</p>
      </Card>
    );
  }

  const featuresByPhase = PHASES.reduce<Record<Phase, FeatureItem[]>>(
    (acc, phase) => ({ ...acc, [phase]: features.filter((f) => f.phase === phase) }),
    { MVP: [], 'v1.0': [], 'v2.0': [] }
  );

  const phaseNodes = PHASES.filter((p) => featuresByPhase[p].length > 0);
  const infoNodes = [
    targetUser ? { label: '対象ユーザー', value: targetUser } : null,
    problem ? { label: '解決したい課題', value: problem } : null,
  ].filter(Boolean) as { label: string; value: string }[];

  const totalNodes = infoNodes.length + phaseNodes.length;

  return (
    <Card title="ツリー表示">
      <div className="overflow-x-auto">
        <div className="min-w-0 whitespace-nowrap">
          {/* ルートノード */}
          <div className="font-mono text-sm font-semibold text-gray-900 leading-7">
            {name || '（プロジェクト名未入力）'}
          </div>

          {/* プロジェクト情報ノード */}
          {infoNodes.map((node, i) => {
            const isLast = i === infoNodes.length - 1 && phaseNodes.length === 0;
            return (
              <TreeNode
                key={node.label}
                label={`${node.label}:`}
                value={node.value}
                depth={1}
                isLast={isLast}
              />
            );
          })}

          {/* フェーズノード */}
          {phaseNodes.map((phase, pi) => {
            const isPhaseLast = pi === phaseNodes.length - 1;
            const items = featuresByPhase[phase];
            return (
              <TreeNode key={phase} label={phase} depth={1} isLast={isPhaseLast}>
                {items.map((f, fi) => {
                  const isItemLast = fi === items.length - 1;
                  return (
                    <TreeNode
                      key={f.id}
                      label={f.title}
                      depth={2}
                      isLast={isItemLast}
                    />
                  );
                })}
              </TreeNode>
            );
          })}

          {totalNodes === 0 && (
            <p className="text-xs text-gray-400 mt-2">対象ユーザー・課題・機能を入力してください</p>
          )}
        </div>
      </div>
    </Card>
  );
}
