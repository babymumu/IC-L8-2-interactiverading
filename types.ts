export interface Choice {
  text: string;
  nextNodeId: string;
}

export interface StoryNode {
  id: string;
  text: string;
  choices: Choice[];
  itemReceived?: string; // Item name to add to inventory
  background?: string; // Optional styling hint
  isEnding?: boolean;
}

export interface GameState {
  currentNodeId: string;
  inventory: string[];
  history: { type: 'bot' | 'user'; text: string }[];
  isTyping: boolean;
}