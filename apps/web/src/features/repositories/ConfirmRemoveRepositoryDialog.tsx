import * as Dialog from '@radix-ui/react-dialog';
import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

type ConfirmRemoveRepositoryDialogProps = {
  open: boolean;
  repositoryLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
};

export function ConfirmRemoveRepositoryDialog({
  open,
  repositoryLabel,
  onCancel,
  onConfirm,
}: ConfirmRemoveRepositoryDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={(nextOpen) => !nextOpen && onCancel()}>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-backdrop" />
        <Dialog.Content className="repository-dialog confirm-remove-dialog">
          <div className="dialog-mark danger-mark"><AlertTriangle aria-hidden="true" className="size-5" /></div>
          <p className="dialog-eyebrow">LOCAL PREVIEW ONLY</p>
          <Dialog.Title className="dialog-title">Remove this preview?</Dialog.Title>
          <Dialog.Description className="dialog-description">
            Remove <strong>{repositoryLabel}</strong> and any notes you added from this tab? This does not change anything on GitHub.
          </Dialog.Description>
          <div className="dialog-actions">
            <Dialog.Close asChild><Button type="button" variant="secondary">Keep preview</Button></Dialog.Close>
            <Button type="button" variant="destructive" onClick={onConfirm}>Remove preview</Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
