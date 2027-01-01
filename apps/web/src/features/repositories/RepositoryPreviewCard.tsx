import { CalendarDays, Code2, ExternalLink, FolderGit2, MoreHorizontal } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { RepositoryPreview } from './repositoryTypes';

type RepositoryPreviewCardProps = {
  repository: RepositoryPreview;
  onOpenDetails: (id: string) => void;
  onRemove: (id: string) => void;
};

const dateFormatter = new Intl.DateTimeFormat(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

export function RepositoryPreviewCard({ repository, onOpenDetails, onRemove }: RepositoryPreviewCardProps) {
  const hasDescription = Boolean(repository.description.trim());
  const hasLanguage = Boolean(repository.language.trim());

  return (
    <article className="repository-preview-card">
      <div className="repository-card-top">
        <div className="repository-identity">
          <span className="repository-icon"><FolderGit2 aria-hidden="true" className="size-4" /></span>
          <div className="repository-title-block">
            <h3>{repository.name}</h3>
            <p>Owner: <span>{repository.owner}</span></p>
          </div>
        </div>
        <div className="repository-card-actions">
          <Badge tone="neutral">URL preview</Badge>
          <Button variant="ghost" size="icon" onClick={() => onRemove(repository.id)} aria-label={`Remove ${repository.owner}/${repository.name} preview`} title="Remove this local preview">
            <MoreHorizontal aria-hidden="true" className="size-4" />
          </Button>
        </div>
      </div>

      <div className="repository-url-row">
        <ExternalLink aria-hidden="true" className="size-3.5" />
        <code>{repository.url}</code>
      </div>

      <div className="repository-placeholder-grid">
        <div className="repository-placeholder-field">
          <span>Description <Badge tone="quiet">{hasDescription ? 'user-provided' : 'placeholder'}</Badge></span>
          <p>{hasDescription ? repository.description : 'Not provided; GitHub metadata was not fetched.'}</p>
        </div>
        <div className="repository-placeholder-field">
          <span>Primary language <Badge tone="quiet">{hasLanguage ? 'user-provided' : 'placeholder'}</Badge></span>
          <p><Code2 aria-hidden="true" className="size-3.5" /> {hasLanguage ? repository.language : 'Not fetched'}</p>
        </div>
      </div>

      <div className="repository-card-footer">
        <span className="repository-added-date"><CalendarDays aria-hidden="true" className="size-3.5" /> Added {dateFormatter.format(new Date(repository.addedAt))}</span>
        <Badge tone="neutral"><span className="not-indexed-dot" /> Not Indexed</Badge>
      </div>
      <div className="repository-card-bottom">
        <span>Temporary preview; clears when this tab is refreshed</span>
        <Button variant="ghost" size="sm" onClick={() => onOpenDetails(repository.id)}>View details <MoreHorizontal aria-hidden="true" className="size-3.5" /></Button>
      </div>
    </article>
  );
}
