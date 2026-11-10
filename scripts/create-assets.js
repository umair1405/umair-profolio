/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");
const path = require("path");

// Ensure public directories exist
const resumeDir = path.join(__dirname, "../public/resume");
const projectsDir = path.join(__dirname, "../public/projects");
const imagesDir = path.join(__dirname, "../public/images");

[resumeDir, projectsDir, imagesDir].forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

// Create minimal valid PDF for the resume placeholder
const minimalPdf = `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj
4 0 obj << /Length 285 >> stream
BT
/F1 20 Tf
50 720 Td
(Mohd Umair Anwar Ansari - Full Stack Developer) Tj
0 -30 Td
/F1 12 Tf
(Mumbai, Maharashtra, India) Tj
0 -25 Td
(Bachelor of Engineering in Computer Science | CGPA: 9.08) Tj
0 -25 Td
(Full Stack Developer at Stew Digital Solutions Pvt. Ltd.) Tj
0 -25 Td
(Contributed to 10+ live full-stack projects) Tj
0 -25 Td
(Technologies: React, Next.js, Node.js, Express, MongoDB, PostgreSQL, AWS) Tj
ET
endstream
endobj
5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000244 00000 n 
0000000577 00000 n 
trailer << /Size 6 /Root 1 0 R >>
startxref
648
%%EOF`;

fs.writeFileSync(
  path.join(resumeDir, "Mohd_Umair_Anwar_Ansari_Resume.pdf"),
  Buffer.from(minimalPdf, "utf-8")
);

// Create SVG templates for projects
const projects = [
  { name: "lms", title: "Learning Management System", stack: "Next.js • Node.js • Express • MongoDB • AWS S3" },
  { name: "gold-testing", title: "Gold Testing SaaS", stack: "React.js • Node.js • PostgreSQL • Multi-Tenant" },
  { name: "nagesh", title: "Nagesh Touch Lab", stack: "Live Lab System • Express.js • MongoDB • AWS EC2" },
  { name: "whatsapp", title: "WhatsApp Broadcast API", stack: "Meta WhatsApp API • Node.js • Webhooks • Queues" },
  { name: "gym", title: "Gym Management System", stack: "React.js • Node.js • MongoDB • Attendance & Subscriptions" },
  { name: "ecommerce", title: "E-Commerce Platform", stack: "Next.js • Tailwind CSS • Cart State • Responsive UI" },
];

projects.forEach(p => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0a0f1d"/>
      <stop offset="50%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#1e1b4b"/>
    </linearGradient>
  </defs>
  <rect width="800" height="500" fill="url(#bg)"/>
  <rect x="40" y="40" width="720" height="420" rx="16" fill="#030712" stroke="rgba(255,255,255,0.08)" stroke-width="2"/>
  <circle cx="70" cy="70" r="6" fill="#ef4444"/>
  <circle cx="90" cy="70" r="6" fill="#f59e0b"/>
  <circle cx="110" cy="70" r="6" fill="#10b981"/>
  <line x1="40" y1="95" x2="760" y2="95" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
  <rect x="70" y="130" width="160" height="26" rx="6" fill="rgba(59,130,246,0.15)" stroke="rgba(59,130,246,0.3)"/>
  <text x="80" y="147" fill="#60a5fa" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600">FULL STACK ARCHITECTURE</text>
  <text x="70" y="210" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="bold">${p.title}</text>
  <text x="70" y="245" fill="#94a3b8" font-family="system-ui, -apple-system, sans-serif" font-size="15">${p.stack}</text>
  <rect x="70" y="295" width="140" height="36" rx="8" fill="#2563eb"/>
  <text x="95" y="318" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600">Production Tested</text>
  <rect x="225" y="295" width="140" height="36" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)"/>
  <text x="245" y="318" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="12">API &amp; Database</text>
</svg>`;

  fs.writeFileSync(path.join(projectsDir, `${p.name}.svg`), svg);
  // Also write .png fallback using svg as text/xml or same
  fs.writeFileSync(path.join(projectsDir, `${p.name}.png`), svg);
});

// Profile image placeholder
const avatarSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1e3a8a"/>
      <stop offset="50%" stop-color="#312e81"/>
      <stop offset="100%" stop-color="#4c1d95"/>
    </linearGradient>
  </defs>
  <rect width="400" height="400" fill="url(#grad)"/>
  <circle cx="200" cy="160" r="70" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.3)" stroke-width="3"/>
  <path d="M 90 340 C 90 260, 310 260, 310 340 Z" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.25)" stroke-width="3"/>
  <text x="200" y="375" text-anchor="middle" fill="#93c5fd" font-family="system-ui, sans-serif" font-size="14" font-weight="600">Mohd Umair Anwar Ansari</text>
</svg>`;

fs.writeFileSync(path.join(imagesDir, "profile.jpg"), avatarSvg);
fs.writeFileSync(path.join(imagesDir, "profile.svg"), avatarSvg);

console.log("Assets created successfully!");
