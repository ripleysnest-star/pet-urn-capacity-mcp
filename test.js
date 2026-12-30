import assert from 'node:assert/strict';
import { calculatePetUrnVolume } from './src/index.js';
const r = calculatePetUrnVolume(30, 'lb', 'flame');
assert.equal(r.recommendedCuIn, 36);
assert.equal(r.tier, 'Medium');
console.log('PASS pet-urn-capacity-mcp');