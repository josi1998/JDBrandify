declare module "jspdf" {
  export default class jsPDF {
    constructor(orientation?: string, unit?: string, format?: string | number[])

    setFontSize(size: number): jsPDF
    setFont(fontName: string, fontStyle?: string): jsPDF
    text(text: string | string[], x: number, y: number, options?: any): jsPDF
    line(x1: number, y1: number, x2: number, y2: number): jsPDF
    addPage(): jsPDF
    setPage(page: number): jsPDF
    getNumberOfPages(): number
    splitTextToSize(text: string, maxWidth: number): string[]
    save(filename: string): void
  }
}
