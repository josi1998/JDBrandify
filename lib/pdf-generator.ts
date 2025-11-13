import jsPDF from "jspdf"
import 'jspdf-autotable'

export interface LetterheadConfig {
  companyName: string
  address: string
  phone: string
  email: string
  logo?: string // Base64 image data
}

export function generateQuestionnaireResponsePDF(
  formData: Record<string, any>,
  questionnaireConfig: any,
  letterhead: LetterheadConfig,
) {
  const pdf = new jsPDF()
  
  // Page Margins
  const pageWidth = pdf.internal.pageSize.width
  const pageHeight = pdf.internal.pageSize.height
  const marginLeft = 20
  const marginRight = 20
  const marginTop = 30
  const marginBottom = 30

  // Colors
  const primaryColor = '#2563EB' // Tailwind blue-600
  const textColor = '#1F2937' // Tailwind gray-800

  // Header
  pdf.setFillColor(primaryColor)
  pdf.rect(marginLeft, marginTop - 20, pageWidth - marginLeft - marginRight, 20, 'F')
  
  pdf.setTextColor(255, 255, 255) // White text
  pdf.setFontSize(16)
  pdf.setFont('helvetica', 'bold')
  pdf.text(letterhead.companyName.toUpperCase(), marginLeft + 10, marginTop - 6)

  // Reset text color
  pdf.setTextColor(textColor)

  // Letterhead Details
  pdf.setFontSize(10)
  pdf.setFont('helvetica', 'normal')
  let yPosition = marginTop + 10
  pdf.text(letterhead.address, marginLeft, yPosition)
  yPosition += 6
  pdf.text(`Phone: ${letterhead.phone} | Email: ${letterhead.email}`, marginLeft, yPosition)

  // Divider
  pdf.setLineWidth(0.5)
  pdf.setDrawColor(200)
  yPosition += 10
  pdf.line(marginLeft, yPosition, pageWidth - marginRight, yPosition)

  // Questionnaire Title
  yPosition += 15
  pdf.setFontSize(14)
  pdf.setFont('helvetica', 'bold')
  pdf.text(`${questionnaireConfig.title} - Response Form`, marginLeft, yPosition)

  // Submission Date
  yPosition += 8
  pdf.setFontSize(10)
  pdf.setFont('helvetica', 'normal')
  pdf.text(`Generated on: ${new Date().toLocaleDateString()}`, marginLeft, yPosition)

  // Form Data Table
  yPosition += 15
  const tableColumn = ["Field", "Response"]
  const tableRows = Object.entries(formData).map(([key, value]) => {
    // Format field name (remove camelCase, capitalize)
    const fieldName = key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase())
    const valueText = Array.isArray(value) ? value.join(", ") : String(value || "Not provided")
    return [fieldName, valueText]
  })

  // @ts-ignore
  pdf.autoTable({
    startY: yPosition,
    head: [tableColumn],
    body: tableRows,
    theme: 'striped',
    headStyles: { 
      fillColor: primaryColor, 
      textColor: 255,
      fontSize: 11 
    },
    styles: { 
      fontSize: 10,
      cellPadding: 3,
      textColor: textColor 
    },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 50 },
      1: { cellWidth: 'auto' }
    },
    margin: { left: marginLeft, right: marginRight }
  })

  // Footer
  const pageCount = pdf.getNumberOfPages()
  for (let i = 1; i <= pageCount; i++) {
    pdf.setPage(i)
    pdf.setFontSize(8)
    pdf.setFont('helvetica', 'italic')
    pdf.setTextColor(100)
    pdf.text(`Page ${i} of ${pageCount}`, marginLeft, pageHeight - 10)
    pdf.text(`${letterhead.companyName} - Confidential`, pageWidth - marginRight - 40, pageHeight - 10)
  }

  return pdf
}
