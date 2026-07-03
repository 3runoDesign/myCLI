#!/usr/bin/env node
import { runHygiene } from "./modules/index.js";
import { logger } from "./utils/index.js";

const main = async () => {
  const args = process.argv.slice(2);

  if (args.length === 0 || args[0] === "help" || args[0] === "-h") {
    console.log(`
mycli - Git repository management CLI

Commands:
  hygiene    Clean up branches and stashes
  help       Show help

Examples:
  mycli hygiene
  mycli hygiene --help
  mycli hygiene --branch develop --dry-run
`);
    return;
  }

  const cmd = args[0];

  try {
    if (cmd === "hygiene") {
      await runHygiene(args.slice(1));
    } else {
      logger.error(`Unknown command: ${cmd}`);
      process.exitCode = 1;
    }
  } catch (error) {
    logger.error(error instanceof Error ? error.message : "Unknown error");
    process.exitCode = 1;
  }
};

main();
