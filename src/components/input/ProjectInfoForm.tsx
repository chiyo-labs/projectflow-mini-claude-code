import { Card } from '@/components/ui/Card';
import { TextInput } from '@/components/ui/TextInput';
import { Textarea } from '@/components/ui/Textarea';
import type { ProjectInfo } from '@/types';

interface ProjectInfoFormProps {
  projectInfo: ProjectInfo;
  onChange: (field: keyof ProjectInfo, value: string) => void;
}

export function ProjectInfoForm({ projectInfo, onChange }: ProjectInfoFormProps) {
  return (
    <Card title="プロジェクト情報">
      <div className="flex flex-col gap-4">
        <TextInput
          label="プロジェクト名"
          placeholder="例: タスク管理アプリ"
          value={projectInfo.name}
          onChange={(e) => onChange('name', e.target.value)}
        />
        <TextInput
          label="対象ユーザー"
          placeholder="例: フリーランスのWebデザイナー"
          value={projectInfo.targetUser}
          onChange={(e) => onChange('targetUser', e.target.value)}
        />
        <Textarea
          label="解決したい課題"
          placeholder="例: 複数のクライアント案件を整理できず、締め切り管理が煩雑になっている"
          value={projectInfo.problem}
          onChange={(e) => onChange('problem', e.target.value)}
        />
      </div>
    </Card>
  );
}
