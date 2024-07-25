export type Model = "dalle" | "gpt-4o" | "llama3-8b" | "llama3-70b" | "claude-3-5"

export type ChatRole = 'assistant' | 'user' | 'system'

export interface ChatMessage {
  content: string
  role: ChatRole
  transactionHash?: string
}
