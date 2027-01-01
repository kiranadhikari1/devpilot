export interface MockChatPreview {
  id: string;
  title: string;
  question: string;
  answer: string;
  source: {
    path: string;
    lines: string;
  };
}

export const mockChatPreviews: MockChatPreview[] = [
  {
    id: 'session-setup',
    title: 'Finding session setup',
    question: 'Where might a project configure its session cookie?',
    answer:
      'This is example copy to preview a cited answer. Once repository analysis exists, DevPilot could summarize relevant code and point back to matching source lines.',
    source: { path: 'src/auth/session.ts', lines: '18-42' },
  },
  {
    id: 'api-entrypoint',
    title: 'Locating an API entry point',
    question: 'Which file might start an API server?',
    answer:
      'This placeholder demonstrates the answer layout only. No source files were loaded, so DevPilot cannot identify a real server entry point yet.',
    source: { path: 'src/server.ts', lines: '1-24' },
  },
  {
    id: 'error-handling',
    title: 'Tracing error handling',
    question: 'Where could an application format API errors?',
    answer:
      'This mock response shows how an explanation and an example citation could appear. It is not based on a connected repository.',
    source: { path: 'src/errors/handler.ts', lines: '12-36' },
  },
];
