import { Fan } from '@/components/iso/Fan';
import { useProjection } from '@/components/iso/ProjectionContext';
import { THEME_COLORS } from '@/constants/theme';
import { UNIT_DISK } from '@/engine/iso';

const FINS = Array.from({ length: 28 }, (_, i) => ((i + 1) * Math.PI) / 29);
const RING = 'M-43 0V12a43 25 0 0 0 86 0V0';
const STROKE = '#131825';

function RadialSink() {
  return (
    <g>
      <path d="M-37 11V24a37 21 0 0 0 74 0V11" fill="#8791AA" stroke={STROKE} strokeWidth={1.8} />
      {FINS.map((angle) => {
        const x = (37 * Math.cos(angle)).toFixed(2);
        const y = 21 * Math.sin(angle);
        return (
          <line
            key={angle}
            x1={x}
            x2={x}
            y1={(y + 8).toFixed(2)}
            y2={(y + 23).toFixed(2)}
            stroke={STROKE}
            strokeWidth={1.3}
          />
        );
      })}
    </g>
  );
}

export function CoolerModel({ isHighlighted }: { isHighlighted: boolean }) {
  const { project } = useProjection();
  const { x, y } = project(3.6, 2.7, 1.89);
  const outline = isHighlighted ? THEME_COLORS.orange : STROKE;
  return (
    <g transform={'translate(' + [x, y].join(' ') + ')'}>
      <RadialSink />
      <path d={RING} fill="#353F56" stroke={outline} strokeWidth="2" />
      <path d="M-39 13 Q-25 30 6 29" fill="none" stroke="#67748B" strokeWidth="2" />
      <g transform={'scale(' + [UNIT_DISK.x / 100, UNIT_DISK.y / 100].join(' ') + ')'}>
        <circle r="121" fill="#515E74" stroke={outline} strokeWidth="6" />
        <Fan x={0} y={0} radius={108} label="AMD" accent="#C8D3E4" spinning />
      </g>
    </g>
  );
}
