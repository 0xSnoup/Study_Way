/**
 * StudyWay Tunisia - Simple Bundler Script
 * Bundles modular JS files into js/bundle.js for file:// protocol support.
 */

const fs = require('fs');
const path = require('path');

const order = [
  'js/config.js',
  'js/data/sources.js',
  'js/data/countries.js',
  'js/data/universities.js',
  'js/data/programs.js',
  'js/data/tests.js',
  'js/data/guide-data.js',
  'js/services/storage.js',
  'js/services/auth.js',
  'js/services/budget.js',
  'js/services/scoring.js',
  'js/components/toast.js',
  'js/components/modal.js',
  'js/components/navbar.js',
  'js/components/chatbot.js',
  'js/views/home.js',
  'js/views/search.js',
  'js/views/program-detail.js',
  'js/views/comparison.js',
  'js/views/visa.js',
  'js/views/tests.js',
  'js/views/guide.js',
  'js/views/dashboard.js',
  'js/views/admin.js',
  'js/views/advisor.js',
  'js/views/auth.js',
  'js/app.js'
];

let bundleContent = `(function() {\n'use strict';\n\n`;

for (const relPath of order) {
  const fullPath = path.join(__dirname, '..', relPath);
  let code = fs.readFileSync(fullPath, 'utf8');

  // Strip import statements
  code = code.replace(/^\s*import\s+[^;]+;\s*$/gm, '');

  // Convert export const/function/class to local declarations and attach to global scope if needed
  code = code.replace(/^\s*export\s+const\s+/gm, 'const ');
  code = code.replace(/^\s*export\s+function\s+/gm, 'function ');
  code = code.replace(/^\s*export\s+class\s+/gm, 'class ');
  code = code.replace(/^\s*export\s+default\s+/gm, '');

  bundleContent += `// --- File: ${relPath} ---\n` + code + `\n\n`;
}

bundleContent += `})();\n`;

const outPath = path.join(__dirname, '..', 'js', 'bundle.js');
fs.writeFileSync(outPath, bundleContent, 'utf8');
console.log('✅ Bundle generated successfully at:', outPath);
