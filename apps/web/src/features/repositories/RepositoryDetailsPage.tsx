import { useState, type FormEvent } from 'react';
import { CalendarDays, Code2, FolderGit2, GitBranch, LockKeyhole, Save, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeading } from '@/components/PageHeading';
import type { RepositoryDetailsInput, RepositoryPreview } from './repositoryTypes';

type RepositoryDetailsPageProps = {
  repository: RepositoryPreview;
  onBack: () => void;
  onSave: (id: string, details: RepositoryDetailsInput) => void;
  onRequestRemove: (id: string) => void;
};

const dateFormatter = new Intl.DateTimeFormat(undefined, { year: 'numeric', month: 'long', day: 'numeric' });

export function RepositoryDetailsPage({ repository, onBack, onSave, onRequestRemove }: RepositoryDetailsPageProps) {
  const [description, setDescription] = useState(repository.description);
  const [language, setLanguage] = useState(repository.language);
  const [saved, setSaved] = useState(false);
  const dirty = description !== repository.description || language !== repository.language;

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave(repository.id, { description: description.trim(), language: language.trim() });
    setSaved(true);
  }

  return (
    <div className="page-stack subpage-stack">
      <PageHeading eyebrow="REPOSITORY URL PREVIEW" title={repository.name} subtitle="Only the URL you entered and details you add here are shown.">
        <Button variant="secondary" onClick={onBack}><GitBranch aria-hidden="true" className="size-4" /> Back to repositories</Button>
      </PageHeading>

      <Card>
        <CardHeader className="repository-details-header">
          <div className="repository-details-heading">
            <span className="repository-icon"><FolderGit2 aria-hidden="true" className="size-5" /></span>
            <div>
              <CardTitle>{repository.name}</CardTitle>
              <CardDescription>Owner: {repository.owner}</CardDescription>
            </div>
          </div>
          <Badge>URL parsed locally</Badge>
        </CardHeader>
        <CardContent className="repository-facts">
          <div className="repository-fact repository-fact-url">
            <span>GitHub URL</span>
            <code>{repository.url}</code>
          </div>
          <div className="repository-fact">
            <span>Date added</span>
            <p><CalendarDays aria-hidden="true" className="size-3.5" /> {dateFormatter.format(new Date(repository.addedAt))}</p>
          </div>
          <div className="repository-fact">
            <span>Indexing status</span>
            <p><span className="not-indexed-dot" /> Not Indexed</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Your repository notes</CardTitle>
          <CardDescription>Description and language below are entered by you. GitHub metadata has not been fetched.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="repository-details-form" onSubmit={handleSave}>
            <label>
              <span>Description <Badge tone="quiet">{description ? 'user-provided' : 'not provided'}</Badge></span>
              <textarea
                value={description}
                maxLength={500}
                rows={4}
                placeholder="Add your own short description (optional)"
                onChange={(event) => {
                  setDescription(event.target.value);
                  setSaved(false);
                }}
              />
              <small>{description.length}/500 characters; stored in this tab only</small>
            </label>
            <label>
              <span>Primary language <Badge tone="quiet">{language ? 'user-provided' : 'not provided'}</Badge></span>
              <input
                value={language}
                maxLength={60}
                placeholder="Add a language if you know it (optional)"
                onChange={(event) => {
                  setLanguage(event.target.value);
                  setSaved(false);
                }}
              />
            </label>
            <div className="repository-details-actions">
              <span className="details-save-status" role="status">{saved ? 'Saved in this tab.' : 'Nothing is sent or saved outside this tab.'}</span>
              <Button type="submit" disabled={!dirty}><Save aria-hidden="true" className="size-3.5" /> Save details</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="indexing-preview-card">
        <CardContent className="indexing-preview-content">
          <span className="indexing-preview-icon"><LockKeyhole aria-hidden="true" className="size-4" /></span>
          <div>
            <p>Indexing is not available yet</p>
            <span>No files have been fetched, and no indexing job has been started.</span>
          </div>
          <Button variant="secondary" disabled title="Indexing requires a backend and a separate security review"><Code2 aria-hidden="true" className="size-4" /> Index repository</Button>
        </CardContent>
      </Card>

      <div className="repository-detail-danger">
        <p>Remove this preview from the current tab.</p>
        <Button variant="ghost" onClick={() => onRequestRemove(repository.id)}><Trash2 aria-hidden="true" className="size-3.5" /> Remove preview</Button>
      </div>
    </div>
  );
}
