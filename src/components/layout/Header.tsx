import { Button } from '@/components/ui/Button';

interface HeaderProps {
  projectName: string;
  onReset: () => void;
}

export function Header({ projectName, onReset }: HeaderProps) {
  const handleReset = () => {
    if (confirm('すべての入力内容をリセットしますか？')) {
      onReset();
    }
  };

  return (
    <header className="border-b border-gray-200 bg-white px-6 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-gray-900">ProjectFlow Mini</h1>
          {projectName && (
            <p className="text-sm text-gray-500 mt-0.5">{projectName}</p>
          )}
        </div>
        <Button variant="danger" onClick={handleReset}>
          リセット
        </Button>
      </div>
    </header>
  );
}
