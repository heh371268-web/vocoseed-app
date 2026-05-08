import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { ChatMessage, Idea, UserProfile } from '../data/types.ts'
import { seedIdeas } from '../data/mockdata.ts'
import { createId } from '../utils/helpers.ts'

const STORAGE_IDEAS = 'vocoseed-ideas'
const STORAGE_CHAT = 'vocoseed-chat'
const STORAGE_USER = 'vocoseed-user'
const STORAGE_ONBOARDING = 'vocoseed-onboarding-done'

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

type AppContextValue = {
  user: UserProfile | null
  ideas: Idea[]
  chatMessages: ChatMessage[]
  onboardingDone: boolean
  apiConfigured: boolean
  setUser: (u: UserProfile | null) => void
  completeOnboarding: () => void
  addIdea: (idea: Omit<Idea, 'id' | 'createdAt'>) => void
  updateIdea: (id: string, patch: Partial<Idea>) => void
  removeIdea: (id: string) => void
  setChatMessages: (m: ChatMessage[] | ((prev: ChatMessage[]) => ChatMessage[])) => void
  appendChatMessage: (msg: Omit<ChatMessage, 'id' | 'createdAt'>) => void
  clearChat: () => void
  resetLocalData: () => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<UserProfile | null>(() =>
    loadJson<UserProfile | null>(STORAGE_USER, null),
  )
  const [ideas, setIdeas] = useState<Idea[]>(() => {
    const loaded = loadJson<Idea[] | null>(STORAGE_IDEAS, null)
    return loaded?.length ? loaded : [...seedIdeas]
  })
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() =>
    loadJson<ChatMessage[]>(STORAGE_CHAT, []),
  )
  const [onboardingDone, setOnboardingDone] = useState(() =>
    localStorage.getItem(STORAGE_ONBOARDING) === '1',
  )

  const apiConfigured = Boolean(import.meta.env.VITE_OPENAI_API_KEY?.trim())

  useEffect(() => {
    localStorage.setItem(STORAGE_IDEAS, JSON.stringify(ideas))
  }, [ideas])

  useEffect(() => {
    localStorage.setItem(STORAGE_CHAT, JSON.stringify(chatMessages))
  }, [chatMessages])

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_USER, JSON.stringify(user))
    } else {
      localStorage.removeItem(STORAGE_USER)
    }
  }, [user])

  const setUser = useCallback((u: UserProfile | null) => {
    setUserState(u)
  }, [])

  const completeOnboarding = useCallback(() => {
    localStorage.setItem(STORAGE_ONBOARDING, '1')
    setOnboardingDone(true)
  }, [])

  const addIdea = useCallback((idea: Omit<Idea, 'id' | 'createdAt'>) => {
    const next: Idea = {
      ...idea,
      id: createId(),
      createdAt: Date.now(),
    }
    setIdeas((prev) => [next, ...prev])
  }, [])

  const updateIdea = useCallback((id: string, patch: Partial<Idea>) => {
    setIdeas((prev) =>
      prev.map((i) => (i.id === id ? { ...i, ...patch } : i)),
    )
  }, [])

  const removeIdea = useCallback((id: string) => {
    setIdeas((prev) => prev.filter((i) => i.id !== id))
  }, [])

  const appendChatMessage = useCallback(
    (msg: Omit<ChatMessage, 'id' | 'createdAt'>) => {
      const full: ChatMessage = {
        ...msg,
        id: createId(),
        createdAt: Date.now(),
      }
      setChatMessages((prev) => [...prev, full])
    },
    [],
  )

  const clearChat = useCallback(() => setChatMessages([]), [])

  const resetLocalData = useCallback(() => {
    localStorage.removeItem(STORAGE_IDEAS)
    localStorage.removeItem(STORAGE_CHAT)
    localStorage.removeItem(STORAGE_USER)
    localStorage.removeItem(STORAGE_ONBOARDING)
    setIdeas([...seedIdeas])
    setChatMessages([])
    setUserState(null)
    setOnboardingDone(false)
  }, [])

  const value = useMemo<AppContextValue>(
    () => ({
      user,
      ideas,
      chatMessages,
      onboardingDone,
      apiConfigured,
      setUser,
      completeOnboarding,
      addIdea,
      updateIdea,
      removeIdea,
      setChatMessages,
      appendChatMessage,
      clearChat,
      resetLocalData,
    }),
    [
      user,
      ideas,
      chatMessages,
      onboardingDone,
      apiConfigured,
      setUser,
      completeOnboarding,
      addIdea,
      updateIdea,
      removeIdea,
      appendChatMessage,
      clearChat,
      resetLocalData,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) {
    throw new Error('useApp 必须在 AppProvider 内使用')
  }
  return ctx
}
