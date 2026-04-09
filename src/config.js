function readRequiredEnv(name) {
    const value = process.env[name]?.trim();

    if (!value) {
        throw new Error(`Variavel de ambiente obrigatoria ausente: ${name}`);
    }

    return value;
}

function readBooleanEnv(name, defaultValue = false) {
    const value = process.env[name]?.trim().toLowerCase();

    if (!value) {
        return defaultValue;
    }

    return value === "true";
}

function readNumberEnv(name, defaultValue) {
    const value = process.env[name]?.trim();

    if (!value) {
        return defaultValue;
    }

    const parsed = Number(value);

    if (Number.isNaN(parsed)) {
        throw new Error(`Variavel de ambiente invalida para numero: ${name}`);
    }

    return parsed;
}

export const config = {
    openai: {
        apiKey: readRequiredEnv("OPENAI_API_KEY"),
        apiUrl: process.env.OPENAI_API_URL?.trim() || "https://api.openai.com/v1/chat/completions",
        model: process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini",
        temperature: readNumberEnv("OPENAI_TEMPERATURE", 0.7),
        maxTokens: readNumberEnv("OPENAI_MAX_TOKENS", 300)
    },
    bot: {
        sessionPath: process.env.WPP_SESSION_PATH?.trim() || "./wpp",
        historyLimit: readNumberEnv("CHAT_HISTORY_LIMIT", 10),
        allowGroups: readBooleanEnv("ALLOW_GROUPS", false),
        chromePath: process.env.CHROME_PATH?.trim() || ""
    }
};
