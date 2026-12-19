import type { ComponentProps, ReactNode } from 'react';
import { IsoBox } from './IsoBox';
import { useProjection } from './ProjectionContext';
import type { Point2D } from '@/types/iso';

type IsoPartProps = ComponentProps<typeof IsoBox> & {
  top?: ReactNode;
  wide?: ReactNode;
  end?: ReactNode;
};

// Face drawings use 100 local units per grid square. Project their two axes
// independently so silkscreen, fan blades and labels stay attached during orbit.
const UNITS = 100;

function matrix(origin: Point2D, across: Point2D, down: Point2D) {
  const basis = [
    (across.x - origin.x) / UNITS,
    (across.y - origin.y) / UNITS,
    (down.x - origin.x) / UNITS,
    (down.y - origin.y) / UNITS,
    origin.x,
    origin.y,
  ];
  return 'matrix(' + basis.join(' ') + ')';
}

export function IsoPart({ top, wide, end, ...box }: IsoPartProps) {
  const { project, frontX, frontY } = useProjection();
  const { x, y, z } = box.position;
  const { w, d, h } = box.size;
  const ceiling = z + h;
  const sx = frontX >= 0 ? 1 : -1;
  const sy = frontY >= 0 ? 1 : -1;
  const sideX = sx > 0 ? x + w : x;
  const sideY = sy > 0 ? y + d : y;
  const fromX = sy > 0 ? x : x + w;
  const fromY = sx > 0 ? y + d : y;
  const plane = ({ x: a, y: b }: Point2D, { x: dx, y: dy }: Point2D, isFlat = false) =>
    matrix(
      project(a, b, ceiling),
      project(a + dx, b + dy, ceiling),
      isFlat ? project(a, b + 1, ceiling) : project(a, b, ceiling - 1),
    );
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <IsoBox {...box} />
      {wide && <g transform={plane({ x: fromX, y: sideY }, { x: sy, y: 0 })}>{wide}</g>}
      {end && <g transform={plane({ x: sideX, y: fromY }, { x: 0, y: -sx })}>{end}</g>}
      {top && <g transform={plane({ x, y }, { x: 1, y: 0 }, true)}>{top}</g>}
    </g>
  );
}
