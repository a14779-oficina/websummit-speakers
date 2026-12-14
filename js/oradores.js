const lista = document.querySelector("#lista");
const campoPesquisa = document.querySelector("#pesquisa");
const campoTema = document.querySelector("#tema");
const total = document.querySelector("#total");
const limpar = document.querySelector("#limpar");
// Arrays de objetos
const oradores = [
  { nome: "Ana Silva", tema: "IA", empresa: "TechLab" },
  { nome: "João Costa", tema: "Web", empresa: "DevHub" },
  { nome: "Maria Lopes", tema: "IA", empresa: "DataLab" },
  { nome: "Rui Santos", tema: "Cibersegurança",
    empresa: "SecureLab" },
  { nome: "Gabriel Borges", tema: "Web", empresa: "TechsOn" },
  { nome: "Joel Pereira", tema: "Cibersegurança",
    empresa: "CyberSafe" }
];

// Exercício 3
function apresentarOradores(dados) {
    lista.replaceChildren();
    total.textContent = `${dados.length} resultado(s)`;

    if (dados.length === 0) {
        const aviso = document.createElement("p");
        aviso.textContent = "Nenhum orador encontrado.";
        lista.append(aviso);
        return;
    }

    dados.forEach(orador => {
        const cartao = document.createElement("article");
        cartao.classList.add("cartao");
        const nome = document.createElement("h2");
        nome.textContent = orador.nome;
        const tema = document.createElement("h5");
        tema.textContent = orador.tema;
        const empresa = document.createElement("p");
        empresa.textContent = orador.empresa;
        cartao.append(nome, tema, empresa);
        lista.append(cartao);
    });
}


function atualizar() {
    const pesquisa = campoPesquisa.value.trim().toLowerCase();
    const tema = campoTema.value;
// Combinar pesquisa e filtro
    const resultados = oradores.filter(orador => {
        const nomeValido = orador.nome.toLowerCase()
            .includes(pesquisa);
        const temaValido = tema === "" || orador.tema === tema;
        return nomeValido && temaValido;
    });

    apresentarOradores(resultados);
}

campoPesquisa.addEventListener("input", atualizar);
campoTema.addEventListener("change", atualizar);

limpar.addEventListener("click", () => {
    campoPesquisa.value = "";
    campoTema.value = "";
    atualizar();
});

atualizar(); // Apresentar os dados ao abrir a página


// Exercício 4
const temasUnicos = [...new Set(
  oradores.map(orador => orador.tema)
)];