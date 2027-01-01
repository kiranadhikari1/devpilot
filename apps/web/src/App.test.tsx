import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App';

describe('DevPilot local UI foundation', () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('starts on the local-only overview without repository previews', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /your codebase, understood/i })).toBeInTheDocument();
    expect(screen.getByText('No repository links in this tab')).toBeInTheDocument();
    expect(screen.getByText('No services connected')).toBeInTheDocument();
  });

  it('keeps chat mock-only, disabled, and unable to make a network request', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    render(<App />);

    await user.click(screen.getAllByRole('button', { name: 'AI chat' })[0]);

    expect(screen.getByText('Illustrative chat preview')).toBeInTheDocument();
    expect(screen.getByText(/Example citation.*not a real result/)).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Question composer' })).toBeDisabled();
    expect(screen.getByRole('button', { name: /send/i })).toBeDisabled();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('adds a locally parsed repository preview and does not contact GitHub', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    render(<App />);

    await user.click(screen.getAllByRole('button', { name: 'Add Repository' })[0]);
    await user.type(screen.getByRole('textbox', { name: 'GitHub repository URL' }), 'github.com/octocat/Hello-World.git');
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Add Repository' }));

    expect(screen.getByRole('heading', { name: 'Hello-World' })).toBeInTheDocument();
    expect(screen.getByText(/Owned by/)).toBeInTheDocument();
    expect(screen.getByText('https://github.com/octocat/Hello-World')).toBeInTheDocument();
    expect(screen.getByText('GitHub description has not been fetched.')).toBeInTheDocument();
    expect(screen.getByText('Not fetched')).toBeInTheDocument();
    expect(screen.getByText('Not Indexed')).toBeInTheDocument();
    expect(screen.getByText(/Added/)).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('detects canonical duplicates without adding another card', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getAllByRole('button', { name: 'Add Repository' })[0]);
    await user.type(screen.getByRole('textbox', { name: 'GitHub repository URL' }), 'https://github.com/octocat/repo');
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Add Repository' }));

    await user.click(screen.getAllByRole('button', { name: 'Add Repository' })[0]);
    await user.type(screen.getByRole('textbox', { name: 'GitHub repository URL' }), 'https://www.github.com/Octocat/repo.git');
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Add Repository' }));

    expect(screen.getByRole('alert')).toHaveTextContent('already in this tab');
    await user.click(screen.getByRole('button', { name: 'Close dialog' }));
    expect(screen.getAllByRole('heading', { name: 'repo' })).toHaveLength(1);
  });

  it('removes a repository preview from the dashboard', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getAllByRole('button', { name: 'Add Repository' })[0]);
    await user.type(screen.getByRole('textbox', { name: 'GitHub repository URL' }), 'https://github.com/octocat/repo');
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Add Repository' }));

    await user.click(screen.getByRole('button', { name: 'Remove octocat/repo from this preview' }));

    expect(screen.queryByRole('heading', { name: 'repo' })).not.toBeInTheDocument();
    expect(screen.getByText('No repository links in this tab')).toBeInTheDocument();
  });
});
