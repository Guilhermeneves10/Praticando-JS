// ========================================
// EXERCÍCIOS PARA TREINAR SINTAXE JAVASCRIPT
// ========================================

/*
EXERCÍCIO 1: Declarar variáveis
Declare 3 variáveis usando const, let e var
Coloque seu nome, idade e cidade
*/
const nome = "Seu Nome";
let idade = 0;
var cidade = "Sua Cidade";

/*
EXERCÍCIO 2: Interpolação de Strings
Crie uma mensagem que combine as variáveis usando template literals
Exemplo: "Meu nome é [nome], tenho [idade] anos e moro em [cidade]"
*/
console.log(`Meu nome é ${nome}, tenho ${idade} anos e moro em ${cidade}`);

/*
EXERCÍCIO 3: Tipos de dados
Crie variáveis de cada tipo e imprima no console:
- String
- Number (inteiro)
- Number (decimal)
- Boolean
- Array
- Object
*/
const tipo1 = "texto"; // string
const tipo2 = 25; // number inteiro
const tipo3 = 3.14; // number decimal
const tipo4 = true; // boolean
const tipo5 = [1, 2, 3]; // array
const tipo6 = {nome: "João", idade: 30}; // object

console.log(typeof tipo1);
console.log(typeof tipo2);
console.log(typeof tipo3);
console.log(typeof tipo4);
console.log(typeof tipo5);
console.log(typeof tipo6);

/*
EXERCÍCIO 4: Operações matemáticas
Declare 2 variáveis numéricas e realize as operações:
- Soma
- Subtração
- Multiplicação
- Divisão
- Módulo (resto)
- Potência
*/
const num1 = 10;
const num2 = 3;
console.log("Soma:", num1 + num2); // 13
console.log("Subtração:", num1 - num2); // 7
console.log("Multiplicação:", num1 * num2); // 30
console.log("Divisão:", num1 / num2); // 3.333...
console.log("Módulo:", num1 % num2); // 1
console.log("Potência:", num1 ** num2); // 1000

/*
EXERCÍCIO 5: Operadores de comparação
Teste esses operadores e imprima os resultados:
- Igualdade (==)
- Igualdade estrita (===)
- Desigualdade (!=)
- Desigualdade estrita (!==)
- Maior que (>)
- Menor que (<)
- Maior ou igual (>=)
- Menor ou igual (<=)
*/
const a = 5;
const b = "5";
console.log("== (igualdade):", a == b); // true (compara valor)
console.log("=== (igualdade estrita):", a === b); // false (compara tipo e valor)
console.log("!= (desigualdade):", a != b); // false
console.log("!== (desigualdade estrita):", a !== b); // true
console.log("> (maior):", a > 3); // true
console.log("< (menor):", a < 10); // true

/*
EXERCÍCIO 6: Operadores lógicos
Teste os operadores: && (E), || (OU), ! (NÃO)
*/
const idadeEx6 = 25;
const temCarteiraMotorista = true;
console.log("&& (E):", idadeEx6 >= 18 && temCarteiraMotorista); // true
console.log("|| (OU):", idadeEx6 >= 18 || temCarteiraMotorista); // true
console.log("! (NÃO):", !temCarteiraMotorista); // false

/*
EXERCÍCIO 7: Condicionais IF/ELSE
Crie um programa que:
- Verifique se um número é positivo, negativo ou zero
- Imprima a mensagem correspondente
*/
const numeroEx7 = -5;
if (numeroEx7 > 0) {
    console.log("O número é positivo");
} else if (numeroEx7 < 0) {
    console.log("O número é negativo");
} else {
    console.log("O número é zero");
}

/*
EXERCÍCIO 8: Switch/Case
Crie um programa que:
- Receba um número (1-7) e retorne o dia da semana correspondente
*/
const dia = 3;
switch (dia) {
    case 1:
        console.log("Segunda-feira");
        break;
    case 2:
        console.log("Terça-feira");
        break;
    case 3:
        console.log("Quarta-feira");
        break;
    case 4:
        console.log("Quinta-feira");
        break;
    case 5:
        console.log("Sexta-feira");
        break;
    case 6:
        console.log("Sábado");
        break;
    case 7:
        console.log("Domingo");
        break;
    default:
        console.log("Dia inválido");
}

/*
EXERCÍCIO 9: Loops - FOR
Imprima números de 1 a 10
*/
console.log("-- Números de 1 a 10 --");
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

/*
EXERCÍCIO 10: Loops - WHILE
Imprima números de 1 a 5 usando while
*/
console.log("-- Números de 1 a 5 com WHILE --");
let contador = 1;
while (contador <= 5) {
    console.log(contador);
    contador++;
}

/*
EXERCÍCIO 11: Arrays - Acesso e manipulação
Crie um array de 5 frutas:
- Imprima a primeira fruta
- Imprima a última fruta
- Adicione uma nova fruta
- Remova a primeira fruta
*/
const frutas = ["maçã", "banana", "laranja", "morango", "melancia"];
console.log("Primeira fruta:", frutas[0]); // maçã
console.log("Última fruta:", frutas[frutas.length - 1]); // melancia
frutas.push("uva"); // adiciona
console.log("Após adicionar uva:", frutas);
frutas.shift(); // remove primeira
console.log("Após remover primeira:", frutas);

/*
EXERCÍCIO 12: Métodos de Arrays
Use: map(), filter(), find(), forEach(), includes()
*/
const numeros = [1, 2, 3, 4, 5];
const dobrados = numeros.map(num => num * 2);
const pares = numeros.filter(num => num % 2 === 0);
const numero3 = numeros.find(num => num === 3);
console.log("Dobrados:", dobrados); // [2, 4, 6, 8, 10]
console.log("Pares:", pares); // [2, 4]
console.log("Encontrou 3:", numero3); // 3
console.log("Inclui 4:", numeros.includes(4)); // true

// forEach
console.log("-- forEach --");
numeros.forEach(num => console.log(num));

/*
EXERCÍCIO 13: Objetos - Acesso de propriedades
Crie um objeto com informações de uma pessoa:
- Nome, idade, profissão, cidade
- Acesse e imprima cada propriedade
- Altere a idade
*/
const pessoa = {
    nome: "Carlos",
    idade: 28,
    profissao: "Desenvolvedor",
    cidade: "São Paulo"
};
console.log("Nome:", pessoa.nome);
console.log("Idade:", pessoa["idade"]);
console.log("Profissão:", pessoa.profissao);
pessoa.idade = 29;
console.log("Pessoa após alterar idade:", pessoa);

/*
EXERCÍCIO 14: Funções - Declaração e chamada
Crie uma função que:
- Receba 2 números como parâmetro
- Retorne a soma deles
- Chame a função com 2 números
*/
function somar(a, b) {
    return a + b;
}
console.log("Soma de 5 + 3:", somar(5, 3)); // 8

/*
EXERCÍCIO 15: Funções - Arrow Functions
Reescreva a função de soma usando arrow function
*/
const somarArrow = (a, b) => a + b;
console.log("Soma com arrow (10 + 5):", somarArrow(10, 5)); // 15

/*
EXERCÍCIO 16: Funções - Parâmetros padrão
Crie uma função que receba nome e comprimento
Imprima "Olá, [nome]!" [comprimento] vezes
*/
function saudacao(nome = "Visitante", vezes = 1) {
    for (let i = 0; i < vezes; i++) {
        console.log(`Olá, ${nome}!`);
    }
}
saudacao("João", 3);

/*
EXERCÍCIO 17: Template Literals
Crie uma string com quebras de linha e interpolação
*/
const nomeEx17 = "Maria";
const idadeEx17 = 30;
const mensagem = `
    Olá, meu nome é ${nomeEx17}
    Tenho ${idadeEx17} anos
    Bem-vindo ao JavaScript!
`;
console.log(mensagem);

/*
EXERCÍCIO 18: Destructuring - Arrays
Extraia valores de um array usando destructuring
*/
const cores = ["vermelho", "verde", "azul"];
const [cor1, cor2, cor3] = cores;
console.log("Cores:", cor1, cor2, cor3);

/*
EXERCÍCIO 19: Destructuring - Objetos
Extraia valores de um objeto usando destructuring
*/
const usuario = { nome: "Ana", email: "ana@email.com", idade: 25 };
const { nome: nomeUsuario, email } = usuario;
console.log("Usuário:", nomeUsuario, email);

/*
EXERCÍCIO 20: Spread Operator
Use o spread operator para:
- Copiar um array
- Juntar 2 arrays
- Copiar um objeto
*/
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const copia = [...arr1];
const juntados = [...arr1, ...arr2];
const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3 };
console.log("Cópia de arr1:", copia);
console.log("Junção de arr1 e arr2:", juntados);
console.log("Junção de obj1 e novo objeto:", obj2);

/*
EXERCÍCIO 21: FOR...OF (bônus)
Itere sobre um array usando for...of
*/
console.log("-- FOR...OF --");
const animais = ["gato", "cachorro", "pássaro"];
for (const animal of animais) {
    console.log(animal);
}

/*
EXERCÍCIO 22: FOR...IN (bônus)
Itere sobre as propriedades de um objeto usando for...in
*/
console.log("-- FOR...IN --");
const carro = { marca: "Toyota", modelo: "Corolla", ano: 2023 };
for (const propriedade in carro) {
    console.log(`${propriedade}: ${carro[propriedade]}`);
}

console.log("=== EXERCÍCIOS COMPLETOS ===");
