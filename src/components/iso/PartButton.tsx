import type { ComponentPropsWithoutRef, KeyboardEvent } from 'react';
interface PartButtonProps extends ComponentPropsWithoutRef<'g'> {
  label: string;
  onActivate: () => void;
  isDisabled?: boolean;
}
export function PartButton({
  label,
  onActivate,
  isDisabled = false,
  className = '',
  ...props
}: PartButtonProps) {
  function handleKeyDown(event: KeyboardEvent<SVGGElement>) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    onActivate();
  }
  if (isDisabled)
    return (
      <g aria-hidden="true" pointerEvents="none">
        {props.children}
      </g>
    );
  return (
    <g
      {...props}
      role="button"
      aria-label={label}
      tabIndex={0}
      className={'nb-focus pointer-events-auto ' + className}
      onMouseDown={(event) => {
        event.preventDefault();
      }}
      onClick={onActivate}
      onKeyDown={handleKeyDown}
    />
  );
}
