export const mockChatPreview = {
  conversationTitle: 'Finding session setup',
  question: 'Where might a project configure its session cookie?',
  answer:
    'This is example copy to preview a cited answer. Once repository analysis exists, DevPilot could summarize the relevant code and point back to matching source lines.',
  source: {
    path: 'src/auth/session.ts',
    lines: '18–42',
  },
} as const;
