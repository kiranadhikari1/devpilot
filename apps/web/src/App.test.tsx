import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App';

async function addRepository(user: ReturnType<typeof userEvent.setup>, url: string) {
  await user.click(screen.getAllByRole('button', { name: 'Add Repository' })[0]);
  await user.type(screen.getByRole('textbox', { name: 'GitHub repository URL' }), url);
  await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Add Repository' }));
}

describe('DevPilot local UI foundation', () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('starts on a local-only overview without repository previews', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /your codebase, understood/i })).toBeInTheDocument();
    expect(screen.getByText('No repository links in this tab')).toBeInTheDocument();
    expect(screen.getByText('No services connected')).toBeInTheDocument();
  });

  it('keeps chat static and disabled while allowing selection of mock examples', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    render(<App />);
    await user.click(screen.getAllByRole('button', { name: 'AI chat' })[0]);
    expect(screen.getByText('Illustrative chat preview')).toBeInTheDocument();
    expect(screen.getByText(/Mock citation.*not a real result/)).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Question composer' })).toBeDisabled();
    expect(screen.getByRole('button', { name: /send/i })).toBeDisabled();
    await user.click(screen.getByRole('button', { name: /Locating an API entry point/ }));
    expect(screen.getByText('Which file might start an API server?')).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('adds a locally parsed repository preview and does not contact GitHub', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    render(<App />);
    await addRepository(user, 'github.com/octocat/Hello-World.git');
    expect(screen.getByRole('heading', { name: 'Hello-World' })).toBeInTheDocument();
    expect(screen.getByText('Owner:')).toBeInTheDocument();
    expect(screen.getByText('octocat')).toBeInTheDocument();
    expect(screen.getByText('https://github.com/octocat/Hello-World')).toBeInTheDocument();
    expect(screen.getByText(/GitHub metadata was not fetched/)).toBeInTheDocument();
    expect(screen.getByText('Not fetched')).toBeInTheDocument();
    expect(screen.getByText('Not Indexed')).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('detects canonical duplicates without adding a second card', async () => {
    const user = userEvent.setup();
    render(<App />);
    await addRepository(user, 'https://github.com/octocat/repo');
    await addRepository(user, 'https://www.github.com/Octocat/repo.git');
    expect(screen.getByRole('alert')).toHaveTextContent('already in this tab');
    await user.click(screen.getByRole('button', { name: 'Close dialog' }));
    expect(screen.getAllByRole('heading', { name: 'repo' })).toHaveLength(1);
  });

  it('supports local detail editing and repository search, filter, and sort', async () => {
    const user = userEvent.setup();
    render(<App />);
    await addRepository(user, 'https://github.com/octocat/zebra');
    await addRepository(user, 'https://github.com/ada/alpha');
    await user.click(screen.getAllByRole('button', { name: 'Repositories' })[0]);
    await user.selectOptions(screen.getByRole('combobox', { name: 'Sort repositories' }), 'name');
    const cards = screen.getAllByRole('article');
    expect(within(cards[0]).getByRole('heading', { name: 'alpha' })).toBeInTheDocument();
    await user.click(within(cards[0]).getByRole('button', { name: 'View details' }));
    await user.type(screen.getByPlaceholderText('Add your own short description (optional)'), 'A personal demo');
    await user.type(screen.getByPlaceholderText('Add a language if you know it (optional)'), 'TypeScript');
    await user.click(screen.getByRole('button', { name: 'Save details' }));
    expect(screen.getByRole('status')).toHaveTextContent('Saved in this tab.');
    await user.click(screen.getByRole('button', { name: 'Back to repositories' }));
    await user.selectOptions(screen.getByRole('combobox', { name: 'Filter repositories by user-provided details' }), 'with-details');
    expect(screen.getByRole('heading', { name: 'alpha' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'zebra' })).not.toBeInTheDocument();
    await user.type(screen.getByRole('searchbox', { name: 'Search repositories' }), 'no-match');
    expect(screen.getByText('No previews match these controls.')).toBeInTheDocument();
  });

  it('asks before removing and only removes the local preview after confirmation', async () => {
    const user = userEvent.setup();
    render(<App />);
    await addRepository(user, 'https://github.com/octocat/repo');
    await user.click(screen.getByRole('button', { name: 'Remove octocat/repo preview' }));
    expect(screen.getByRole('dialog')).toHaveTextContent('This does not change anything on GitHub.');
    await user.click(screen.getByRole('button', { name: 'Keep preview' }));
    expect(screen.getByRole('heading', { name: 'repo' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Remove octocat/repo preview' }));
    await user.click(screen.getByRole('button', { name: 'Remove preview' }));
    expect(screen.queryByRole('heading', { name: 'repo' })).not.toBeInTheDocument();
    expect(screen.getByText('No repository links in this tab')).toBeInTheDocument();
  });
});
