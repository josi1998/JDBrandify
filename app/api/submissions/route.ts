import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
  try {
    const submissions = await prisma.submission.findMany({
      orderBy: {
        submittedAt: 'desc'
      }
    })

    return NextResponse.json({ 
      submissions: submissions.map(submission => ({
        ...submission,
        formData: submission.formData // Keep as string for client-side parsing
      }))
    })
  } catch (error) {
    console.error('Failed to fetch submissions:', error)
    return NextResponse.json({ 
      error: 'Failed to fetch submissions' 
    }, { status: 500 })
  }
}
