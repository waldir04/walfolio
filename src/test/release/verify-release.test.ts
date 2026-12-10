import { describe, expect, it } from 'vitest';

import {
  runReleaseVerification,
  type CommandResult,
  type ReleaseInfo,
  type RunCommand,
  type VerifyDependencies,
} from '../../../scripts/release/verify-release';

type CommandCall = {
  command: string;
  args: string[];
  env: NodeJS.ProcessEnv | undefined;
};

type Overrides = {
  release?: Partial<ReleaseInfo>;
  emptyRelease?: boolean;
  ghFailure?: boolean;
  head?: string;
  tagCommit?: string;
  ancestorStatus?: number;
  packageVersion?: string;
  token?: string | null;
};

const defaultRelease: ReleaseInfo = {
  tagName: 'v1.0.0',
  isDraft: false,
  isPrerelease: false,
  publishedAt: '2026-12-10T00:00:00Z',
};

const createDependencies = (
  overrides: Overrides = {},
  calls: CommandCall[] = [],
): VerifyDependencies => {
  const release: ReleaseInfo = { ...defaultRelease, ...overrides.release };
  const head = overrides.head ?? 'commit-sha';
  const tagCommit = overrides.tagCommit ?? 'commit-sha';
  const token = overrides.token === undefined ? 'test-token' : overrides.token;

  const runCommand: RunCommand = (command, args, options): CommandResult => {
    calls.push({ command, args, env: options?.env });

    if (command === 'gh') {
      if (overrides.ghFailure === true) {
        return { status: 1, stdout: '', stderr: 'gh: release not found' };
      }
      if (overrides.emptyRelease === true) {
        return { status: 0, stdout: '', stderr: '' };
      }
      return { status: 0, stdout: JSON.stringify(release), stderr: '' };
    }

    if (args[0] === 'rev-parse') {
      return { status: 0, stdout: `${head}\n`, stderr: '' };
    }
    if (args[0] === 'rev-list') {
      return { status: 0, stdout: `${tagCommit}\n`, stderr: '' };
    }
    if (args[0] === 'merge-base') {
      return { status: overrides.ancestorStatus ?? 0, stdout: '', stderr: '' };
    }

    return { status: 1, stdout: '', stderr: 'unexpected command' };
  };

  const env: NodeJS.ProcessEnv = {};
  if (token !== null) {
    env.GH_TOKEN = token;
  }

  return {
    runCommand,
    env,
    readPackageVersion: () => overrides.packageVersion ?? '1.0.0',
  };
};

describe('Release verification', () => {
  it('passes a published, non-prerelease release whose tag, commit, and version agree', () => {
    const calls: CommandCall[] = [];
    const dependencies = createDependencies({}, calls);

    expect(() => runReleaseVerification('v1.0.0', dependencies)).not.toThrow();

    const ghCall = calls.find((call) => call.command === 'gh');
    expect(ghCall?.env?.GH_TOKEN).toBe('test-token');
  });

  it('rejects a malformed tag before any command runs', () => {
    const calls: CommandCall[] = [];

    expect(() => runReleaseVerification('1.0.0', createDependencies({}, calls))).toThrow(
      /tag-format/,
    );
    expect(calls).toHaveLength(0);
  });

  it('fails when no release exists', () => {
    expect(() =>
      runReleaseVerification('v1.0.0', createDependencies({ emptyRelease: true })),
    ).toThrow(/release-exists/);
  });

  it('fails when the release query fails', () => {
    expect(() => runReleaseVerification('v1.0.0', createDependencies({ ghFailure: true }))).toThrow(
      /release-exists/,
    );
  });

  it('fails for a draft release', () => {
    expect(() =>
      runReleaseVerification('v1.0.0', createDependencies({ release: { isDraft: true } })),
    ).toThrow(/release-not-draft/);
  });

  it('fails for a prerelease', () => {
    expect(() =>
      runReleaseVerification('v1.0.0', createDependencies({ release: { isPrerelease: true } })),
    ).toThrow(/release-not-prerelease/);
  });

  it('fails when the release tag differs from the requested tag', () => {
    expect(() =>
      runReleaseVerification('v1.0.0', createDependencies({ release: { tagName: 'v1.0.1' } })),
    ).toThrow(/release-tag-matches/);
  });

  it('fails when HEAD is not the tag commit', () => {
    expect(() =>
      runReleaseVerification('v1.0.0', createDependencies({ head: 'other-sha' })),
    ).toThrow(/head-matches-tag-commit/);
  });

  it('fails when the tag commit is not an ancestor of origin/main', () => {
    expect(() =>
      runReleaseVerification('v1.0.0', createDependencies({ ancestorStatus: 1 })),
    ).toThrow(/tag-ancestor-of-main/);
  });

  it('fails when v + package.json version differs from the tag', () => {
    expect(() =>
      runReleaseVerification('v1.0.0', createDependencies({ packageVersion: '1.0.1' })),
    ).toThrow(/version-matches-tag/);
  });

  it('fails closed when GH_TOKEN is missing', () => {
    const calls: CommandCall[] = [];

    expect(() =>
      runReleaseVerification('v1.0.0', createDependencies({ token: null }, calls)),
    ).toThrow(/GH_TOKEN/);
    expect(calls).toHaveLength(0);
  });
});
