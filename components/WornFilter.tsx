// An SVG filter that wears the edges of type away, like old print on damp paper.
// Rendered once in the layout and referenced from CSS as filter: url(#worn).
export default function WornFilter() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <filter id="worn">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="13" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" result="rough" />
        <feComponentTransfer in="noise" result="specks">
          <feFuncA type="discrete" tableValues="0 0 0 0 0 0 1" />
        </feComponentTransfer>
        <feComposite in="rough" in2="specks" operator="out" />
      </filter>
    </svg>
  );
}
