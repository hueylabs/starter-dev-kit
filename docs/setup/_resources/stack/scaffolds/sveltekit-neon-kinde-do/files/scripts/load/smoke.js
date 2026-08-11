// k6 smoke load test — reference scaffold
//
// Who: Developer or Scaling Architect before launch or stage transition
// What: Ramps to 50 virtual users against /health, checks p95 latency and error rate
// When: Staging deployed with production-equivalent security posture
// Why: Catches connection pool exhaustion and latency regressions before real traffic
//
// Stack portability: Adjust BASE_URL per environment. Shipped with sveltekit-neon-kinde-do scaffold.
// Install k6: https://k6.io/docs/get-started/installation/
// Run: k6 run scripts/load/smoke.js

import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'https://staging.yourapp.com';

export const options = {
  stages: [
    { duration: '2m', target: 50 }, // ramp
    { duration: '5m', target: 50 }, // sustain
    { duration: '2m', target: 0 }, // ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // ms — match brief NFR
    http_req_failed: ['rate<0.001'],
  },
};

export default function () {
  const res = http.get(`${BASE_URL}/health`);
  check(res, { 'status is 200': (r) => r.status === 200 });
  sleep(1);
}
