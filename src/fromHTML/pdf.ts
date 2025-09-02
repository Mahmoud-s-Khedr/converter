import puppeteer from "puppeteer-core";
import * as fs from "fs";

export async function convertHTMLToPDF(html: string, outputPath: string, executablePath: string = "/usr/bin/google-chrome"): Promise<void> {
    const browser = await puppeteer.launch({ executablePath });
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0" });
    const pdfBuffer = await page.pdf();
    fs.writeFileSync(outputPath, pdfBuffer);
    await browser.close();
}