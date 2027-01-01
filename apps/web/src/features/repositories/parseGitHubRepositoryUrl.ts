export type ParsedGitHubRepositoryUrl = {
  id: string;
  owner: string;
  name: string;
  url: string;
};

export type GitHubRepositoryUrlResult =
  | { ok: true; value: ParsedGitHubRepositoryUrl }
  | { ok: false; message: string };

const ownerPattern = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/;
const repositoryPattern = /^[A-Za-z0-9._-]{1,100}$/;

/** Parse a GitHub repository URL locally. This function never performs a network request. */
export function parseGitHubRepositoryUrl(input: string): GitHubRepositoryUrlResult {
  const trimmed = input.trim();
  if (!trimmed) return { ok: false, message: 'Enter a GitHub repository URL.' };
  if (trimmed.length > 2048) return { ok: false, message: 'That URL is too long.' };

  const hasScheme = /^[A-Za-z][A-Za-z\d+.-]*:/.test(trimmed);
  let url: URL;
  try {
    url = new URL(hasScheme ? trimmed : `https://${trimmed}`);
  } catch {
    return { ok: false, message: 'Enter a valid GitHub repository URL.' };
  }

  if (url.protocol !== 'https:') {
    return { ok: false, message: 'Use an HTTPS GitHub URL.' };
  }

  const hostname = url.hostname.toLowerCase();
  if ((hostname !== 'github.com' && hostname !== 'www.github.com') || url.username || url.password || url.port) {
    return { ok: false, message: 'Use a URL from github.com.' };
  }

  if (url.search || url.hash) {
    return { ok: false, message: 'Paste the repository URL without query parameters or a fragment.' };
  }

  let segments: string[];
  try {
    segments = url.pathname.split('/').filter(Boolean).map((segment) => decodeURIComponent(segment));
  } catch {
    return { ok: false, message: 'That GitHub URL contains invalid encoding.' };
  }

  if (segments.length !== 2) {
    return { ok: false, message: 'Use a repository URL in the form github.com/owner/repository.' };
  }

  const [owner, rawName] = segments;
  const name = rawName.replace(/\.git$/i, '');

  if (!ownerPattern.test(owner) || owner.includes('--')) {
    return { ok: false, message: 'The owner name in that URL is not valid.' };
  }
  if (!repositoryPattern.test(name) || name === '.' || name === '..' || name.startsWith('.') || name.endsWith('.')) {
    return { ok: false, message: 'The repository name in that URL is not valid.' };
  }
  if (owner.includes('/') || name.includes('/')) {
    return { ok: false, message: 'Use a repository URL in the form github.com/owner/repository.' };
  }

  const canonicalUrl = `https://github.com/${owner}/${name}`;
  return {
    ok: true,
    value: {
      id: canonicalUrl.toLowerCase(),
      owner,
      name,
      url: canonicalUrl,
    },
  };
}
