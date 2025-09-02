import { NodeHtmlMarkdown } from "node-html-markdown";
import * as fs from "fs";

export async function convertHTMLToMarkdown(html: string, outputPath: string): Promise<void> {
    const markdown = NodeHtmlMarkdown.translate(html);
    await fs.promises.writeFile(outputPath, markdown);
    console.log("Markdown file created successfully");
}