import { BRAND } from '@/constants/hardware-names';
import { memo } from 'react';
import { Fan } from '@/components/iso/Fan';
import { useProjection } from '@/components/iso/ProjectionContext';
import { ISO_STROKE } from '@/constants/theme';

const FINS = Array.from({ length: 28 }, (_, i) => ((i + 1) * Math.PI) / 29);
// The visible height of the cylindrical heatsink shrinks towards a top view.
function cylinder(radius: number, height: number) {
  const r = String(radius);
  return (
    'M-' + r + ' 0V' + String(height) + 'a' + r + ' ' + r + ' 0 0 0 ' + String(2 * radius) + ' 0V0'
  );
}
const STROKE = '#131825';

const RadialSink = memo(function RadialSink({ depth }: { depth: number }) {
  return (
    <g>
      <path d={cylinder(37, depth)} fill="#8791AA" stroke={STROKE} strokeWidth={1.8} />
      {FINS.map((angle) => {
        const x = (37 * Math.cos(angle)).toFixed(2);
        const y = 37 * Math.sin(angle);
        return (
          <line
            key={angle}
            x1={x}
            x2={x}
            y1={(y + depth / 3).toFixed(2)}
            y2={(y + depth).toFixed(2)}
            stroke={STROKE}
            strokeWidth={1.3}
          />
        );
      })}
    </g>
  );
});

export function CoolerModel({ isHighlighted }: { isHighlighted: boolean }) {
  const { project, basis } = useProjection();
  const { x, y } = project(3.6, 2.7, 1.89);
  const depth = (basis.height * 0.9 * basis.x) / basis.y;
  const outline = isHighlighted ? ISO_STROKE.highlight : STROKE;
  return (
    <g transform={'translate(' + [x, y].join(' ') + ')'}>
      <g transform={'scale(1 ' + String(basis.y / basis.x) + ')'}>
        <RadialSink depth={depth} />
        <path d={cylinder(43, depth / 2)} fill="#353F56" stroke={outline} strokeWidth="2" />
      </g>
      <g transform={'scale(' + [basis.x / 100, basis.y / 100].join(' ') + ')'}>
        <circle r="121" fill="#515E74" stroke={outline} strokeWidth="6" />
        <Fan x={0} y={0} radius={108} label={BRAND.amb} accent="#C8D3E4" spinning />
      </g>
    </g>
  );
}
