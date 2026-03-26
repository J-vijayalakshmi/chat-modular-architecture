import { IAIAdapter } from './index';

export class MockAIAdapter implements IAIAdapter {
  suggest(input: string): string[] {
    return [
      'How can I help you?',
      'Can you clarify your question?',
      'Here is a suggestion.'
    ];
  }
  moderate(input: string) {
    if (input.includes('badword')) {
      return { flagged: true, reason: 'Inappropriate language' };
    }
    return { flagged: false };
  }
}
