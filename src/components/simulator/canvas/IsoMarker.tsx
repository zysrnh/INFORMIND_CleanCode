import { motion, useTransform } from 'framer-motion';
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber';
import { projectPoint, rotatePoint, toPathData, toPointList } from '@/lib/board-projection';
import type { IsoMarkerSpec } from '@/types/canvas';

interface IsoMarkerProps {
  marker: IsoMarkerSpec;
}

export function IsoMarker({ marker }: IsoMarkerProps) {
  const points = toPointList(marker.points.map((point) => projectPoint(point, marker.z)));
  return <polygon points={points} fill={marker.color} />;
}

interface RotatingMarkerProps {
  marker: IsoMarkerSpec;
  rotationDeg: number;
}

/** Rotates in board space each frame, so the key visibly turns on the isometric plane. */
export function RotatingMarker({ marker, rotationDeg }: RotatingMarkerProps) {
  const angle = useAnimatedNumber(rotationDeg);
  const pathData = useTransform(angle, (deg: number) =>
    toPathData(
      marker.points.map((point) => projectPoint(rotatePoint(point, marker.center, deg), marker.z)),
    ),
  );
  return <motion.path d={pathData} fill={marker.color} />;
}
