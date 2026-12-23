import Image from "next/image";

const artwork = "/traumfaenger.webp";

export function Dreamcatcher() {
  return (
    <div className="dreamcatcher">
      <Image src={artwork} width={720} height={960} unoptimized loading="eager"
        alt="Junos leuchtender Traumfänger mit einem schlafenden Einhorn, roten Sternen und drei Federn" />
      <svg viewBox="0 0 720 960" className="backlight" aria-hidden="true">
        <defs>
          <clipPath id="light-panel">
            <ellipse cx="355" cy="310" rx="230" ry="226" />
          </clipPath>
          <filter id="light-mask" colorInterpolationFilters="sRGB">
            {/* Die warmen Zwischenräume und das helle Einhorn lassen Licht
                durch. Das dunkle Geflecht und der rote Ring bleiben davor. */}
            <feColorMatrix in="SourceGraphic" result="warm" values="
              0 0 0 0 1
              0 0 0 0 0.91
              0 0 0 0 0.66
              9 0 -9 0 -0.24" />
            <feColorMatrix in="SourceGraphic" result="diffuser" values="
              0 0 0 0 1
              0 0 0 0 1
              0 0 0 0 1
              -6 15 -0.75 0 0" />
            <feComposite in="warm" in2="diffuser" operator="in" />
          </filter>
          <filter id="light-bloom" x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="13" />
          </filter>
          <g id="lit-areas" clipPath="url(#light-panel)">
            <image href={artwork} width="720" height="960" filter="url(#light-mask)" />
          </g>
        </defs>
        <use href="#lit-areas" />
        <use href="#lit-areas" filter="url(#light-bloom)" opacity=".55" />
      </svg>
    </div>
  );
}
