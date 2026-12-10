import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const repoRoot = process.cwd();
const script = join(repoRoot, 'scripts/ci/check-release-bootstrap.sh');

type BootstrapOptions = {
  releaseAs: string | null;
  tags: string[];
  args?: string[];
};

type BootstrapResult = {
  status: number;
  output: string;
};

const git = (cwd: string, args: string[]): void => {
  execFileSync('git', args, { cwd, stdio: 'ignore' });
};

const runBootstrap = ({ releaseAs, tags, args = [] }: BootstrapOptions): BootstrapResult => {
  const directory = mkdtempSync(join(tmpdir(), 'walfolio-release-bootstrap-'));

  try {
    const config: Record<string, unknown> = {
      packages: { '.': { 'release-type': 'node' } },
    };

    if (releaseAs !== null) {
      config['release-as'] = releaseAs;
    }

    writeFileSync(
      join(directory, 'release-please-config.json'),
      `${JSON.stringify(config, null, 2)}\n`,
    );

    git(directory, ['init', '-q']);
    git(directory, [
      '-c',
      'user.name=Walfolio Test',
      '-c',
      'user.email=test@example.com',
      'commit',
      '--allow-empty',
      '-m',
      'chore: initialize fixture',
    ]);

    for (const tag of tags) {
      git(directory, ['tag', tag]);
    }

    const result = spawnSync('bash', [script, ...args], { cwd: directory, encoding: 'utf8' });

    return {
      status: result.status ?? 1,
      output: `${result.stdout ?? ''}${result.stderr ?? ''}`,
    };
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
};

describe('Release bootstrap check', () => {
  it('fails when release-as is set and a v* tag already exists', () => {
    const result = runBootstrap({ releaseAs: '1.0.0', tags: ['v1.0.0'] });

    expect(result.status).toBe(1);
    expect(result.output).toContain('release-as');
    expect(result.output).toContain('v1.0.0');
  });

  it('fails in tagging mode for the same forgotten cleanup', () => {
    const result = runBootstrap({ releaseAs: '1.0.0', tags: ['v1.0.0'], args: ['--tagging'] });

    expect(result.status).toBe(1);
    expect(result.output).toContain('release-as');
  });

  it('passes once release-as is removed after the first release', () => {
    const result = runBootstrap({ releaseAs: null, tags: ['v1.0.0'] });

    expect(result.status).toBe(0);
  });

  it('passes while release-as is set but no v* tag exists', () => {
    const result = runBootstrap({ releaseAs: '1.0.0', tags: [] });

    expect(result.status).toBe(0);
  });

  it('is wired to pull_request only, never push', () => {
    const workflow = readFileSync(join(repoRoot, '.github/workflows/ci.yml'), 'utf8');
    const jobStart = workflow.indexOf('release-bootstrap:');

    expect(jobStart).toBeGreaterThanOrEqual(0);

    const job = workflow.slice(jobStart);
    expect(job).toContain('name: Release bootstrap check');
    expect(job).toContain("github.event_name == 'pull_request'");
    expect(job).not.toContain('push');
  });
});
