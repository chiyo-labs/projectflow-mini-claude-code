interface TreeNodeProps {
  label: string;
  value?: string;
  depth?: number;
  isLast?: boolean;
  children?: React.ReactNode;
}

export function TreeNode({ label, value, depth = 0, isLast = false, children }: TreeNodeProps) {
  const connector = isLast ? '└─' : '├─';
  const indent = depth > 0 ? '│  '.repeat(depth - 1) : '';

  return (
    <div className="font-mono text-sm">
      <div className="flex items-start gap-1 leading-6">
        <span className="whitespace-pre text-gray-400 select-none">
          {depth > 0 ? `${indent}${connector} ` : ''}
        </span>
        <span className="text-gray-800 font-medium">{label}</span>
        {value && <span className="text-gray-500 ml-1">{value}</span>}
      </div>
      {children && (
        <div>{children}</div>
      )}
    </div>
  );
}
