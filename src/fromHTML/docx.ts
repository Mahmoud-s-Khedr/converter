import htmlToDocx from "html-to-docx";
import * as fs from "fs";

export async function convertHTMLToDocx(html: string, outputPath: string) {
    const docxBuffer = await htmlToDocx(html);
    const buffer = Buffer.from(docxBuffer as ArrayBuffer);
    fs.writeFileSync(outputPath, buffer);
}