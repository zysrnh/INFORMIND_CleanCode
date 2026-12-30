interface BrandCubePathsProps {
  animated?: boolean;
}

export function BrandCubePaths({ animated = false }: BrandCubePathsProps) {
  return (
    <>
      <g className={animated ? 'brand-face brand-face-g' : undefined}>
        <path
          d="M 56.19 15 Q 60 12.8 63.81 15 L 94.29 32.6 Q 98.11 34.8 94.92 36.64 L 91.54 38.59 Q 89.72 39.64 87.9 38.59 L 64.1 24.85 Q 62.29 23.8 60.47 24.85 L 42.77 35.07 Q 40.95 36.12 42.77 37.17 L 55.9 44.75 Q 57.71 45.8 59.53 44.75 L 62.37 43.11 Q 64.19 42.06 62.37 41.01 L 56.86 37.83 Q 55.05 36.78 56.86 35.73 L 60.09 33.87 Q 61.91 32.82 63.72 33.87 L 79.9 43.21 Q 81.72 44.26 79.9 45.31 L 63.81 54.6 Q 60 56.8 56.19 54.6 L 25.71 37 Q 21.89 34.8 25.71 32.6 Z"
          fill="var(--text)"
        />
      </g>
      <g className={animated ? 'brand-face brand-face-e' : undefined}>
        <path
          d="M 19.12 44 Q 19.12 39.6 22.93 41.8 L 53.42 59.4 Q 57.23 61.6 57.23 65.28 L 57.23 69.28 Q 57.23 71.28 55.5 70.28 L 32.29 56.88 Q 30.56 55.88 30.56 57.88 L 30.56 61.36 Q 30.56 63.36 32.29 64.36 L 50.92 75.12 Q 52.66 76.12 52.66 78.12 L 52.66 83.8 Q 52.66 85.8 50.92 84.8 L 32.29 74.04 Q 30.56 73.04 30.56 75.04 L 30.56 78.52 Q 30.56 80.52 32.29 81.52 L 55.5 94.92 Q 57.23 95.92 57.23 97.92 L 57.23 101.92 Q 57.23 105.6 53.42 103.4 L 22.93 85.8 Q 19.12 83.6 19.12 79.2 Z"
          fill="var(--text)"
        />
      </g>
      <g className={animated ? 'brand-face brand-face-r' : undefined}>
        <path
          d="M 62.77 66 Q 62.77 61.6 66.58 59.4 L 97.07 41.8 Q 100.88 39.6 100.88 44 L 100.88 56.32 Q 100.88 58.52 99.33 60.08 L 93.28 66.2 Q 91.73 67.76 93.91 67.45 L 98.7 66.75 Q 100.88 66.44 100.88 68.64 L 100.88 79.2 Q 100.88 83.6 97.07 85.8 L 89.06 90.42 Q 87.16 91.52 87.16 89.32 L 87.16 78.76 Q 87.16 76.56 85.25 77.66 L 76.87 82.5 Q 74.96 83.6 74.96 85.8 L 74.96 96.36 Q 74.96 98.56 73.06 99.66 L 66.58 103.4 Q 62.77 105.6 62.77 101.2 Z M 74.96 67 Q 74.96 63.8 77.74 62.2 L 85.15 57.92 Q 87.92 56.32 87.92 59.52 L 87.92 62.8 Q 87.92 66 85.15 67.6 L 77.74 71.88 Q 74.96 73.48 74.96 70.28 Z"
          fill="var(--accent)"
          fillRule="evenodd"
        />
      </g>
    </>
  );
}

interface BrandLogoProps {
  iconClassName?: string;
  textClassName?: string;
}

export function BrandLogo({
  iconClassName = 'size-8 lg:size-9',
  textClassName = 'text-lg lg:text-xl',
}: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2 lg:gap-2.5">
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        shapeRendering="geometricPrecision"
        className={`shrink-0 ${iconClassName}`}
      >
        <BrandCubePaths />
      </svg>
      <span
        style={{ fontFamily: 'var(--font-oxanium), var(--font-sans), sans-serif' }}
        className={`font-extrabold tracking-tight leading-none ${textClassName}`}
      >
        <span className="text-text">Edu</span>
        <span className="text-accent">Rig</span>
      </span>
    </span>
  );
}
