import { NextRequest } from 'next/server'
import { runBoardPipeline } from '@/lib/engine/board-pipeline'
import { setBoardUpdate } from '@/lib/board-store'
import { createClient } from '@/lib/supabase/server'
import type { BoardUpdateFormInput } from '@/types/board'

export async function POST(req: NextRequest) {
  try {
    const input = await req.json() as BoardUpdateFormInput

    const textFields = [input.companyName, input.period, input.highlightsRaw, input.challengesRaw, input.asksRaw, input.nextMonthGoalsRaw, input.founderNotes]
    const numericFields = [input.mrr, input.arr, input.burnRate, input.runway, input.headcount, input.customers, input.churn, input.nrr]
    if (!input.companyName || !input.period || !input.mrr
      || input.companyName.length > 120 || input.period.length > 40
      || textFields.some(value => typeof value !== 'string' || value.length > 5000)
      || numericFields.some(value => typeof value !== 'number' || !Number.isFinite(value) || Math.abs(value) > 1_000_000_000_000)) {
      return new Response(
        JSON.stringify({ error: 'Enter valid metrics and keep each notes field under 5,000 characters' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      )
    }

    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return new Response(JSON.stringify({ error: 'Authentication required' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const encoder = new TextEncoder()

    const stream = new ReadableStream({
      async start(controller) {
        const send = (data: Record<string, unknown>) => {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`))
        }

        try {
          const update = await runBoardPipeline(input, (progress) => {
            send({ type: 'progress', ...progress })
          })

          await setBoardUpdate(update, user.id)

          send({ type: 'progress', step: 'Complete', progress: 100 })
          send({ type: 'complete', updateId: update.id })
        } catch (error) {
          send({ type: 'error', error: error instanceof Error ? error.message : 'Processing failed' })
        } finally {
          controller.close()
        }
      },
    })

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    })
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Processing failed' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
}
