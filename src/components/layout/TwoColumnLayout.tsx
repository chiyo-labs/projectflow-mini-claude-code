interface TwoColumnLayoutProps {
  left: React.ReactNode;
  right: React.ReactNode;
}

export function TwoColumnLayout({ left, right }: TwoColumnLayoutProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="flex flex-col gap-6">{left}</div>
        <div className="flex flex-col gap-6">{right}</div>
      </div>
    </div>
  );
}
