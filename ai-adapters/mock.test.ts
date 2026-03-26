import { MockAIAdapter } from './mock';

test('MockAIAdapter returns canned suggestions', () => {
  const ai = new MockAIAdapter();
  const suggestions = ai.suggest('hello');
  expect(Array.isArray(suggestions)).toBe(true);
  expect(suggestions.length).toBeGreaterThan(0);
});

test('MockAIAdapter flags badword', () => {
  const ai = new MockAIAdapter();
  const result = ai.moderate('this contains badword');
  expect(result.flagged).toBe(true);
});
