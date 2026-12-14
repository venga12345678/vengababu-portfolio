
import { useId } from "react";

function BrandLogo() {
  const uniqueId = useId();

  const clipId =
    `ve-water-${uniqueId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const bubbles = [
    { x: 12, y: 48, r: 2.2 },
    { x: 18, y: 54, r: 3 },
    { x: 24, y: 49, r: 1.8 },
    { x: 30, y: 55, r: 2.5 },
    { x: 36, y: 48, r: 2 },
    { x: 42, y: 55, r: 3 },
    { x: 48, y: 49, r: 2 },
    { x: 54, y: 54, r: 2.5 },
  ];

  return (
    <span className="vb-logo" aria-label="Vengababu">

      <span className="vb-logo-name">

        {/* VE WITH GREEN CIRCLE AND WATER BUBBLES */}

        <span className="vb-logo-ve">

          <svg
            className="vb-ve-water-svg"
            viewBox="0 0 64 64"
            aria-hidden="true"
          >

            {/* GREEN BACKGROUND CIRCLE */}

            <circle
              cx="32"
              cy="32"
              r="30"
              fill="#00e9bd"
            />

            {/* VE TEXT MASK */}

            <defs>

              <clipPath id={clipId}>

                <text
                  x="32"
                  y="44"
                  fontSize="38"
                  fontWeight="600"
                  textAnchor="middle"
                  textLength="45"
                  lengthAdjust="spacingAndGlyphs"
                >
                  Ve
                </text>

              </clipPath>

            </defs>

            {/* BLACK VE TEXT */}

            <text
              x="32"
              y="44"
              fontSize="38"
              fontWeight="600"
              textAnchor="middle"
              textLength="45"
              lengthAdjust="spacingAndGlyphs"
              fill="#111111"
            >
              Ve
            </text>

            {/* WATER EFFECT ONLY INSIDE VE */}

            <g clipPath={`url(#${clipId})`}>

              {/* WHITE LIQUID WAVE */}

              <path
                className="vb-ve-liquid-wave"
                d="
                  M -64 34
                  Q -48 24 -32 34
                  T 0 34
                  T 32 34
                  T 64 34
                  T 96 34
                  T 128 34
                  T 160 34
                  V 80
                  H -64
                  Z
                "
                fill="#ffffff"
                opacity="0.22"
              />

              {/* FLOATING WHITE WATER BUBBLES */}

              {bubbles.map((bubble, index) => (

                <circle
                  key={index}
                  className="vb-ve-water-bubble"
                  cx={bubble.x}
                  cy={bubble.y}
                  r={bubble.r}
                  fill="#ffffff"
                  style={{
                    animationDelay: `${-index * 0.4}s`,
                    animationDuration: `${
                      2.5 + (index % 3) * 0.7
                    }s`,
                  }}
                />

              ))}

            </g>

          </svg>

        </span>

        {/* WHITE NGA TEXT */}

        <span className="vb-logo-nga">
          nga
        </span>

        {/* GREEN BABU TEXT */}

        <span className="vb-logo-babu">
          babu
        </span>

      </span>

      <span className="vb-logo-caption">
            Python Developer
      </span>

    </span>
  );
}

export default BrandLogo;
