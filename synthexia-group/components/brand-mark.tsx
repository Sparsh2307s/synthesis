export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <a className={`brand ${compact ? 'brand-compact' : ''}`} href="#top" aria-label="Synthexia Group home">
      <span className="brand-symbol" aria-hidden="true"><span>S</span></span>
      <span className="brand-copy"><strong>SYNTHEXIA</strong><small>GROUP</small></span>
    </a>
  );
}
