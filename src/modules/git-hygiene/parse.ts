import type { HygieneOptions } from "../../types/index.js";

export const parseOptions = (args: string[]): HygieneOptions => {
  const opts: HygieneOptions = {
    protectBranch: "main",
    protectStash: null,
    dryRun: args.includes("--dry-run"),
    help: args.includes("--help") || args.includes("-h"),
  };

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "-b" || args[i] === "--branch") {
      const value = args[++i];
      if (value) opts.protectBranch = value;
    } else if (args[i] === "-s" || args[i] === "--stash") {
      const value = args[++i];
      if (value) opts.protectStash = value;
    }
  }

  return opts;
};

export const printHelp = () => {
  console.log(`
mycli hygiene - Clean up git branches and stashes

Usage: mycli hygiene [options]

Options:
  -b, --branch BRANCH    Branch to protect (default: main)
  -s, --stash STASH_ID   Stash to protect
  --dry-run              Preview only
  -h, --help             Show help
`);
};
