export function calculatePetUrnVolume(weight, unit = 'kg', method = 'flame') {
  const w = Math.max(0.1, Number(weight) || 0);
  const lbs = unit === 'lb' ? w : w * 2.2046226218;
  const baselineCuIn = Math.ceil(lbs);
  let recommendedCuIn = Math.ceil(lbs * 1.10 + 3);
  if (method === 'aquamation') recommendedCuIn = Math.ceil(recommendedCuIn * 1.18);
  const recommendedMl = Math.round(recommendedCuIn * 16.387064);
  const tier = recommendedCuIn <= 35 ? 'Small' : recommendedCuIn <= 75 ? 'Medium' : 'Large';
  return { weightLb: +lbs.toFixed(2), baselineCuIn, recommendedCuIn, recommendedMl, recommendedLitres: +(recommendedMl / 1000).toFixed(2), tier, method };
}
