"use client"

import { useState, useEffect } from 'react'
import { PrismaClient } from '@prisma/client'
import jsPDF from 'jspdf'
import 'jspdf-autotable'
import { signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'

interface Submission {
  id: string
  serviceType: string
  formData: string
  clientName?: string
  clientEmail?: string
  clientPhone?: string
  companyName?: string
  submittedAt: Date
}

export default function AdminDashboard() {
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null)
  const router = useRouter()

  useEffect(() => {
    async function fetchSubmissions() {
      try {
        const response = await fetch('/api/submissions')
        const data = await response.json()
        setSubmissions(data.submissions)
      } catch (error) {
        console.error('Failed to fetch submissions', error)
      }
    }
    fetchSubmissions()
  }, [])

  const handleDownloadPDF = (submission: Submission) => {
    const pdf = new jsPDF()
    const formData = JSON.parse(submission.formData)

    // PDF Generation Logic (similar to previous PDF generator)
    pdf.setFontSize(16)
    pdf.text(`Submission for ${submission.serviceType}`, 20, 20)

    pdf.setFontSize(12)
    let yPos = 40
    Object.entries(formData).forEach(([key, value]) => {
      const formattedKey = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())
      pdf.text(`${formattedKey}: ${String(value)}`, 20, yPos)
      yPos += 10
    })

    pdf.save(`submission-${submission.id}.pdf`)
  }

  const handleLogout = async () => {
    try {
      await signOut({ redirect: false })
      router.push('/login')
    } catch (error) {
      console.error('Logout failed', error)
    }
  }

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Admin Dashboard - Submissions</h1>
        <button 
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
      
      <div className="grid gap-4">
        {submissions.map(submission => (
          <div 
            key={submission.id} 
            className="border p-4 rounded-lg hover:bg-gray-100 cursor-pointer"
            onClick={() => setSelectedSubmission(submission)}
          >
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-semibold">{submission.serviceType}</h2>
                <p className="text-sm text-gray-600">
                  {submission.clientName || 'No Name'} - {new Date(submission.submittedAt).toLocaleString()}
                </p>
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation()
                  handleDownloadPDF(submission)
                }}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Download PDF
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedSubmission && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-8 rounded-lg max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">{selectedSubmission.serviceType} Submission Details</h2>
            <pre className="bg-gray-100 p-4 rounded overflow-auto">
              {JSON.stringify(JSON.parse(selectedSubmission.formData), null, 2)}
            </pre>
            <div className="flex justify-end mt-4">
              <button 
                onClick={() => setSelectedSubmission(null)}
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 mr-2"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
