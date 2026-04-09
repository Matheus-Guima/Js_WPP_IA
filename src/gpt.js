import { config } from "./config";
import fs from "fs"

export async function askGPT(message){
    //conectar com ia do gpt
    //Usar chat gpt via api é pago
    const prompt = await fs.promises.readFile("./prompt.txt");
    const messages = [
        {
            role: 'system',
            content: prompt.toString()
        },
        {
            user: 'user',
            message: message
        }
    ];
    const urlGPT = 'urlgpt aqui'
    const gptConfig = {
        method: 'POST', 
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + config.openai.key
        },
        body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages,
            temperature: 0.7
        })
    }

    const response = await fetch(urlGPT, gptConfig);
    const data = await response.json();
    const content = data.choices[0].message.content
    return content
};