'use client';

import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { useEffect, useRef, type ReactNode } from 'react';
import { useProjection } from '@/components/iso/ProjectionContext';
import type { ExplodedConfig, ExplodedPartId } from '@/constants/assembly';
import { THEME_COLORS } from '@/constants/theme';

const EXPLODE_SPRING = { type: 'spring' as const, stiffness: 135, damping: 18, mass: 0.92 };
const HOVER_SPRING = { type: 'spring' as const, stiffness: 260, damping: 22 };
const HOVER_LIFT_PX = -11;

interface ExplodedPartProps {
  id: ExplodedPartId;
  config: ExplodedConfig;
  slotCenter: { x: number; y: number; z: number };
  enabled: boolean;
  hoveredId: ExplodedPartId | null;
  onHover: (id: ExplodedPartId | null) => void;
  children: ReactNode;
}

export function ExplodedPart({
  id,
  config,
  slotCenter,
  enabled,
  hoveredId,
  onHover,
  children,
}: ExplodedPartProps) {
  const { project } = useProjection();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const hasExplodedRef = useRef(false);

  const origin = project(0, 0, 0);
  const shifted = project(config.dx, config.dy, config.dz);
  const tx = shifted.x - origin.x;
  const ty = shifted.y - origin.y;
  const start = project(slotCenter.x, slotCenter.y, slotCenter.z);

  const endX = useTransform(mx, (value) => start.x + value);
  const endY = useTransform(my, (value) => start.y + value);
  const labelY = useTransform(endY, (value) => value - 28);

  const isHovered = hoveredId === id;
  const isDimmed = hoveredId !== null && !isHovered;
  const shadowOpacity = Math.max(0.06, 0.22 - (config.level - 1) * 0.05);

  useEffect(() => {
    if (!enabled) {
      hasExplodedRef.current = false;
      mx.set(0);
      my.set(0);
      return undefined;
    }

    if (prefersReducedMotion) {
      hasExplodedRef.current = true;
      mx.set(tx);
      my.set(ty + (isHovered ? HOVER_LIFT_PX : 0));
      return undefined;
    }

    const controlsX = animate(mx, tx, {
      ...EXPLODE_SPRING,
      delay: hasExplodedRef.current ? 0 : config.delay,
    });

    if (isHovered) {
      const controlsY = animate(my, ty + HOVER_LIFT_PX, HOVER_SPRING);
      return () => {
        controlsX.stop();
        controlsY.stop();
      };
    }

    let floatControls: ReturnType<typeof animate> | null = null;
    const startFloat = (): void => {
      floatControls = animate(my, [ty, ty - config.floatAmp, ty], {
        duration: config.floatDuration,
        repeat: Infinity,
        ease: 'easeInOut',
      });
    };

    const controlsY = animate(my, ty, {
      ...(hasExplodedRef.current ? HOVER_SPRING : EXPLODE_SPRING),
      delay: hasExplodedRef.current ? 0 : config.delay,
      onComplete: () => {
        hasExplodedRef.current = true;
        startFloat();
      },
    });

    return () => {
      controlsX.stop();
      controlsY.stop();
      floatControls?.stop();
    };
  }, [
    enabled,
    prefersReducedMotion,
    isHovered,
    tx,
    ty,
    config.delay,
    config.floatAmp,
    config.floatDuration,
    mx,
    my,
  ]);

  if (!enabled) return <>{children}</>;

  return (
    <g>
      <g pointerEvents="none">
        <ellipse
          cx={start.x}
          cy={start.y}
          rx={config.shadowRx}
          ry={config.shadowRy}
          fill={THEME_COLORS.ink}
          opacity={isDimmed ? shadowOpacity * 0.45 : shadowOpacity}
        />
        <motion.line
          x1={start.x}
          y1={start.y}
          x2={endX}
          y2={endY}
          stroke={THEME_COLORS.lilac}
          strokeWidth={isHovered ? 2.4 : 1.5}
          strokeDasharray="4 4"
          opacity={isHovered ? 1 : isDimmed ? 0.2 : 0.78}
        />
        <circle
          cx={start.x}
          cy={start.y}
          r={isHovered ? 3.5 : 2.6}
          fill={THEME_COLORS.lilac}
          stroke={THEME_COLORS.ink}
          strokeWidth={1.2}
          opacity={isHovered ? 1 : isDimmed ? 0.25 : 0.9}
        />
        <motion.circle
          cx={endX}
          cy={endY}
          r={isHovered ? 3.5 : 2.6}
          fill={THEME_COLORS.lilac}
          stroke={THEME_COLORS.ink}
          strokeWidth={1.2}
          opacity={isHovered ? 1 : isDimmed ? 0.25 : 0.9}
        />
      </g>

      <motion.g
        style={{ x: mx, y: my }}
        animate={{ opacity: isDimmed ? 0.34 : 1 }}
        transition={{ duration: 0.18 }}
        onMouseEnter={() => {
          onHover(id);
        }}
        onMouseLeave={() => {
          onHover(null);
        }}
        className="cursor-pointer"
      >
        {children}
      </motion.g>

      {isHovered && (
        <motion.g style={{ x: endX, y: labelY }} pointerEvents="none">
          <rect
            x={-48}
            y={-22}
            width={96}
            height={22}
            rx={11}
            fill={THEME_COLORS.ink}
            stroke={THEME_COLORS.lilac}
            strokeWidth={1.6}
          />
          <text
            x={0}
            y={-7.5}
            textAnchor="middle"
            fill={THEME_COLORS.white}
            fontSize={10.5}
            fontWeight={700}
            fontFamily="var(--font-mono), monospace"
          >
            {config.shortLabel}
          </text>
        </motion.g>
      )}
    </g>
  );
}
