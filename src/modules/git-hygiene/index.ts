import { git, logger } from "../../utils/index.js";
import { processBranches } from "./branches.js";
import { parseOptions, printHelp } from "./parse.js";
import { processStashes } from "./stashes.js";

export const runHygiene = async (args: string[]) => {
  const opts = parseOptions(args);

  if (opts.help) {
    printHelp();
    return;
  }

  if (!git.isRepo()) {
    logger.error("Não é um repositório Git");
    return;
  }

  logger.info("=== Git Hygiene ===\n");

  const branches = await processBranches(opts.protectBranch, opts.dryRun);
  const stashes = await processStashes(opts.protectStash, opts.dryRun);

  console.log("\n=== Resultado ===");
  console.log(`Branches deletadas: ${branches.deleted.length}`);
  console.log(`Branches falhadas: ${branches.failed.length}`);
  console.log(`Stashes deletados: ${stashes.deleted.length}`);
  console.log(`Stashes falhados: ${stashes.failed.length}`);

  if (opts.dryRun) console.log("\nModo: DRY RUN");

  logger.success("\nConcluído!");
};
