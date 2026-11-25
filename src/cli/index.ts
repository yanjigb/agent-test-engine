#!/usr/bin/env node

import { Command } from "commander";
import { getAllScenarios } from "../scenario-catalog/index.js";
import { scanRepository } from "../scanner/repository-scanner.js";

const program = new Command();

program
  .name("agent-test-engine")
  .description("Automated repository analysis and AI agent testing engine")
  .version("0.1.0");

program
  .command("scan")
  .description("Scan a repository and list source files")
  .argument("[path]", "Repository path to scan", ".")
  .option("-e, --extensions <extensions>", "Comma-separated extensions", "ts,tsx,js,jsx")
  .action(async (path: string, options) => {
    try {
      const extensions = options.extensions
        .split(",")
        .map((item: string) => item.trim())
        .filter(Boolean);

      const result = await scanRepository(path, extensions);

      console.log("\nRepository scan completed");
      console.log(`Root: ${result.root}`);
      console.log(`Files found: ${result.files.length}`);

      for (const file of result.files) {
        console.log(`  - ${file}`);
      }
    } catch (error) {
      console.error("Scan failed:", error);
      process.exitCode = 1;
    }
  });

program
  .command("analyze")
  .description("Analyze repository source code")
  .argument("[path]", "Repository path", ".")
  .action((path: string) => {
    console.log(`Analysis engine is not implemented yet.`);
    console.log(`Target repository: ${path}`);
  });

program
  .command("generate")
  .description("Generate test scenarios")
  .argument("[path]", "Repository path", ".")
  .action((path: string) => {
    console.log("Scenario generation engine is not implemented yet.");
    console.log(`Target repository: ${path}`);
  });

program
  .command("scenarios")
  .description("List built-in rule-based test scenarios")
  .option("--json", "Output scenarios as JSON")
  .action((options) => {
    const scenarios = getAllScenarios();

    if (options.json) {
      console.log(JSON.stringify(scenarios, null, 2));
      return;
    }

    console.log(`\nScenario catalog: ${scenarios.length} scenarios\n`);

    for (const scenario of scenarios) {
      console.log(`[${scenario.priority.toUpperCase()}] ${scenario.id}`);
      console.log(`  ${scenario.title}`);
      console.log(`  Category: ${scenario.category}`);
      console.log("");
    }
  });

program.parseAsync(process.argv);