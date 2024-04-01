export type Model = "dalle" | "gpt-4" | "mixtral"

export type ChatRole = 'assistant' | 'user' | 'system'

export interface ChatMessage {
  content: string
  role: ChatRole
  transactionHash?: string
}
