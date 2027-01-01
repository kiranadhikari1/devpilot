import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App';

describe('DevPilot local UI foundation', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('starts on the local-only overview without connected repository data', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /your codebase, understood/i })).toBeInTheDocument();
    expect(screen.getByText('No repository connected')).toBeInTheDocument();
    expect(screen.getByText('No services connected')).toBeInTheDocument();
  });

  it('shows an explicitly labeled mock chat with disabled submission and no network request', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    render(<App />);

    await user.click(screen.getAllByRole('button', { name: 'AI chat' })[0]);

    expect(screen.getByText('Illustrative chat preview')).toBeInTheDocument();
    expect(screen.getByText('Example citation · not a real result')).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Question composer' })).toBeDisabled();
    expect(screen.getByRole('button', { name: /send/i })).toBeDisabled();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('keeps repository connection unavailable in the local skeleton', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getAllByRole('button', { name: 'Repositories' })[0]);

    expect(screen.getByRole('heading', { name: 'Repositories.' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add a repository/i })).toBeDisabled();
  });
});
