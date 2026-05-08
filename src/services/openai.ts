type ChatRole = 'system' | 'user' | 'assistant'

export type ChatPayload = {
  model: string
  messages: { role: ChatRole; content: string }[]
  temperature?: number
}

function resolveBaseUrl(): string {
  const raw = import.meta.env.VITE_OPENAI_BASE_URL?.trim()
  if (raw) return raw.replace(/\/$/, '')
  if (import.meta.env.DEV) return '/api'
  return '/api'
}

/**
 * OpenAI 兼容 Chat Completions（开发环境走 Vite `/api` 代理到智谱等网关）。
 */
export async function chatCompletion(
  messages: { role: ChatRole; content: string }[],
  options?: { temperature?: number; model?: string },
): Promise<string> {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY?.trim()
  if (!apiKey) {
    throw new Error('请在 .env 中配置 VITE_OPENAI_API_KEY')
  }

  const base = resolveBaseUrl()
  const model =
    options?.model ?? import.meta.env.VITE_OPENAI_MODEL?.trim() ?? 'glm-4-flash'
  const url = `${base}/chat/completions`

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: options?.temperature ?? 0.7,
    } satisfies ChatPayload),
  })

  if (!res.ok) {
    const errText = await res.text()
    throw new Error(`模型请求失败 (${res.status}): ${errText.slice(0, 200)}`)
  }

  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[]
    error?: { message?: string }
  }

  if (data.error?.message) {
    throw new Error(data.error.message)
  }

  const content = data.choices?.[0]?.message?.content?.trim()
  if (!content) {
    throw new Error('模型返回为空')
  }

  return content
}
