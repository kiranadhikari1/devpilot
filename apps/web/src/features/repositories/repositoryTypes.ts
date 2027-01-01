export interface RepositoryPreview {
  id: string;
  owner: string;
  name: string;
  url: string;
  addedAt: string;
}

export type AddRepositoryResult =
  | { ok: true; repository: RepositoryPreview }
  | { ok: false; message: string };
