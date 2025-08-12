export type EmptyObject = {}

declare global {
  interface Window {
    supportAI: {
      enableAutoReply(): void;
    };
  }
}

