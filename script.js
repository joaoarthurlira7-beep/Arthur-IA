const botao = document.querySelector(".botao-gerar");

async function gerarCodigo() {
    const textUsuario = document.querySelector(".caixa-texto").value;
    const blocoCodigo = document.querySelector(".bloco-codigo");
    const resultadoCodigo = document.querySelector(".resultado-codigo");

    if (!textUsuario) return;

    botao.disabled = true;
    botao.textContent = "Gerando...";

    blocoCodigo.textContent = "Gerando código...";
    resultadoCodigo.srcdoc = "";

    try {
        const resposta = await fetch("/gerar", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [
                    {
                        role: "system",
                        content: "Você é um gerador de código HTML e CSS..."
                    },
                    {
                        role: "user",
                        content: textUsuario
                    }
                ]
            })
        });

        const dados = await resposta.json();
        const resultado = dados.choices[0].message.content;

        blocoCodigo.textContent = resultado;
        resultadoCodigo.srcdoc = resultado;

    } catch (erro) {
        blocoCodigo.textContent = "Erro ao gerar código 😢";
    }

    botao.disabled = false;
    botao.textContent = "Gerar Ideia 🧠";
}

botao.addEventListener("click", gerarCodigo);

document.querySelector(".copiar").addEventListener("click", () => {
    const codigo = document.querySelector(".bloco-codigo").textContent;

    navigator.clipboard.writeText(codigo);

    alert("Código copiado!");
});
content: `
Você é um gerador de código HTML e CSS profissional.

Regras:
- Retorne SOMENTE código
- Primeiro CSS dentro de <style>
- Depois HTML
- Código deve funcionar sozinho
- Visual moderno (cores, animação, centralizado)
- Use animações suaves se fizer sentido
- NÃO explique nada

`




