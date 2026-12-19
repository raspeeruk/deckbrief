import { NextResponse } from 'next/server'

const PAUSED = { error: 'BoardBrief beta is paused' }

export async function GET() { return NextResponse.json(PAUSED, { status: 410 }) }
export async function POST() { return NextResponse.json(PAUSED, { status: 410 }) }
export async function PUT() { return NextResponse.json(PAUSED, { status: 410 }) }
export async function PATCH() { return NextResponse.json(PAUSED, { status: 410 }) }
export async function DELETE() { return NextResponse.json(PAUSED, { status: 410 }) }
