import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Para usar __dirname no ES Modules
const __filename = fileURLToPath(import.meta.url);
const _dirname = path.dirname(_filename);

// Carregar .env da raiz
dotenv.config({ path: path.resolve(__dirname, "../.env") });

if (!process.env.GROQ_API_KEY) {
    console.error("⚠️  Chave GROQ_API_KEY não encontrada! Verifique seu .env");
    process.exit(1);
}

console.log("CHAVE carregada com sucesso!");

// Inicializa o Express
const app = express();

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Endpoint /gerar
app.post("/gerar", async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt) {
            return res.status(400).json({ erro: "Nenhum prompt enviado" });
        }

        const resposta = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [{ role: "user", content: prompt }]
            })
        });

        if (!resposta.ok) {
            const erroApi = await resposta.text();
            console.error("Erro API:", erroApi);
            return res.status(resposta.status).json({ erro: "Erro na API externa" });
        }

        const dados = await resposta.json();
        res.json(dados);

    } catch (erro) {
        console.error("Erro interno:", erro);
        res.status(500).json({ erro: "Erro no servidor" });
    }
});

// Inicia o servidor
app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});

app.use(express.static("../"));

app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    next();
});

let requests = 0;

app.use((req, res, next) => {
    requests++;
    if (requests > 100) {
        return res.status(429).json({ erro: "Limite atingido" });
    }
    next();
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Servidor rodando");
});
 
