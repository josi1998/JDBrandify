import { type NextRequest, NextResponse } from "next/server"
import { Resend } from 'resend'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const { formData, serviceType } = await request.json()

    // Save submission to database
    const submission = await prisma.submission.create({
      data: {
        serviceType,
        formData: JSON.stringify(formData),
        clientName: formData.clientName,
        clientEmail: formData.clientEmail,
        clientPhone: formData.clientPhone,
        companyName: formData.companyName,
      }
    })

    const emailResponse = await sendEmailNotification(formData, serviceType)

    return NextResponse.json({
      success: true,
      email: emailResponse,
      submissionId: submission.id,
    })
  } catch (error) {
    console.error("Notification error:", error)
    return NextResponse.json({ 
      error: "Failed to send notifications" 
    }, { status: 500 })
  }
}

async function sendEmailNotification(formData: any, serviceType: string) {
  const RESEND_API_KEY = process.env.RESEND_API_KEY
  const NOTIFICATION_EMAIL = process.env.NEXT_PUBLIC_NOTIFICATION_EMAIL || 'jtech0576@gmail.com'

  if (!RESEND_API_KEY) {
    console.warn("RESEND_API_KEY not configured")
    return { success: false, message: "Email service not configured" }
  }

  const resend = new Resend(RESEND_API_KEY)

  const emailContent = `
    New questionnaire submission for ${serviceType}
    
    Contact Information:
    - Name: ${formData.clientName || "Not provided"}
    - Email: ${formData.clientEmail || "Not provided"}
    - Phone: ${formData.clientPhone || "Not provided"}
    - Company: ${formData.companyName || "Not provided"}
    
    Submission Time: ${new Date().toLocaleString()}
    
    Please check the admin dashboard for full details.
  `

  try {
    const response = await resend.emails.send({
      from: "onboarding@resend.dev", // Replace with your verified domain
      to: [NOTIFICATION_EMAIL],
      subject: `New ${serviceType} Questionnaire Submission`,
      text: emailContent,
    })

    if (response.error) {
      console.error("Email sending error:", response.error)
      return { success: false, message: "Failed to send email" }
    }

    return { success: true, message: "Email sent successfully" }
  } catch (error) {
    console.error("Email sending error:", error)
    return { success: false, message: "Failed to send email" }
  }
}
