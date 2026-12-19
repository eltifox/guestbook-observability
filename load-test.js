import http from "k6/http";
import { check, sleep } from "k6";

const BASE_URL = __ENV.BASE_URL || "http://localhost:8000";

export const options = {
  stages: [
    { duration: "10s", target: 30 },
    { duration: "65s", target: 30 },
    { duration: "10s", target: 0 },
  ],
  thresholds: {
    http_req_failed: ["rate<0.05"],
  },
};

export default function () {
  const r = Math.random();

  if (r < 0.7) {
    const res = http.get(`${BASE_URL}/`);
    check(res, { "GET / 200": (x) => x.status === 200 });
  } else if (r < 0.98) {
    const res = http.get(`${BASE_URL}/health`);
    check(res, { "GET /health 200": (x) => x.status === 200 });
  } else {
    const res = http.post(
      `${BASE_URL}/messages`,
      JSON.stringify({ author: "k6", text: "load test" }),
      { headers: { "Content-Type": "application/json" } }
    );
    check(res, { "POST /messages 200": (x) => x.status === 200 });
  }

  sleep(0.05);
}
