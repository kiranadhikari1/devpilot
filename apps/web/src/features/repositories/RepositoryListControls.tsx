import { Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type RepositoryFilter = 'all' | 'with-details' | 'without-details';
export type RepositorySort = 'recent' | 'name' | 'owner';

type RepositoryListControlsProps = {
  query: string;
  filter: RepositoryFilter;
  sort: RepositorySort;
  onQueryChange: (query: string) => void;
  onFilterChange: (filter: RepositoryFilter) => void;
  onSortChange: (sort: RepositorySort) => void;
};

export function RepositoryListControls({
  query,
  filter,
  sort,
  onQueryChange,
  onFilterChange,
  onSortChange,
}: RepositoryListControlsProps) {
  return (
    <div className="repository-controls">
      <label className="repository-search">
        <Search aria-hidden="true" className="size-4" />
        <span className="sr-only">Search repositories</span>
        <input
          type="search"
          value={query}
          placeholder="Search name, owner, or URL"
          onChange={(event) => onQueryChange(event.target.value)}
        />
        {query && (
          <Button variant="ghost" size="icon" aria-label="Clear repository search" onClick={() => onQueryChange('')}>
            <X aria-hidden="true" className="size-3.5" />
          </Button>
        )}
      </label>

      <label className="repository-select-label">
        <span>Details</span>
        <select aria-label="Filter repositories by user-provided details" value={filter} onChange={(event) => onFilterChange(event.target.value as RepositoryFilter)}>
          <option value="all">All previews</option>
          <option value="with-details">With your details</option>
          <option value="without-details">No details added</option>
        </select>
      </label>

      <label className="repository-select-label">
        <span>Sort</span>
        <select aria-label="Sort repositories" value={sort} onChange={(event) => onSortChange(event.target.value as RepositorySort)}>
          <option value="recent">Recently added</option>
          <option value="name">Name: A to Z</option>
          <option value="owner">Owner: A to Z</option>
        </select>
      </label>
    </div>
  );
}
