export interface IAIAdapter {
  suggest(input: string): string[];
  moderate?(input: string): { flagged: boolean; reason?: string };
}
