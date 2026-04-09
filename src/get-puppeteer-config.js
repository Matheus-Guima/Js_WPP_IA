import { config } from "./config.js";

export function getPuppeteerConfig() {
    const puppeteerConfig = {
        headless: true,
        timeout: 60 * 1000
    };

    if (config.bot.chromePath) {
        puppeteerConfig.executablePath = config.bot.chromePath;
    }

    return puppeteerConfig;
}
