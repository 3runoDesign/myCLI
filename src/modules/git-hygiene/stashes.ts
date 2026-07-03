import type { OperationResult } from "../../types/index.js";
import { confirm, git, logger } from "../../utils/index.js";

const getRef = (s: string): string => s.split(":")[0].trim();

export const processStashes = async (
  protectStash: string | null,
  dryRun: boolean,
): Promise<OperationResult<string>> => {
  const stashes = git.stashes();

  if (stashes.length === 0) {
    logger.success("Nenhum stash para limpar");
    return { deleted: [], failed: [] };
  }

  const toDelete = protectStash
    ? stashes.filter((s) => getRef(s) !== protectStash)
    : stashes;

  if (toDelete.length === 0) {
    logger.success("Nenhum stash para deletar (todos protegidos)");
    return { deleted: [], failed: [] };
  }

  console.log(`\n${toDelete.length} stash(es) para deletar:`);
  toDelete.forEach((s) => console.log(`  - ${s}`));

  if (dryRun) {
    logger.warn("[DRY RUN] Skipping deletion");
    return { deleted: [], failed: [] };
  }

  const ok = await confirm("\nConfirmar? (s/n) ");
  if (!ok) return { deleted: [], failed: [] };

  if (!protectStash) {
    if (git.clearStashes()) {
      logger.success("Stashes deletados");
      return { deleted: toDelete.map(getRef), failed: [] };
    }
    return { deleted: [], failed: toDelete.map(getRef) };
  }

  // Drop from highest index to lowest so earlier drops don't shift
  // the stash@{N} indices of the ones still pending deletion.
  const byIndexDesc = [...toDelete].sort((a, b) => {
    const idxA = Number(getRef(a).match(/\d+/)?.[0] ?? -1);
    const idxB = Number(getRef(b).match(/\d+/)?.[0] ?? -1);
    return idxB - idxA;
  });

  const deleted: string[] = [];
  const failed: string[] = [];

  for (const s of byIndexDesc) {
    const ref = getRef(s);
    if (git.deleteStash(ref)) {
      deleted.push(ref);
      logger.success(`Deletado: ${ref}`);
    } else {
      failed.push(ref);
      logger.error(`Erro: ${ref}`);
    }
  }

  return { deleted, failed };
};
