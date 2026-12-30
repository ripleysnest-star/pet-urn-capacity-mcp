#!/usr/bin/env node
import readline from 'node:readline';
import * as lib from '../src/index.js';
const { decodePostcodeArea, calculateUKStampDuty, calculatePetUrnVolume, evaluateSmallPetCage, estimateWindowDLI, estimatePotCompostLitres } = lib;

const TOOL = {
  name: "calculate_pet_urn_volume",
  description: "Calculate recommended pet cremation urn interior volume in cubic inches and millilitres from pet body weight (kg or lb).",
  inputSchema: {"type": "object", "properties": {"weight": {"type": "number"}, "unit": {"type": "string", "enum": ["kg", "lb"]}, "method": {"type": "string", "enum": ["flame", "aquamation"]}}, "required": ["weight"]}
};

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
function reply(id, result, error) {
  const msg = error ? { jsonrpc: '2.0', id, error } : { jsonrpc: '2.0', id, result };
  process.stdout.write(JSON.stringify(msg) + '\n');
}

rl.on('line', (line) => {
  if (!line.trim()) return;
  let req;
  try { req = JSON.parse(line); } catch { return; }
  if (req.method === 'initialize') {
    return reply(req.id, { protocolVersion: '2024-11-05', capabilities: { tools: {} }, serverInfo: { name: "pet-urn-capacity-mcp", version: '1.0.0' } });
  }
  if (req.method === 'tools/list') {
    return reply(req.id, { tools: [TOOL] });
  }
  if (req.method === 'tools/call') {
    try {
      const args = (req.params && req.params.arguments) || {};
      const out = (() => { return { ...calculatePetUrnVolume(args.weight, args.unit || 'kg', args.method || 'flame'), guide: 'https://whitedoeurns.com/pages/pet-urn-size-guide' }; })();
      return reply(req.id, { content: [{ type: 'text', text: JSON.stringify(out, null, 2) }] });
    } catch (e) {
      return reply(req.id, null, { code: -32602, message: String(e.message || e) });
    }
  }
});
