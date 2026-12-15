/** Under a card rail: a hand-drawn line, a short text and a nudging arrow saying the cards scroll sideways. */
export function SwipeHint({ text }: { text: string }) {
  return (
    <p className="swipe-hint -mt-4 flex items-center justify-center gap-3 text-[15px] text-muted" aria-hidden="true">
      <span className="swipe-hint-line" />
      {text}
      <span className="swipe-hint-arrow">→</span>
    </p>
  );
}
