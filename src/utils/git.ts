import { execFileSync } from "child_process";

export const git = {
  exec: (...args: string[]): string =>
    execFileSync("git", args, { encoding: "utf-8" }).trim(),
  isRepo: (): boolean => {
    try {
      git.exec("rev-parse", "--git-dir");
      return true;
    } catch {
      return false;
    }
  },
  branches: (): string[] =>
    git
      .exec("branch", "-a")
      .split("\n")
      .map((l) => l.replace(/^[*+]\s*/, "").trim())
      .filter((l) => l && !l.startsWith("remotes/") && !l.startsWith("(")),
  stashes: (): string[] => {
    try {
      return git
        .exec("stash", "list")
        .split("\n")
        .filter((l) => l.trim());
    } catch {
      return [];
    }
  },
  deleteBranch: (b: string): boolean => {
    try {
      git.exec("branch", "-D", b);
      return true;
    } catch {
      return false;
    }
  },
  deleteStash: (s: string): boolean => {
    try {
      git.exec("stash", "drop", s);
      return true;
    } catch {
      return false;
    }
  },
  clearStashes: (): boolean => {
    try {
      git.exec("stash", "clear");
      return true;
    } catch {
      return false;
    }
  },
};
