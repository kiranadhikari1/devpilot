import { CalendarDays, Code2, ExternalLink, FolderGit2, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { RepositoryPreview } from './repositoryTypes';

type RepositoryPreviewCardProps = {
  repository: RepositoryPreview;
  onRemove: (id: string) => void;
};

const dateFormatter = new Intl.DateTimeFormat(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

export function RepositoryPreviewCard({ repository, onRemove }: RepositoryPreviewCardProps) {
  return (
    <article className="repository-preview-card">
      <div className="repository-card-top">
        <div className="repository-identity">
          <span className="repository-icon"><FolderGit2 aria-hidden="true" className="size-4" /></span>
          <div className="repository-title-block">
            <h3>{repository.name}</h3>
            <p>Owned by <span>{repository.owner}</span></p>
          </div>
        </div>
        <div className="repository-card-actions">
          <Badge tone="neutral">URL only</Badge>
          <Button variant="ghost" size="icon" onClick={() => onRemove(repository.id)} aria-label={`Remove ${repository.owner}/${repository.name} from this preview`} title="Remove from this tab's preview">
            <Trash2 aria-hidden="true" className="size-4" />
          </Button>
        </div>
      </div>

      <div className="repository-url-row">
        <ExternalLink aria-hidden="true" className="size-3.5" />
        <code>{repository.url}</code>
      </div>

      <div className="repository-placeholder-grid">
        <div className="repository-placeholder-field">
          <span>Description <Badge tone="quiet">placeholder</Badge></span>
          <p>GitHub description has not been fetched.</p>
        </div>
        <div className="repository-placeholder-field">
          <span>Primary language <Badge tone="quiet">placeholder</Badge></span>
          <p><Code2 aria-hidden="true" className="size-3.5" /> Not fetched</p>
        </div>
      </div>

      <div className="repository-card-footer">
        <span className="repository-added-date"><CalendarDays aria-hidden="true" className="size-3.5" /> Added {dateFormatter.format(new Date(repository.addedAt))}</span>
        <Badge tone="neutral"><span className="not-indexed-dot" /> Not Indexed</Badge>
      </div>
    </article>
  );
}
