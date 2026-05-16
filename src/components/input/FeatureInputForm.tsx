'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { TextInput } from '@/components/ui/TextInput';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { PhaseBadge } from '@/components/ui/PhaseBadge';
import type { FeatureItem, Phase } from '@/types';

interface FeatureInputFormProps {
  onAdd: (item: Omit<FeatureItem, 'id' | 'createdAt'>) => void;
}

const PHASES: Phase[] = ['MVP', 'v1.0', 'v2.0'];

export function FeatureInputForm({ onAdd }: FeatureInputFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [phase, setPhase] = useState<Phase>('MVP');

  const handleAdd = () => {
    if (!title.trim()) return;
    onAdd({ title: title.trim(), description: description.trim(), phase });
    setTitle('');
    setDescription('');
    setPhase('MVP');
  };

  return (
    <Card title="要望・機能を追加">
      <div className="flex flex-col gap-4">
        <TextInput
          label="機能タイトル"
          placeholder="例: ユーザー登録機能"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        />
        <Textarea
          label="詳細・補足（任意）"
          placeholder="例: メールアドレスとパスワードで登録できる"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-gray-700">フェーズ</span>
          <div className="flex gap-2">
            {PHASES.map((p) => (
              <button
                key={p}
                onClick={() => setPhase(p)}
                className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                  phase === p
                    ? 'border-gray-400 bg-gray-100'
                    : 'border-gray-200 bg-white text-gray-500 hover:bg-gray-50'
                }`}
              >
                <PhaseBadge phase={p} />
              </button>
            ))}
          </div>
        </div>
        <Button onClick={handleAdd} disabled={!title.trim()} className="w-full mt-1">
          追加する
        </Button>
      </div>
    </Card>
  );
}
