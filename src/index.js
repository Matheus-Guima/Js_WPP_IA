import wpp from "whatsapp-web.js"
import qrcode from "qrcode-terminal"
import { getPuppeteerConfig } from "./get-puppeteer-config.js";
import { askGPT } from "./gpt.js";

//Preciso colocar o path correto no file do puppeteer
const puppeteerConfig = getPuppeteerConfig();
const localAuthConfiguration = {
    dataPath: '../wpp'
};
const wppClientConfiguration = {
    authStrategy: new wpp.LocalAuth(localAuthConfiguration),
    puppeteer: puppeteerConfig
};
const client = new wpp.Client(wppClientConfiguration);

client.on('qr', function(qr){
    qrcode.generate(qr, { small: true})
});


client.on('ready', function (){
    console.log('Bot conectado!');
})

client.on('message', async function (message){
    //Ler a msg utilizando o chatGpt
    //Ler o prompt com todas as infos para o bot responder
    //gerar a resposta
    //Responder meu usuário

    const chat = await message.getChat();
    const messages = await chat.fetchMessages({ limit: 10 });
    //map é um laço de repetição do Js
    const formatedMessage = messages.map(function(item) {
        return {
            from: item.from,
            body: item.body,
            timestamp : item.timestamp
        }
    })
    const replyGPT = await askGPT(JSON.stringify(formatedMessage));
    message.reply(replyGPT);
})

client.initialize();