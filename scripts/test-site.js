/* eslint-disable @typescript-eslint/no-require-imports */
const http = require("http");

async function checkUrl(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      resolve({ status: res.statusCode, headers: res.headers });
    }).on("error", (err) => {
      reject(err);
    });
  });
}

async function runTests() {
  console.log("=== Portfolio Automated Verification Suite ===");
  const baseUrl = "http://localhost:3000";

  const routes = [
    "/",
    "/about",
    "/projects",
    "/projects/learning-management-system",
    "/projects/gold-testing-saas",
    "/projects/nagesh-touch-lab",
    "/projects/whatsapp-broadcast-application",
    "/projects/gym-management-system",
    "/projects/modern-ecommerce-platform",
    "/experience",
    "/contact",
    "/robots.txt",
    "/sitemap.xml",
    "/resume/Mohd_Umair_Anwar_Ansari_Resume.pdf"
  ];

  let passed = 0;
  let failed = 0;

  for (const route of routes) {
    try {
      const res = await checkUrl(`${baseUrl}${route}`);
      if (res.status === 200) {
        console.log(`[PASS] ${route} -> Status: 200 OK`);
        passed++;
      } else {
        console.error(`[FAIL] ${route} -> Status: ${res.status}`);
        failed++;
      }
    } catch (err) {
      console.error(`[ERR] ${route} -> Connection error: ${err.message}`);
      failed++;
    }
  }

  console.log(`\nResults: ${passed} passed, ${failed} failed`);
}

runTests();
