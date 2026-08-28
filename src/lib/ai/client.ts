interface AnthropicMessageRequest {
  model: string
  max_tokens: number
  messages: Array<{ role: 'user' | 'assistant'; content: string }>
}

interface AnthropicMessageResponse {
  content: Array<{ type: string; text?: string }>
}

export async function createAnthropicMessage(request: AnthropicMessageRequest): Promise<AnthropicMessageResponse> {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) throw new Error('AI service is not configured')

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    cache: 'no-store',
    signal: AbortSignal.timeout(30_000),
    headers: {
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
    },
    body: JSON.stringify(request),
  })

  if (!response.ok) throw new Error(`AI service returned ${response.status}`)
  const message = await response.json() as AnthropicMessageResponse
  if (!Array.isArray(message.content)) throw new Error('AI service returned an invalid response')
  return message
}
