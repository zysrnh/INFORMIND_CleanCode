import type { HardwareVisual } from '@/types/canvas';
import { IsoBox } from './IsoBox';
import { IsoMarker } from './IsoMarker';

interface PartShapeProps {
  visual: HardwareVisual;
  showMarkers?: boolean;
}

export function PartShape({ visual, showMarkers = true }: PartShapeProps) {
  return (
    <>
      {visual.boxes.map((spec, index) => (
        <IsoBox key={index} spec={spec} />
      ))}
      {showMarkers &&
        visual.markers.map((marker, index) => <IsoMarker key={index} marker={marker} />)}
    </>
  );
}
