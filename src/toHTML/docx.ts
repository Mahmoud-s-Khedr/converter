import * as mammoth from "mammoth";

export async function convertDocxToHTML(docxBuffer: Buffer): Promise<string> {
    try {
        const { value: html } = await mammoth.convertToHtml({ buffer: docxBuffer });
        return html;
    } catch (error) {
        console.error("Error converting DOCX to HTML:", error);
        throw error;
    }
}
