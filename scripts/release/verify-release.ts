import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

/**
 * Dependency-free preflight verification for a production deployment.
 *
 * The CLI runs inside the deploy workflow before npm ci and fails closed with the
 * failed assertion name. Tests inject `runCommand` and `readPackageVersion`.
 */

export const RELEASE_TAG_PATTERN = /^v\d+\.\d+\.\d+$/;

export type ReleaseInfo = {
  tagName: string;
  isDraft: boolean;
  isPrerelease: boolean;
  publishedAt: string | null;
};

export type CommandOptions = {
  env?: NodeJS.ProcessEnv;
};

export type CommandResult = {
  status: number;
  stdout: string;
  stderr: string;
};

export type RunCommand = (
  command: string,
  args: string[],
  options?: CommandOptions,
) => CommandResult;

export type VerifyDependencies = {
  runCommand: RunCommand;
  env: NodeJS.ProcessEnv;
  readPackageVersion: () => string;
};

const fail = (name: string, detail: string): never => {
  throw new Error(`assertion "${name}" failed: ${detail}`);
};

export const assertTagFormat = (tag: string): void => {
  if (!RELEASE_TAG_PATTERN.test(tag)) {
    fail('tag-format', `'${tag}' does not match vMAJOR.MINOR.PATCH`);
  }
};

export const assertReleaseExists = (release: ReleaseInfo | null, tag: string): void => {
  if (release === null) {
    fail('release-exists', `no GitHub Release exists for tag '${tag}'`);
  }
};

export const assertReleasePublished = (release: ReleaseInfo): void => {
  if (release.publishedAt === null) {
    fail('release-published', `release '${release.tagName}' has no publish time`);
  }
};

export const assertReleaseNotDraft = (release: ReleaseInfo): void => {
  if (release.isDraft) {
    fail('release-not-draft', `release '${release.tagName}' is a draft`);
  }
};

export const assertReleaseNotPrerelease = (release: ReleaseInfo): void => {
  if (release.isPrerelease) {
    fail('release-not-prerelease', `release '${release.tagName}' is a prerelease`);
  }
};

export const assertReleaseTagMatches = (release: ReleaseInfo, tag: string): void => {
  if (release.tagName !== tag) {
    fail(
      'release-tag-matches',
      `release tag '${release.tagName}' does not equal the requested tag '${tag}'`,
    );
  }
};

export const assertHeadMatchesTag = (head: string, tagCommit: string): void => {
  if (head !== tagCommit) {
    fail(
      'head-matches-tag-commit',
      `checked-out HEAD '${head}' does not equal the tag commit '${tagCommit}'`,
    );
  }
};

export const assertTagAncestorOfMain = (isAncestor: boolean): void => {
  if (!isAncestor) {
    fail('tag-ancestor-of-main', 'the tag commit is not an ancestor of origin/main');
  }
};

export const assertVersionMatchesTag = (packageVersion: string, tag: string): void => {
  const expected = `v${packageVersion}`;
  if (expected !== tag) {
    fail('version-matches-tag', `v + package.json version is '${expected}', not '${tag}'`);
  }
};

const parseRelease = (output: string): ReleaseInfo | null => {
  if (output.trim() === '') {
    return null;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(output);
  } catch {
    return null;
  }

  if (typeof parsed !== 'object' || parsed === null) {
    return null;
  }

  const record = parsed as Record<string, unknown>;
  const tagName = record['tagName'];

  if (typeof tagName !== 'string') {
    return null;
  }

  return {
    tagName,
    isDraft: record['isDraft'] === true,
    isPrerelease: record['isPrerelease'] === true,
    publishedAt: typeof record['publishedAt'] === 'string' ? record['publishedAt'] : null,
  };
};

const requireToken = (env: NodeJS.ProcessEnv): string => {
  const token = env['GH_TOKEN'];

  if (token === undefined || token.trim() === '') {
    return fail('gh-token', 'GH_TOKEN is required');
  }

  return token;
};

export const runReleaseVerification = (tag: string, dependencies: VerifyDependencies): void => {
  assertTagFormat(tag);
  const token = requireToken(dependencies.env);

  const releaseResult = dependencies.runCommand(
    'gh',
    ['release', 'view', tag, '--json', 'tagName,isDraft,isPrerelease,publishedAt'],
    { env: { ...dependencies.env, GH_TOKEN: token } },
  );

  if (releaseResult.status !== 0) {
    fail(
      'release-exists',
      `gh release view exited ${releaseResult.status}: ${releaseResult.stderr.trim()}`,
    );
  }

  const release = parseRelease(releaseResult.stdout);
  if (release === null) {
    throw new Error(
      `assertion "release-exists" failed: no GitHub Release was returned for tag '${tag}'`,
    );
  }

  assertReleasePublished(release);
  assertReleaseNotDraft(release);
  assertReleaseNotPrerelease(release);
  assertReleaseTagMatches(release, tag);

  const headResult = dependencies.runCommand('git', ['rev-parse', 'HEAD']);
  const tagCommitResult = dependencies.runCommand('git', ['rev-list', '-n', '1', tag]);

  if (headResult.status !== 0 || tagCommitResult.status !== 0) {
    fail('head-matches-tag-commit', 'could not resolve HEAD or the tag commit');
  }

  const head = headResult.stdout.trim();
  const tagCommit = tagCommitResult.stdout.trim();
  assertHeadMatchesTag(head, tagCommit);

  const ancestorResult = dependencies.runCommand('git', [
    'merge-base',
    '--is-ancestor',
    tagCommit,
    'origin/main',
  ]);
  assertTagAncestorOfMain(ancestorResult.status === 0);

  assertVersionMatchesTag(dependencies.readPackageVersion(), tag);
};

export const readRootPackageVersion = (): string => {
  const packageJsonUrl = new URL('../../package.json', import.meta.url);
  const parsed: unknown = JSON.parse(readFileSync(packageJsonUrl, 'utf8'));

  if (typeof parsed !== 'object' || parsed === null) {
    throw new Error('package.json could not be parsed');
  }

  const version = (parsed as { version?: unknown }).version;

  if (typeof version !== 'string') {
    throw new Error('package.json does not contain a string version');
  }

  return version;
};

const spawnCommand: RunCommand = (command, args, options) => {
  const result = spawnSync(command, args, {
    encoding: 'utf8',
    env: options?.env ?? process.env,
  });

  return {
    status: result.status ?? 1,
    stdout: result.stdout ?? '',
    stderr: result.stderr ?? '',
  };
};

const runCli = (argv: string[], env: NodeJS.ProcessEnv): number => {
  const tag = env['RELEASE_TAG'] ?? argv[0] ?? '';

  try {
    runReleaseVerification(tag, {
      runCommand: spawnCommand,
      env,
      readPackageVersion: readRootPackageVersion,
    });
    console.log(`Release verification passed for ${tag}.`);
    return 0;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Release verification failed: ${message}`);
    return 1;
  }
};

const entry = process.argv[1];
if (entry !== undefined && import.meta.url === pathToFileURL(entry).href) {
  process.exitCode = runCli(process.argv.slice(2), process.env);
}
