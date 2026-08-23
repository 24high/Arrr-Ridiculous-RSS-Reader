// Copyright 2026 Dennis Michael Heine. All rights reserved.
// Proprietary software. See LICENSE.md for the End User License Agreement.

export interface ChatMessage {
  role: 'system' | 'user';
  content: string;
}

export interface AIProvider {
  readonly name: string;
  readonly isGpuAccelerated: boolean;
  init(): Promise<void>;
  chatCompletion(messages: ChatMessage[], maxTokens?: number): Promise<string>;
  healthCheck(): Promise<{ ok: boolean; message: string }>;
  dispose(): Promise<void>;
}
