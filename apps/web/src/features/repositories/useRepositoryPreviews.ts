import { useCallback, useReducer } from 'react';
import { parseGitHubRepositoryUrl } from './parseGitHubRepositoryUrl';
import type { AddRepositoryResult, RepositoryDetailsInput, RepositoryPreview } from './repositoryTypes';

type Action =
  | { type: 'add'; repository: RepositoryPreview }
  | { type: 'update-details'; id: string; details: RepositoryDetailsInput }
  | { type: 'remove'; id: string };

function reducer(state: RepositoryPreview[], action: Action): RepositoryPreview[] {
  switch (action.type) {
    case 'add':
      return [action.repository, ...state];
    case 'update-details':
      return state.map((repository) =>
        repository.id === action.id ? { ...repository, ...action.details } : repository,
      );
    case 'remove':
      return state.filter((repository) => repository.id !== action.id);
  }
}

/** Tab-scoped UI state. Replace this hook's implementation when a real repository API is designed. */
export function useRepositoryPreviews() {
  const [repositories, dispatch] = useReducer(reducer, []);

  const addRepository = useCallback(
    (input: string): AddRepositoryResult => {
      const parsed = parseGitHubRepositoryUrl(input);
      if (!parsed.ok) return { ok: false, message: parsed.message };
      if (repositories.some((repository) => repository.id === parsed.value.id)) {
        return { ok: false, message: "That repository is already in this tab's preview." };
      }

      const repository: RepositoryPreview = {
        ...parsed.value,
        addedAt: new Date().toISOString(),
        description: '',
        language: '',
      };
      dispatch({ type: 'add', repository });
      return { ok: true, repository };
    },
    [repositories],
  );

  const updateRepositoryDetails = useCallback((id: string, details: RepositoryDetailsInput) => {
    dispatch({ type: 'update-details', id, details });
  }, []);

  const removeRepository = useCallback((id: string) => {
    dispatch({ type: 'remove', id });
  }, []);

  return { repositories, addRepository, updateRepositoryDetails, removeRepository };
}
