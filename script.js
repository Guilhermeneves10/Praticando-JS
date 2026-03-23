// MANIPULAÇÃO DE DOM
// DOM -> Document Object Model

// \principais métodos de seleçao de DOM

/*
 getElementById -> serve para selecionar um elemento pelo seu ID.

 querySelector -> serve para seleciona o 1° elemento que correspondem a um selector CSS

 querySelectorAll -> serve para selecionar TODOS os elementos que correspondem ao seletor
 */

 // Exemplo usando getElementId
/*
 const titulo = document.getElementById("titulo");
 const valor = document.getElementById("titulo").innerText;
 
 console.log(titulo);
 console.log(valor); */
/*
 const titulo = document.querySelector("#titulo");

 const paragrafo = document.querySelector(".paragrafo"); // chamando paragrafos

 const tituloH2 = document.querySelector("h2"); // chamando tags -> h2

 console.log(titulo)
 console.log(paragrafo)
 console.log(tituloH2)*/

 // querySelectorAll geralmente usamos para listar todos os elementos que correspondem ao seletor que chamamos 
 /* 
 const elementos = document.querySelectorAll(".texto");
 console.log(elementos)

 // percorrendo a lista
 elementos.forEach ((elemento) => {
    console.log(elemento.innerText);
 })

 // alterando textos
 const itens = document.querySelectorAll(" .texto");
// innerHTML -> trocamos as tags
 itens.forEach((item) =>{
    item.innerText = "Alterado"
 })

 itens.forEach((item) => { 
    item.innerHTML = "<h2>Item</h2>"
 })
 itens.forEach ((item) =>{
    item.style.color = "#0000ff"
 }) 
    */

 // EVENTOS COM JS
 // O que são eventos? Açoes do usuario
/*
 const botao =  document.getElementById("btn");

 botao.addEventListener ("click", () =>{
    alert("Você clicou!")
 })
    */

 const campo = document.getElementById("campo");
 const resultado = document.getElementById("resultado");
/*
 campo.addEventListener("input", ()=>{
    resultado.innerText = campo.value; // resultado recebe o valor digitado em tempo real
 })*/
// evento keyup 
/*
campo.addEventListener("keyup", () => {
    resultado.innerText = campo.value;
    console.log("Tecla pressionada. ")
}) */

    //Evento de mouse
    /*
const elemento = document.getElementById("troca cor");
// mouseover-> quando passar o mouse por cima...
elemento.addEventListener("mouseover", () => {
    elemento.style.backgroundColor = "#ff0000"
})
// mouseoutr -> quando o mouse sai 
elemento.addEventListener("mouseout", () => {
   // elemento.style.backgroundColor = "#0000ff"
   elemento.style.backgroundColor = "";
})*/
//pegar a posição do mouse
/*
document.addEventListener("mousemove", (evento) => {
    console.log("posição x: ", evento.clientX, " posiçãoY: ", evento.clientY)
})*/
 /*
const form = document.getElementById("form");

form.addEventListener("submit", (evento) => {
    evento.preventDefault(); 

const nome = document.getElementById("nome").value
console.log("Nome: ", nome)
})*/
/*
const novoElemento = document.createElement("p");
novoElemento.innerText = "Elemento novo criado";

const form = document.getElementById("form")
form.appendChild(novoElemento) // estamos adicionando um elemento filho (p) dentro do pai (form).

const botao = document.createElement("button");
botao.innerText = "Excluir elemento";
form.appendChild(botao);

botao.addEventListener("click", () => {
    novoElemento.remove();
    //apagando diretamente do pai 
    //form.removeChild(novoElemento);
})
*/

// Botão que incrementa um contador em +1 a cada clique
const somarBotao = document.getElementById("somarBotao");
const valorContador = document.getElementById("valorContador");
let contador = 0;

somarBotao.addEventListener("click", () => {
    contador += 1;
    valorContador.innerText = contador;
});

