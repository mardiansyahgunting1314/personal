export function SectionHeader({ title }: { title: string }) {
  return (
    <header className="mb-8">
      <h2 className="text-[18px] leading-7 text-muted">{title}</h2>
    </header>
  );
}
