/*
comentario em bloco
*/

//comentário de linha

// variáveis - objetos que guardam informações

/*
    var
    let
    const
*/

// // CONST -> - forma moderna de declarar variáveis, não pode ser reatribuída(quando um valor não pode mudadar +seguro)
//  const idade =30;

//  // LET -> quando um valor pode mudar
//  let nome = "Késsia";

//  // VAR -> forma antiga de declarar variáveis - não é recomendado usar, pode causar problemas
//  var cidade = "São caetano do sul";

//  /* imprimindo valores
//     console.log(idade); // imprime o valor da variável idade "30"
//     console.log(nome); // imprime o valor da variável nome "Késsia"
//     console.log(cidade); // imprime o valor da variável cidade "São caetano do sul"
// */
//     //Alterando valores
//     /*console.log(nome); // antes de alterar o nome imprime o valor da variável nome "Késsia"
//     nome = "Lucas";
//     console.log(nome); // depois de alterar o nome imprime o valor da variável nome "Lucas"

//     console.log(idade)
//     idade = 25;
//     console.log(idade) // erro, pois idade é uma constante e não pode ser reatribuída*/

//     /*
//    const cor; // não permite criar variavel vazia
//     let tamanho;// permite criar variavel vazia
//     */
//     /*
//     //INTERPOLAÇÃO DE VARIÁVEIS - forma de inserir o valor de uma variável dentro de um texto
//     console.log(`Meu nome é ${nome}, tenho ${idade} anos e moro em ${cidade}`);
//     console.log("juntando nome " + nome + " com idade" + idade + " e cidade" + cidade);


//     //TIPOS PRIMITIVOS
//     //String - texto em geral
//     let mensagem = "olá, mundo!";
//     console.log(typeof mensagem); // imprime "string"

//     //Number - números, tanto inteiros quanto decimais
//     let quantidade = 10;
//     let temperatura = 25.5;
//     console.log(typeof quantidade); // imprime "number"
//     console.log(typeof temperatura); // imprime "number"
//     console.log(`Meu nome é neves, tenho 19 anos e fui comprar uns ${quantidade} potes de sorvete, a temperatura estava ${temperatura} graus`); // imprime "Meu nome é neves, tenho 19 anos e fui comprar um 10 de sorvete, a temperatura estava 25.5 graus"

//     //Boolean - valores verdadeiros ou falsos
//     let estaChovendo = true;
//     let temSol = false;
//     console.log(typeof temSol)

//     //Undefined - valor não definido
//     let pedido;
//     console.log(pedido);

//     //Null - ausência intecional de valor
//     let endereco = null;
//     console.log(typeof endereco); // imprime "object"
//     */

//     // CONVERSAO DE TIPOS

//     // Conversão implícita - quando o JavaScript converte um tipo de dado para outro automaticamente
//     // console.log("10" + 5); // imprime "105" - o número 5 é convertido para string e concatenado com "10"
//     // console.log("10" - 5); // imprime 5 - a string "10" é convertida para número e subtraída de 5

//     // // Conversão explícita - quando o programador converte um tipo de dado para outro usando funções
//     // let numero = "42"
//     // console.log(typeof numero); // imprime "string"
//     // let numeroConvertido = Number(numero);
//     // console.log(typeof numeroConvertido); // imprime "number"

//     // //converter para string
//     // let num = 100;
//     // console.log(typeof num);
//     // let texto = String(num);

//     // // converter boolean para numero
//     // let trueconvertido = Number(true);
//     // let falseconvertido = Number(false);
//     // console.log(trueconvertido); // imprime 1 - o valor boolean true é convertido para número 1
//     // console.log(falseconvertido); // imprime 0 - o valor boolean false é convertido para número 0

//     //peradores relacionais - comparação entre valores, retornam true ou false
    

//     //Exemplos 
//     //maior que
// //     console.log(5 > 3);
// //    //maior ou igual a
// //     console.log(5 >= 5);
// //     //menor que
// //     console.log(5 < 3);
// //     //menor ou igual a
// //     console.log(5 <= 5);
// //     //igual a
// //     console.log(5 == 5);
// //    //dDiferença de == e ===
// //     console.log(5 == "5"); // true - o operador == compara apenas o valor, ignorando o tipo
// //     console.log(5 === "5"); // false - o operador === compara o valor e o tipo, e nesse caso são diferentes (number e string)
// //     //diferente de
// //     console.log(5 != 3);


//     // == igauldade de valor (ignora o tipo)
//     // === igualdade de valor e tipo
//     // != diferente de valor
//     // !== diferente de valor ou tipo 

//     //OPERADORES MATEMATICOS- são udsados para fazer cálculos matemáticos

//     /*
    
//         + soma
//         - subtração
//         * multiplicação
//         / divisão
//         % resto da divisão
//         ** potência
//     */
//    //exemplos
//    let a = 10;
//    let b = 3;
//    console.log(a + b); //imprime 13 - soma de a e b
//    console.log(a - b); //imprime 7 - subtração de a e b
//    console.log(a * b); //imprime 30 - multiplicação de a e b
//    console.log(a / b); //imprime 3.3333333333333335 - divisão de a e b
//    console.log(a % b); //imprime 1 - resto da divisão de a por b
//    console.log(a ** b); //imprime 1000 - a elevado à potência de b (10^3)

// console.log(b + a * a**b); //imprime 1003 - b + (a * (a ** b))

// //exemplo:
// //operador de resto da divisão
// let numero1 = 15;
// let numero2 = 6;
// console.log(numero1 % numero2); //imprime 3 - o resto da divisão de 15 por 6 é 3

// //operador de potência
// console.log(2 ** 4); //imprime 16 - 2 elevado à potência de 4 (2^4)


//Exercicio 1
let nome1 = "Guilherme Neves";
let idade1 = 19;
let cidade1 = "Diadema"; 
let profissao1 = "Desenvolvedor de paginas web";
console.log(`Meu nome é ${nome1}, tenho ${idade1} anos, trabalho como ${profissao1} e moro em ${cidade1}`);

//Exercicio 2
let produto = "Notebook";
let preco = 2500;
let quantidade = 3;
let total = preco * quantidade;
console.log(`Comprei ${quantidade} unidades de ${produto}s por R$${preco} cada, totalizando R$${total}`);

//exercicio 3
let numero1 = 10;
let numero2 = 3;
console.log(numero1 + numero2)
console.log(numero1 - numero2)
console.log(numero1 * numero2)
console.log(numero1 / numero2)

//exercicio 4
let string1 = "salve";
let numero = 13
let hojeTevesol = true
let valorIndefinido;
let valorNulo = null
console.log(typeof  string1 + "-" + string1  )
console.log(typeof + numero + "-"+ numero)
console.log(typeof + hojeTevesol +"-"+ hojeTevesol)
console.log(typeof + valorIndefinido +"-" + valorIndefinido)
console.log(typeof + valorNulo +"-" + valorNulo)

//exercicio 5
const nome2 = "Guilherme Neves";
const idade2 = 19;
const altura2 = 1.81;
const peso2 = 75.5;
const cidade2 = "São Paulo";
const profissao2 = "Desenvolvedor";
console.log("CADASTRO DO USUÁRIO");
console.log(`Nome:    ${nome2}`);
console.log(`Idade:   ${idade2} anos`);
console.log(`Altura:  ${altura2} m`);
console.log(`Peso:     ${peso2} kg`);
console.log(`Cidade:   ${cidade2}`);
console.log(`Profissão: ${profissao2}`);
