export function SectionHeader({ title }: { title: string }) {
  return (
    <header className="mb-6 sm:mb-8">
      <h2 className="text-[clamp(28px,4vw,38px)] leading-[1.15]">{title}</h2>
    </header>
  );
}
