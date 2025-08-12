// chats.d.ts
export {};


export type Chat = {
    time: string;
    message: string;
};

export function log(t: Chat[]): void;

export const chats: Chat[];
  