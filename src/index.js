import wpp from "whatsapp-web.js"
import qrcode from "qrcode-terminal"
import { getPuppeteerConfig } from "./get-puppeteer-config.js";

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

client.on('message', function (){
    //Ler a msg utilizando o chatGpt
    //Ler o prompt com todas as infos para o bot responder
    //gerar a resposta
    //Responder meu usuário
})

client.initialize();