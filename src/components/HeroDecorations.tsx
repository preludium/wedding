const corners = [
  'bottom-0 left-0',
  'bottom-0 right-0 -scale-x-100',
  'top-0 left-0 -scale-y-100',
  'top-0 right-0 -scale-x-100 -scale-y-100',
]

export default function HeroDecorations() {
  return corners.map((corner, index) => (
    <svg
      key={corner}
      aria-hidden="true"
      viewBox="0 0 240 240"
      className={`pointer-events-none absolute z-[1] aspect-square w-[clamp(138px,34vw,440px)] ${corner}`}
    >
      <g transform={index < 2 ? 'translate(-5 211)' : 'translate(-5 244)'}>
        <g className="plant-sway" style={{ animationDelay: `${-index}s` }}>
          <use
            href="#eucline"
            x={-34}
            y={-214}
            width={68}
            height={214}
            transform="rotate(24)"
            className="text-sage opacity-60"
          />
        </g>
        <g
          className="plant-sway"
          style={{ animationDuration: '11s', animationDelay: `${-4 - index}s` }}
        >
          <use
            href="#leafbranch"
            x={-28}
            y={-202}
            width={56}
            height={202}
            transform="rotate(51) scale(.93)"
            className="text-skyblue opacity-80"
          />
        </g>
        <g
          className="plant-sway"
          style={{ animationDuration: '13s', animationDelay: `${-8 - index}s` }}
        >
          <use
            href="#eucline"
            x={-34}
            y={-214}
            width={68}
            height={214}
            transform="rotate(76) scale(.73)"
            className="text-sage opacity-45"
          />
        </g>
        <g className="text-gold opacity-70" fill="none" strokeWidth="1">
          <g
            className="plant-sway"
            style={{ animationDuration: '10s', animationDelay: `${-2 - index}s` }}
          >
            <path d="M0 0Q41 -16 51 -82" stroke="currentColor" />
            <use href="#flower" x={37} y={-108} width={30} height={30} />
          </g>
          <g
            className="plant-sway"
            style={{ animationDuration: '12s', animationDelay: `${-7 - index}s` }}
          >
            <path d="M0 0Q54 -3 102 -29" stroke="currentColor" />
            <use href="#flower" x={99} y={-44} width={23} height={23} />
          </g>
        </g>
      </g>
    </svg>
  ))
}
