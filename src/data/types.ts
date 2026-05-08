export type IdeaStage = 'seed' | 'sprout' | 'grow'

export type Idea = {
  id: string
  title: string
  summary: string
  tags: string[]
  createdAt: number
  stage: IdeaStage
}

export type ChatMessage = {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  createdAt: number
}

export type UserProfile = {
  id: string
  displayName: string
  email?: string
  isGuest: boolean
}

export type SearchHit = {
  id: string
  title: string
  snippet: string
  source: string
  url?: string
}
