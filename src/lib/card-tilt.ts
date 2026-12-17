export type TiltSign = 1 | -1;

function clampUnit(value: number): number {
  if (!Number.isFinite(value)) return 0.5;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

export function pickCardHoverTilt(
  directionRandom: number,
  magnitudeRandom: number,
  previousSign?: TiltSign
): { angleDeg: number; sign: TiltSign } {
  const dir = clampUnit(directionRandom);
  const mag = clampUnit(magnitudeRandom);

  const sign: TiltSign =
    previousSign !== undefined
      ? dir < 0.72
        ? (previousSign === 1 ? -1 : 1)
        : previousSign
      : dir < 0.5
        ? -1
        : 1;

  const degrees = Math.round((1.5 + mag * 1.0) * 10) / 10;
  return {
    angleDeg: sign * degrees,
    sign,
  };
}
