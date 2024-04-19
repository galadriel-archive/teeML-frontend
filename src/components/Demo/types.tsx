export type Model = "dalle" | "gpt-4" | "mixtral" | "llama3"

export type ChatRole = 'assistant' | 'user' | 'system'

export interface ChatMessage {
  content: string
  role: ChatRole
  transactionHash?: string
}
