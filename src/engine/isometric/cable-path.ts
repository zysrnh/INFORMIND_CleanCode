import type { Point2D } from '@/types/iso';
import type { CableRoute, RoutePoint } from '@/types/cabling';

type Project = (...point: RoutePoint) => Point2D;
function formatPoint({ x, y }: Point2D) {
  return x.toFixed(2) + ' ' + y.toFixed(2);
}

// Round each bend halfway to its neighbours. The terminals stay exactly on the sockets.
export function buildCablePath(route: CableRoute, project: Project) {
  const start = project(...route.start);
  const commands = ['M' + formatPoint(start)];
  if (route.behindTray) {
    const { entry, exit, guide } = route.behindTray;
    commands.push('Q' + formatPoint(project(...guide)) + ' ' + formatPoint(project(...entry)));
    commands.push('M' + formatPoint(project(...exit)));
  }
  const end = project(...route.end);
  const points = route.bends.map((point) => project(...point));
  const curves = points.map((point, index) => {
    const next = points[index + 1] ?? end;
    const midpoint = { x: (point.x + next.x) / 2, y: (point.y + next.y) / 2 };
    return 'Q' + formatPoint(point) + ' ' + formatPoint(midpoint);
  });
  return [...commands, ...curves, 'L' + formatPoint(end)].join(' ');
}
