const nomeGasto = document.querySelector("#nomeGasto");
let valor = document.querySelector("#valor");
const gasto = document.querySelector("#gasto");
const receita = document.querySelector("#receita");
const mae = document.querySelector("#mae");
const pai = document.querySelector("#pai"); 
const alejandro = document.querySelector("#alejandro");
const submit = document.querySelector("#submit");

let listaMae = [];
let listaPai = [];
let listaAlejandro = [];

const form = document.querySelector("form");
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const descricao = nomeGasto.value;
    valor = Number(valor.value);

    const tipo = gasto.checked ? "gasto": receita.checked ? "receita" : null;

    let pessoa = null;
    if (mae.checked) pessoa = "mae";
    else if (pai.checked) pessoa = "pai";
    else if (alejandro.checked) pessoa = "alejandro";

    if (!descricao || !valor || !tipo || !pessoa) {
        alert("Prencha todos os campos!");
        return;
    }

    const item = {
        descricao: descricao,
        valor: valor,
        tipo: tipo, 
    };

    if (pessoa === "mae") {
        listaMae.push(item);
        console.log("Lista da Mãe: ", listaMae);
    } else if (pessoa === "pai") {
        listaPai.push(item);
        console.log("Lista do Pai: ", listaPai);
    } else if (pessoa === "alejandro") {
        listaAlejandro.push(item);
        console.log("Lista do Alejandro: ", listaAlejandro);
    }

    form.reset();

})

