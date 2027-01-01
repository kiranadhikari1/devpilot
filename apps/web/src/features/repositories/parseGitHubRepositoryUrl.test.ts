import { describe, expect, it } from 'vitest';
import { parseGitHubRepositoryUrl } from './parseGitHubRepositoryUrl';

describe('parseGitHubRepositoryUrl', () => {
  it('accepts a GitHub URL without a scheme and normalizes a clone suffix', () => {
    expect(parseGitHubRepositoryUrl(' github.com/OctoCat/Hello-World.git ')).toEqual({
      ok: true,
      value: {
        id: 'https://github.com/octocat/hello-world',
        owner: 'OctoCat',
        name: 'Hello-World',
        url: 'https://github.com/OctoCat/Hello-World',
      },
    });
  });

  it('rejects non-GitHub hosts', () => {
    expect(parseGitHubRepositoryUrl('https://example.com/octocat/repo')).toMatchObject({
      ok: false,
      message: 'Use a URL from github.com.',
    });
  });

  it('rejects HTTP links', () => {
    expect(parseGitHubRepositoryUrl('http://github.com/octocat/repo')).toMatchObject({
      ok: false,
      message: 'Use an HTTPS GitHub URL.',
    });
  });

  it('rejects repository subpaths and query strings', () => {
    expect(parseGitHubRepositoryUrl('https://github.com/octocat/repo/tree/main').ok).toBe(false);
    expect(parseGitHubRepositoryUrl('https://github.com/octocat/repo?tab=readme').ok).toBe(false);
  });

  it('rejects URL user information so credential-bearing URLs are not accepted', () => {
    expect(parseGitHubRepositoryUrl('https://token@github.com/octocat/repo')).toMatchObject({
      ok: false,
      message: 'Use a URL from github.com.',
    });
  });
});
