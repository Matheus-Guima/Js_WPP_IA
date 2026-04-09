import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "./config.js";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const promptPath = path.resolve(currentDirectory, "../prompt.txt");

async function readPrompt() {
    return fs.readFile(promptPath, "utf8");
}

export async function askGPT(message) {
    //conectar com ia do gpt
    //Usar chat gpt via api é pago
    const prompt = await readPrompt();
    const response = await fetch(config.openai.apiUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${config.openai.apiKey}`
        },
        body: JSON.stringify({
            model: config.openai.model,
            messages: [
                {
                    role: "system",
                    content: prompt
                },
                {
                    role: "user",
                    content: message
                }
            ],
            temperature: config.openai.temperature,
            max_tokens: config.openai.maxTokens
        })
    });

    if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(`Falha ao chamar a OpenAI (${response.status}): ${errorBody}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content?.trim();

    if (!content) {
        throw new Error("A OpenAI nao retornou uma resposta valida.");
    }

    return content;
}
