#!/usr/bin/env node
import readline from 'node:readline';
import { auditTrueSolarTime } from './audit.mjs';

const SERVER_INFO = { name: 'true-solar-time-bazi-audit', version: '1.1.0' };

const TOOLS = [
  {
    name: 'audit_true_solar_time',
    description:
      'Compute astronomical True Solar Time, historical IANA DST offset (including China 1986-1991 DST), longitude correction, Spencer Equation of Time, and Shi-Chen branch shift for BaZi / Zi Wei Dou Shu charting.',
    inputSchema: {
      type: 'object',
      properties: {
        label: { type: 'string', description: 'Optional label for the birth case' },
        year: { type: 'integer', description: 'Birth year (e.g. 1990)' },
        month: { type: 'integer', description: 'Birth month 1-12' },
        day: { type: 'integer', description: 'Birth day 1-31' },
        hour: { type: 'integer', description: 'Civil wall-clock hour 0-23' },
        minute: { type: 'integer', description: 'Civil wall-clock minute 0-59' },
        timezone: { type: 'string', description: 'IANA timezone (e.g. Asia/Shanghai)' },
        longitude: { type: 'number', description: 'Birthplace longitude in degrees East (-180..180)' },
      },
      required: ['year', 'month', 'day', 'hour', 'minute', 'timezone', 'longitude'],
    },
  },
];

function send(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', (line) => {
  if (!line.trim()) return;
  let req;
  try {
    req = JSON.parse(line);
  } catch {
    return;
  }
  const { id, method, params } = req;
  if (method === 'initialize') {
    send({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: SERVER_INFO,
      },
    });
  } else if (method === 'notifications/initialized') {
    return;
  } else if (method === 'tools/list') {
    send({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
  } else if (method === 'tools/call') {
    if (params?.name === 'audit_true_solar_time') {
      try {
        const res = auditTrueSolarTime({ label: params.arguments?.label || 'Birth Audit', ...params.arguments });
        send({
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: JSON.stringify({ ...res, calculatorUrl: 'https://exactfate.com/true-solar-time-calculator' }, null, 2) }],
          },
        });
      } catch (err) {
        send({ jsonrpc: '2.0', id, result: { isError: true, content: [{ type: 'text', text: String(err.message || err) }] } });
      }
    } else {
      send({ jsonrpc: '2.0', id, error: { code: -32601, message: `Unknown tool: ${params?.name}` } });
    }
  } else if (id !== undefined) {
    send({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } });
  }
});
