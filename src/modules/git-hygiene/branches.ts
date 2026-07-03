import type { OperationResult } from "../../types/index.js";
import { confirm, git, logger } from "../../utils/index.js";

export const processBranches = async (
  protectBranch: string,
  dryRun: boolean,
): Promise<OperationResult<string>> => {
  const branches = git.branches();
  const protectedBranches = new Set([protectBranch, "main"]);
  const toDelete = branches.filter((b) => !protectedBranches.has(b));

  if (toDelete.length === 0) {
    logger.success("Nenhuma branch para deletar");
    return { deleted: [], failed: [] };
  }

  console.log(`\n${toDelete.length} branch(es) para deletar:`);
  toDelete.forEach((b) => console.log(`  - ${b}`));

  if (dryRun) {
    logger.warn("\n[DRY RUN] Skipping deletion");
    return { deleted: [], failed: [] };
  }

  const ok = await confirm("\nConfirmar? (s/n) ");
  if (!ok) return { deleted: [], failed: [] };

  const deleted: string[] = [];
  const failed: string[] = [];

  for (const b of toDelete) {
    if (git.deleteBranch(b)) {
      deleted.push(b);
      logger.success(`Deletada: ${b}`);
    } else {
      failed.push(b);
      logger.error(`Erro: ${b}`);
    }
  }

  return { deleted, failed };
};
