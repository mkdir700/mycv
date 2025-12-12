#!/usr/bin/env node

/**
 * Configuration Validation Script
 *
 * Run this script to validate your config.ts file
 * Usage: node scripts/validate-config.mjs
 */

import fs from "node:fs";
import path from "node:path";

console.log("🔍 Validating CV configuration...\n");

// Check if config.ts exists
const configPath = path.join(process.cwd(), "config.ts");
const examplePath = path.join(process.cwd(), "config.example.ts");

if (!fs.existsSync(configPath)) {
  console.error("❌ Error: config.ts not found!");
  console.log("\n📝 To create your configuration file, run:");
  console.log("   cp config.example.ts config.ts\n");
  console.log("Then edit config.ts with your information.");
  process.exit(1);
}

console.log("✅ config.ts found");

// Check if example file exists
if (!fs.existsSync(examplePath)) {
  console.warn("⚠️  Warning: config.example.ts not found");
}

// Read the config file
const configContent = fs.readFileSync(configPath, "utf8");

// Basic validation checks
const checks = [
  {
    name: "Personal name",
    regex: /name:\s*["'](.+?)["']/,
    test: (match) => match && match[1] !== "Jane Doe" && match[1] !== "Your Name",
    message: "Update your personal name in config.ts",
  },
  {
    name: "Personal title",
    regex: /title:\s*["'](.+?)["']/,
    test: (match) => match && match[1] !== "Senior Full Stack Engineer" && match[1] !== "Your Professional Title",
    message: "Update your professional title in config.ts",
  },
  {
    name: "Avatar URL",
    regex: /avatar:\s*{[\s\S]*?url:\s*["'](.+?)["']/,
    test: (match) => match && match[1] !== "",
    message: "Add your avatar image URL in config.ts",
  },
  {
    name: "Social links",
    regex: /social:\s*{/,
    test: (match) => match !== null,
    message: "Configure your social links in config.ts",
  },
  {
    name: "Skills",
    regex: /skills:\s*\[/,
    test: (match) => match !== null,
    message: "Add your skills in config.ts",
  },
  {
    name: "Experience",
    regex: /experiences:\s*\[/,
    test: (match) => match !== null,
    message: "Add your work experience in config.ts",
  },
  {
    name: "Projects",
    regex: /projects:\s*\[/,
    test: (match) => match !== null,
    message: "Add your projects in config.ts",
  },
  {
    name: "SEO title",
    regex: /seo:\s*{[\s\S]*?title:\s*["'](.+?)["']/,
    test: (match) => match && match[1] !== "Jane Doe - Full Stack Engineer" && match[1] !== "Your Name - Your Title",
    message: "Update SEO title in config.ts",
  },
];

let warnings = 0;
let errors = 0;

console.log("\n📋 Running validation checks:\n");

checks.forEach((check) => {
  const match = configContent.match(check.regex);
  const passed = check.test(match);

  if (passed) {
    console.log(`✅ ${check.name}`);
  } else {
    console.warn(`⚠️  ${check.name}: ${check.message}`);
    warnings++;
  }
});

// Check for common mistakes
console.log("\n🔎 Checking for common issues:\n");

if (configContent.includes("example.com")) {
  console.warn("⚠️  Found example.com URLs - replace with your actual URLs");
  warnings++;
}

if (configContent.includes("janedoe") || configContent.includes("Jane Doe")) {
  console.warn("⚠️  Found example data (Jane Doe) - replace with your information");
  warnings++;
}

if (configContent.includes("TODO") || configContent.includes("FIXME")) {
  console.warn("⚠️  Found TODO/FIXME comments - complete these sections");
  warnings++;
}

// Summary
console.log("\n" + "=".repeat(50));
if (errors === 0 && warnings === 0) {
  console.log("✅ Configuration looks good!");
  console.log("\nNext steps:");
  console.log("1. Run: npm run dev");
  console.log("2. Open: http://localhost:3000");
  console.log("3. Review your CV website");
} else {
  console.log(`\n📊 Summary:`);
  console.log(`   Errors: ${errors}`);
  console.log(`   Warnings: ${warnings}`);
  console.log("\n💡 Tip: Review and update the flagged items in config.ts");
  console.log("📚 See CONFIGURATION.md for detailed documentation");
}
console.log("=".repeat(50) + "\n");

process.exit(errors > 0 ? 1 : 0);
