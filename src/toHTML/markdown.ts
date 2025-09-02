import { Marked } from "marked";

export async function convertMarkdownToHTML(markdown: string): Promise<string> {
    const marked = new Marked();
    const html = await marked.parse(markdown);
    return html;
}
