#!/usr/bin/env node

import { Command } from "commander";

const program = new Command();

program
  .name("agent-test-engine")
  .description("Autonomous AI Testing Engine")
  .version("0.1.0");

program
  .command("hello")
  .description("Check CLI installation")
  .action(() => {
    console.log("AgentTest Engine is running!");
  });

program.parse();