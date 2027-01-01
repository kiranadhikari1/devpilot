import { useState, type FormEvent } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowUpRight, LockKeyhole, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { AddRepositoryResult } from './repositoryTypes';

type AddRepositoryDialogProps = {
  open: boolean;
  onClose: () => void;
  onAdd: (url: string) => AddRepositoryResult;
};

export function AddRepositoryDialog({ open, onClose, onAdd }: AddRepositoryDialogProps) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  function closeDialog() {
    setUrl('');
    setError('');
    onClose();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = onAdd(url);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    closeDialog();
  }

  return (
    <Dialog.Root open={open} onOpenChange={(nextOpen) => !nextOpen && closeDialog()}>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-backdrop" />
        <Dialog.Content className="repository-dialog">
          <div className="dialog-header">
            <div className="dialog-mark"><ArrowUpRight aria-hidden="true" className="size-5" /></div>
            <Dialog.Close asChild>
              <Button type="button" variant="ghost" size="icon" className="dialog-close" aria-label="Close dialog"><X className="size-4" /></Button>
            </Dialog.Close>
          </div>
          <p className="dialog-eyebrow">LOCAL PREVIEW</p>
          <Dialog.Title className="dialog-title">Add a repository</Dialog.Title>
          <Dialog.Description className="dialog-description">Add a GitHub link to see how a repository card will look in your workspace.</Dialog.Description>
          <form className="repository-form" onSubmit={handleSubmit}>
            <label htmlFor="repository-url">GitHub repository URL</label>
            <input
              id="repository-url"
              name="repositoryUrl"
              type="text"
              inputMode="url"
              autoComplete="off"
              spellCheck={false}
              placeholder="https://github.com/owner/repository"
              value={url}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'repository-url-error' : undefined}
              onChange={(event) => {
                setUrl(event.target.value);
                setError('');
              }}
            />
            {error && <p className="dialog-error" id="repository-url-error" role="alert">{error}</p>}
            <p className="dialog-note"><LockKeyhole aria-hidden="true" className="size-3.5" /> URL format is checked in this tab. GitHub is not contacted, and repository visibility or metadata is not verified.</p>
            <div className="dialog-actions">
              <Dialog.Close asChild>
                <Button type="button" variant="secondary">Cancel</Button>
              </Dialog.Close>
              <Button type="submit" disabled={!url.trim()}>Add Repository <ArrowUpRight aria-hidden="true" className="size-3.5" /></Button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
