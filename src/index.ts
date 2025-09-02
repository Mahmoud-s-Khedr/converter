import {convertHTMLToDocx} from "./fromHTML/docx.js";
import {convertHTMLToMarkdown} from "./fromHTML/markdown.js";
import {convertHTMLToPDF} from "./fromHTML/pdf.js";
import {convertDocxToHTML} from "./toHTML/docx.js";
import {convertMarkdownToHTML} from "./toHTML/markdown.js";

import * as fs from "fs";

async function main() {
    const args = process.argv.slice(2);

    if (args.length < 2) {
        console.log("Usage:");
        console.log("  node index.js convert <inputFile.first> <outputFile.second>");
        process.exit(1);
    }

    const [inputFile, outputFile, ...rest] = args;

    if (!inputFile || !outputFile) {
        console.error("Invalid input or output file.", { inputFile, outputFile });
        process.exit(1);
    }

    const inputExt = inputFile.split('.').pop()?.toLowerCase();
    const outputExt = outputFile.split('.').pop()?.toLowerCase();
    if (!inputExt || !outputExt) {
        console.error("Invalid input or output file.");
        process.exit(1);
    }

    let inputData = null;
    if (inputExt === "md") {
        let data = fs.readFileSync(inputFile, "utf-8");
        inputData = await convertMarkdownToHTML(data);
    } else if (inputExt === "docx") {
        inputData = await convertDocxToHTML(fs.readFileSync(inputFile));
    } else if (inputExt === "html") {
        inputData = fs.readFileSync(inputFile, "utf-8");
    }

    if (!inputData) {
        console.error("Failed to read input file.");
        process.exit(1);
    }

    if (outputExt === "md") {
        await convertHTMLToMarkdown(inputData, outputFile);
    } else if (outputExt === "docx") {
        await convertHTMLToDocx(inputData, outputFile);
    } else if (outputExt === "pdf") {
        await convertHTMLToPDF(inputData, outputFile);
    } else {
        console.error(`Conversion from ${inputExt} to ${outputExt} is not supported.`);
        process.exit(1);
    }


}

main();