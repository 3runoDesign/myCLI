export interface HygieneOptions {
  protectBranch: string;
  protectStash: string | null;
  dryRun: boolean;
  help: boolean;
}

export interface OperationResult<T> {
  deleted: T[];
  failed: T[];
}

export interface HygieneResult {
  branches: OperationResult<string>;
  stashes: OperationResult<string>;
}
