import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
dotenv.config();

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.static(".")); // serve seu HTML

app.post("/gerar", async (req, res) => {
    try {
        const resposta = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
               headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
}
            },
            body: JSON.stringify(req.body)
        });

        const dados = await resposta.json();
        res.json(dados);

    } catch (erro) {
        res.status(500).json({ erro: "Erro no servidor" });
    }
});

app.listen(3000, () => {
    console.log("🔥 Servidor rodando em http://localhost:3000");
});

console.log(process.env.GROQ_API_KEY);
