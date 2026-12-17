import type { ComponentProps, ReactNode } from 'react';
import { IsoBox } from './IsoBox';
import { useProjection } from './ProjectionContext';
import type { Point2D } from '@/types/iso';

type PartProps = ComponentProps<typeof IsoBox> & {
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

export function IsoPart({ top, wide, end, ...box }: PartProps) {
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
  const plane = (a: number, b: number, dx: number, dy: number, flat = false) =>
    matrix(
      project(a, b, ceiling),
      project(a + dx, b + dy, ceiling),
      flat ? project(a, b + 1, ceiling) : project(a, b, ceiling - 1),
    );
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <IsoBox {...box} />
      {wide && <g transform={plane(fromX, sideY, sy, 0)}>{wide}</g>}
      {end && <g transform={plane(sideX, fromY, 0, -sx)}>{end}</g>}
      {top && <g transform={plane(x, y, 1, 0, true)}>{top}</g>}
    </g>
  );
}
