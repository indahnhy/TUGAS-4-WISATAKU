import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 10,
  duration: '30s',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1000'],
  },
};

export default function () {
  const response = http.get(
    'http://localhost:3001/destinasi'
  );

  check(response, {
    'Status HTTP 200': (r) => r.status === 200,
    'Waktu respons < 1 detik': (r) =>
      r.timings.duration < 1000,
  });

  sleep(1);
}
