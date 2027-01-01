export interface RepositoryPreview {
  id: string;
  owner: string;
  name: string;
  url: string;
  addedAt: string;
  description: string;
  language: string;
}

export type RepositoryDetailsInput = Pick<RepositoryPreview, 'description' | 'language'>;

export type AddRepositoryResult =
  | { ok: true; repository: RepositoryPreview }
  | { ok: false; message: string };
