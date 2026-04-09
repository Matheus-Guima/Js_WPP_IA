import path from "node:path";
import { fileURLToPath } from "node:url";
import wpp from "whatsapp-web.js";
import qrcode from "qrcode-terminal";
import { config } from "./config.js";
import { getPuppeteerConfig } from "./get-puppeteer-config.js";
import { askGPT } from "./gpt.js";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const puppeteerConfig = getPuppeteerConfig();
const localAuthConfiguration = {
    dataPath: path.resolve(currentDirectory, "..", config.bot.sessionPath)
};
const wppClientConfiguration = {
    authStrategy: new wpp.LocalAuth(localAuthConfiguration),
    puppeteer: puppeteerConfig
};
const client = new wpp.Client(wppClientConfiguration);

function shouldIgnoreMessage(message) {
    if (message.fromMe) {
        return true;
    }

    if (!config.bot.allowGroups && message.from.endsWith("@g.us")) {
        return true;
    }

    return !message.body?.trim();
}

function formatMessages(messages) {
    return messages
        .sort((firstMessage, secondMessage) => firstMessage.timestamp - secondMessage.timestamp)
        .map((item) => ({
            author: item.from,
            body: item.body,
            timestamp: item.timestamp
        }));
}

client.on("qr", function (qr) {
    qrcode.generate(qr, { small: true });
});


client.on("ready", function () {
    console.log("Bot conectado!");
});

client.on("message", async function (message) {
    //Ler a msg utilizando o chatGpt
    //Ler o prompt com todas as infos para o bot responder
    //gerar a resposta
    //Responder meu usuário

    if (shouldIgnoreMessage(message)) {
        return;
    }

    try {
        const chat = await message.getChat();
        const messages = await chat.fetchMessages({ limit: config.bot.historyLimit });
    //map é um laço de repetição do Js
        const formattedMessage = formatMessages(messages);
        const replyGPT = await askGPT(JSON.stringify(formattedMessage));

        await message.reply(replyGPT);
    } catch (error) {
        console.error("Erro ao processar mensagem:", error);
    }
});

client.initialize();
