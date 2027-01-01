import { useState, type ReactNode } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Bot,
  Boxes,
  Check,
  ChevronRight,
  CircleHelp,
  Code2,
  FileCode2,
  FolderGit2,
  Gauge,
  GitBranch,
  LockKeyhole,
  MessageSquareText,
  MoreHorizontal,
  Plus,
  Settings2,
  ShieldCheck,
  Sparkles,
  SquareArrowOutUpRight,
  Workflow,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockChatPreview } from '@/features/chat/mockChatPreview';
import { AddRepositoryDialog } from '@/features/repositories/AddRepositoryDialog';
import { parseGitHubRepositoryUrl } from '@/features/repositories/parseGitHubRepositoryUrl';
import { RepositoryPreviewCard } from '@/features/repositories/RepositoryPreviewCard';
import type { AddRepositoryResult, RepositoryPreview } from '@/features/repositories/repositoryTypes';

type Page = 'overview' | 'repositories' | 'chat' | 'settings';

const navigation: { id: Page; label: string; icon: typeof Gauge; hint?: string }[] = [
  { id: 'overview', label: 'Overview', icon: Gauge },
  { id: 'repositories', label: 'Repositories', icon: FolderGit2, hint: 'Preview' },
  { id: 'chat', label: 'AI chat', icon: MessageSquareText, hint: 'Preview' },
  { id: 'settings', label: 'Settings', icon: Settings2 },
];

const pageLabels: Record<Page, string> = {
  overview: 'Overview',
  repositories: 'Repositories',
  chat: 'AI chat',
  settings: 'Settings',
};

export default function App() {
  const [page, setPage] = useState<Page>('overview');
  const [repositories, setRepositories] = useState<RepositoryPreview[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  function addRepository(input: string): AddRepositoryResult {
    const parsed = parseGitHubRepositoryUrl(input);
    if (!parsed.ok) return { ok: false, message: parsed.message };
    if (repositories.some((repository) => repository.id === parsed.value.id)) {
      return { ok: false, message: "That repository is already in this tab's preview." };
    }

    const repository = { ...parsed.value, addedAt: new Date().toISOString() };
    setRepositories((current) => [repository, ...current]);
    return { ok: true, repository };
  }

  function removeRepository(id: string) {
    setRepositories((current) => current.filter((repository) => repository.id !== id));
  }

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Primary navigation">
        <Brand />
        <div className="workspace-switcher">
          <div className="workspace-avatar">L</div>
          <div className="min-w-0 flex-1">
            <p className="workspace-name">Local workspace</p>
            <p className="workspace-meta">Personal preview</p>
          </div>
          <MoreHorizontal aria-hidden="true" className="size-4 text-muted-foreground" />
        </div>
        <Navigation activePage={page} onNavigate={setPage} />
        <div className="sidebar-bottom">
          <div className="local-status">
            <span className="status-dot" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-foreground">Local UI only</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">No services connected</p>
            </div>
          </div>
          <button className="sidebar-help" type="button" disabled>
            <CircleHelp aria-hidden="true" className="size-4" />
            <span>Help center</span>
            <span className="soon-label">Soon</span>
          </button>
        </div>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <div className="breadcrumbs" aria-label="Current page">
            <span className="breadcrumb-home">DevPilot</span>
            <ChevronRight aria-hidden="true" className="size-3.5 text-muted-foreground/60" />
            <span className="breadcrumb-current">{pageLabels[page]}</span>
          </div>
          <div className="topbar-actions">
            <Button variant="secondary" size="sm" className="local-only-button" disabled>
              <LockKeyhole aria-hidden="true" className="size-3.5" />
              Local only
            </Button>
            <div className="profile-mark" aria-label="Local preview profile">D</div>
          </div>
        </header>

        <main className="page-content">
          {page === 'overview' && <Dashboard repositories={repositories} onNavigate={setPage} onAddRepository={() => setIsAddDialogOpen(true)} onRemoveRepository={removeRepository} />}
          {page === 'repositories' && <RepositoriesPage repositories={repositories} onAddRepository={() => setIsAddDialogOpen(true)} onRemoveRepository={removeRepository} />}
          {page === 'chat' && <ChatPage />}
          {page === 'settings' && <SettingsPage />}
        </main>
      </div>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        {navigation.map((item) => (
          <NavItem key={item.id} item={item} activePage={page} onNavigate={setPage} compact />
        ))}
      </nav>
      <AddRepositoryDialog open={isAddDialogOpen} onClose={() => setIsAddDialogOpen(false)} onAdd={addRepository} />
    </div>
  );
}

function Brand() {
  return (
    <div className="brand-lockup">
      <div className="brand-icon" aria-hidden="true"><Code2 className="size-5" strokeWidth={2.2} /></div>
      <span className="brand-word">devpilot<span className="brand-period">.</span></span>
    </div>
  );
}

function Navigation({ activePage, onNavigate }: { activePage: Page; onNavigate: (page: Page) => void }) {
  return (
    <div className="navigation-wrap">
      <p className="nav-caption">WORKSPACE</p>
      <nav className="primary-nav" aria-label="Workspace">
        {navigation.map((item) => (
          <NavItem key={item.id} item={item} activePage={activePage} onNavigate={onNavigate} />
        ))}
      </nav>
    </div>
  );
}

function NavItem({
  item,
  activePage,
  onNavigate,
  compact = false,
}: {
  item: (typeof navigation)[number];
  activePage: Page;
  onNavigate: (page: Page) => void;
  compact?: boolean;
}) {
  const active = activePage === item.id;
  const Icon = item.icon;
  return (
    <button
      type="button"
      className={`${compact ? 'mobile-nav-item' : 'nav-item'} ${active ? 'is-active' : ''}`}
      onClick={() => onNavigate(item.id)}
      aria-label={item.label}
      aria-current={active ? 'page' : undefined}
    >
      <Icon aria-hidden="true" className="size-[17px] shrink-0" strokeWidth={1.8} />
      <span>{item.label}</span>
      {!compact && item.hint && <span className="nav-hint">{item.hint}</span>}
    </button>
  );
}

function Dashboard({
  repositories,
  onNavigate,
  onAddRepository,
  onRemoveRepository,
}: {
  repositories: RepositoryPreview[];
  onNavigate: (page: Page) => void;
  onAddRepository: () => void;
  onRemoveRepository: (id: string) => void;
}) {
  return (
    <div className="page-stack">
      <div className="page-heading-row">
        <div>
          <p className="eyebrow">MONDAY, JANUARY 1</p>
          <h1 className="page-title">Your codebase, understood<span className="title-dot">.</span></h1>
          <p className="page-subtitle">A calm place to get oriented in the projects you build.</p>
        </div>
        <Badge tone="accent" className="milestone-badge"><span className="accent-dot" /> UI foundation</Badge>
      </div>

      <section className="stat-grid" aria-label="Workspace overview">
        <StatCard icon={FolderGit2} label="Repository previews" value={String(repositories.length)} detail="URL previews in this tab" accent="violet" />
        <StatCard icon={FileCode2} label="Files indexed" value="0" detail="No files have been fetched" accent="blue" />
        <StatCard icon={MessageSquareText} label="Conversations" value="—" detail="Chat is a UI preview" accent="green" />
      </section>

      <div className="dashboard-grid">
        <Card className="workspace-card">
          <CardHeader className="workspace-card-header">
            <div>
              <div className="card-overline"><Boxes aria-hidden="true" className="size-3.5" /> YOUR WORKSPACE</div>
              <CardTitle className="workspace-card-title">A clear view starts here</CardTitle>
              <CardDescription>Preview repository links in this tab. GitHub details are not fetched.</CardDescription>
            </div>
            <Button variant="secondary" onClick={onAddRepository}>
              <Plus aria-hidden="true" className="size-4" /> Add Repository
            </Button>
          </CardHeader>
          <CardContent>
            {repositories.length === 0 ? (
              <div className="workspace-empty">
                <div className="empty-icon"><FolderGit2 aria-hidden="true" className="size-5" /></div>
                <h3>No repository links in this tab</h3>
                <p>Add a GitHub URL to preview its card. No GitHub request will be made.</p>
                <Button variant="ghost" size="sm" onClick={() => onNavigate('repositories')}>
                  View repository area <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </Button>
              </div>
            ) : (
              <div className="repository-preview-list">
                {repositories.map((repository) => <RepositoryPreviewCard key={repository.id} repository={repository} onRemove={onRemoveRepository} />)}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="next-card">
          <CardHeader>
            <div className="card-overline"><Workflow aria-hidden="true" className="size-3.5" /> PRODUCT ROADMAP</div>
            <CardTitle className="next-card-title">A thoughtful path forward</CardTitle>
            <CardDescription>Each layer gets designed before it gets connected.</CardDescription>
          </CardHeader>
          <CardContent className="roadmap-list">
            <RoadmapStep number="01" label="Frontend foundation" state="Current" current />
            <RoadmapStep number="02" label="Repository access" state="Next" />
            <RoadmapStep number="03" label="Backend and storage" state="Later" />
            <RoadmapStep number="04" label="Provider and BYOK design" state="Undecided" last />
          </CardContent>
        </Card>
      </div>

      <div className="bottom-grid">
        <Card className="recent-card">
          <CardHeader className="compact-card-header">
            <div>
              <CardTitle>Recent activity</CardTitle>
              <CardDescription>There is nothing to show yet.</CardDescription>
            </div>
            <Button variant="ghost" size="icon" disabled aria-label="More activity options"><MoreHorizontal className="size-4" /></Button>
          </CardHeader>
          <CardContent><div className="activity-empty"><span className="activity-line" />Indexing and chat activity are not implemented yet.</div></CardContent>
        </Card>
        <Card className="guardrail-card">
          <CardContent className="guardrail-content">
            <div className="guardrail-icon"><ShieldCheck aria-hidden="true" className="size-4" /></div>
            <div><p className="guardrail-title">Private by default</p><p className="guardrail-copy">No credentials, provider calls, or data leave this UI.</p></div>
            <Badge>Local</Badge>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  detail,
  accent,
}: {
  icon: typeof Gauge;
  label: string;
  value: string;
  detail: string;
  accent: 'violet' | 'blue' | 'green';
}) {
  return (
    <Card className="stat-card">
      <CardContent className="stat-card-content">
        <div className="stat-topline"><span className={`stat-icon ${accent}`}><Icon aria-hidden="true" className="size-4" /></span><span className="stat-trend"><ArrowDownRight aria-hidden="true" className="size-3.5" /> No data</span></div>
        <div className="stat-main"><span className="stat-value">{value}</span><span className="stat-label">{label}</span></div>
        <p className="stat-detail">{detail}</p>
      </CardContent>
    </Card>
  );
}

function RoadmapStep({ number, label, state, current = false, last = false }: { number: string; label: string; state: string; current?: boolean; last?: boolean }) {
  return (
    <div className={`roadmap-step ${last ? 'is-last' : ''}`}>
      <span className={`roadmap-number ${current ? 'is-current' : ''}`}>{current ? <Check aria-hidden="true" className="size-3.5" /> : number}</span>
      <span className="roadmap-label">{label}</span>
      <span className={`roadmap-state ${current ? 'current' : ''}`}>{state}</span>
    </div>
  );
}

function RepositoriesPage({
  repositories,
  onAddRepository,
  onRemoveRepository,
}: {
  repositories: RepositoryPreview[];
  onAddRepository: () => void;
  onRemoveRepository: (id: string) => void;
}) {
  return (
    <div className="page-stack subpage-stack">
      <PageHeading eyebrow="YOUR CODEBASES" title="Repositories" subtitle="Add GitHub URLs to a temporary local preview.">
        <Button onClick={onAddRepository}><Plus aria-hidden="true" className="size-4" /> Add Repository</Button>
      </PageHeading>
      {repositories.length === 0 ? (
        <Card className="large-empty-card">
          <CardContent className="large-empty-content">
            <div className="empty-orbit"><GitBranch aria-hidden="true" className="size-6" /></div>
            <Badge tone="neutral">Frontend preview</Badge>
            <h2>No repository links yet</h2>
            <p>Add a GitHub URL to see a temporary card. Only its owner and repository name are read from the URL.</p>
            <Button onClick={onAddRepository}><Plus aria-hidden="true" className="size-4" /> Add Repository</Button>
            <span className="fine-print">No GitHub request, metadata lookup, or indexing job will run.</span>
          </CardContent>
        </Card>
      ) : (
        <section className="repository-page-list" aria-label="Repository URL previews">
          <div className="repository-list-note"><LockKeyhole aria-hidden="true" className="size-3.5" /><span>These URLs exist only in this tab and will be cleared when you refresh.</span><Badge>{repositories.length} {repositories.length === 1 ? 'preview' : 'previews'}</Badge></div>
          <div className="repository-preview-list">
            {repositories.map((repository) => <RepositoryPreviewCard key={repository.id} repository={repository} onRemove={onRemoveRepository} />)}
          </div>
        </section>
      )}
    </div>
  );
}

function ChatPage() {
  return (
    <div className="page-stack subpage-stack">
      <PageHeading eyebrow="CODEBASE CHAT" title="Ask with context" subtitle="A future conversation space for questions grounded in your source code.">
        <Badge tone="neutral"><Sparkles aria-hidden="true" className="size-3" /> Coming soon</Badge>
      </PageHeading>
      <div className="chat-layout">
        <Card className="conversation-sidebar">
          <CardHeader className="conversation-heading">
            <div><CardTitle>Conversations</CardTitle><CardDescription>Saved chats will appear here.</CardDescription></div>
            <Button variant="secondary" size="icon" disabled aria-label="Create conversation"><Plus className="size-4" /></Button>
          </CardHeader>
          <CardContent><div className="conversation-empty"><MessageSquareText aria-hidden="true" className="size-4" /><span>No conversations yet</span></div></CardContent>
        </Card>
        <Card className="chat-panel">
          <div className="mock-notice"><div className="mock-notice-icon"><Sparkles aria-hidden="true" className="size-4" /></div><div><strong>Illustrative chat preview</strong><span>Mock content only. No repository was indexed and no AI provider is connected.</span></div><Badge>Mock</Badge></div>
          <div className="chat-thread">
            <div className="chat-repo-context"><span className="context-mark"><Code2 aria-hidden="true" className="size-3.5" /></span><span>Repository context</span><Badge tone="quiet">Not connected</Badge></div>
            <div className="chat-message user-message"><div className="message-avatar user-avatar">Y</div><div className="message-body"><span className="message-author">You <span>· example prompt</span></span><p>{mockChatPreview.question}</p></div></div>
            <div className="chat-message assistant-message"><div className="message-avatar assistant-avatar"><Bot aria-hidden="true" className="size-4" /></div><div className="message-body"><span className="message-author">DevPilot <span>· example response</span></span><p>{mockChatPreview.answer}</p><div className="source-preview"><div className="source-preview-heading"><FileCode2 aria-hidden="true" className="size-3.5" /><span>Example citation · not a real result</span></div><div className="source-preview-path"><code>{mockChatPreview.source.path}</code><span>Lines {mockChatPreview.source.lines}</span><SquareArrowOutUpRight aria-hidden="true" className="size-3" /></div></div></div></div>
          </div>
          <div className="composer-wrap">
            <label className="sr-only" htmlFor="chat-question">Question composer</label>
            <textarea id="chat-question" className="chat-composer" placeholder="Ask about this codebase…" disabled aria-describedby="chat-composer-status" />
            <div className="composer-footer"><span id="chat-composer-status"><LockKeyhole aria-hidden="true" className="size-3" /> Chat is not connected</span><Button disabled title="AI chat is a visual preview only">Send <ArrowUpRight aria-hidden="true" className="size-3.5" /></Button></div>
          </div>
          <p className="chat-disclaimer">AI responses and source citations are not implemented. This sample cannot be submitted or regenerated.</p>
        </Card>
      </div>
    </div>
  );
}

function SettingsPage() {
  return (
    <div className="page-stack subpage-stack">
      <PageHeading eyebrow="PREFERENCES" title="Settings" subtitle="Account and provider settings will be designed with the backend." />
      <div className="settings-grid">
        <Card><CardHeader><CardTitle>Privacy and security</CardTitle><CardDescription>This local UI does not store personal data or credentials.</CardDescription></CardHeader><CardContent className="settings-list"><SettingsRow icon={ShieldCheck} title="Local preview" detail="All current content lives in the frontend." /><SettingsRow icon={LockKeyhole} title="Credentials" detail="No API keys are requested or stored." /></CardContent></Card>
        <Card><CardHeader><CardTitle>AI provider</CardTitle><CardDescription>Provider architecture and BYOK support have not been selected.</CardDescription></CardHeader><CardContent><div className="provider-placeholder"><Sparkles aria-hidden="true" className="size-4" /><span>Provider selection is intentionally deferred.</span><Badge>Not configured</Badge></div></CardContent></Card>
      </div>
    </div>
  );
}

function SettingsRow({ icon: Icon, title, detail }: { icon: typeof ShieldCheck; title: string; detail: string }) {
  return <div className="settings-row"><span className="settings-row-icon"><Icon aria-hidden="true" className="size-4" /></span><div><p>{title}</p><span>{detail}</span></div><Check aria-hidden="true" className="size-4 text-emerald-400" /></div>;
}

function PageHeading({ eyebrow, title, subtitle, children }: { eyebrow: string; title: string; subtitle: string; children?: ReactNode }) {
  return <div className="page-heading-row"><div><p className="eyebrow">{eyebrow}</p><h1 className="page-title">{title}<span className="title-dot">.</span></h1><p className="page-subtitle">{subtitle}</p></div>{children}</div>;
}
