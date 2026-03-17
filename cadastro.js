// ========================================
// MINI CADASTRO DE USUÁRIO
// ========================================

// Variáveis
const nome = "João Silva";
const idade = 28;
const altura = 1.78;
const peso = 75.5;
const cidade = "São Paulo";
const profissao = "Desenvolvedor";

// Exibindo o cadastro
console.log("========================================");
console.log("       CADASTRO DO USUÁRIO");
console.log("========================================");
console.log(`Nome:       ${nome}`);
console.log(`Idade:      ${idade} anos`);
console.log(`Altura:     ${altura} m`);
console.log(`Peso:       ${peso} kg`);
console.log(`Cidade:     ${cidade}`);
console.log(`Profissão:  ${profissao}`);
console.log("========================================");

// Alternativa: usando um objeto
const usuario = {
    nome: "Maria Santos",
    idade: 32,
    altura: 1.65,
    peso: 62.0,
    cidade: "Rio de Janeiro",
    profissao: "Designer"
};

console.log("\n========================================");
console.log("       CADASTRO DO USUÁRIO (OBJETO)");
console.log("========================================");
console.log(`Nome:       ${usuario.nome}`);
console.log(`Idade:      ${usuario.idade} anos`);
console.log(`Altura:     ${usuario.altura} m`);
console.log(`Peso:       ${usuario.peso} kg`);
console.log(`Cidade:     ${usuario.cidade}`);
console.log(`Profissão:  ${usuario.profissao}`);
console.log("========================================");

// Alternativa: função para exibir cadastro
function exibirCadastro(nome, idade, altura, peso, cidade, profissao) {
    console.log("\n========================================");
    console.log("       CADASTRO DO USUÁRIO (FUNÇÃO)");
    console.log("========================================");
    console.log(`Nome:       ${nome}`);
    console.log(`Idade:      ${idade} anos`);
    console.log(`Altura:     ${altura} m`);
    console.log(`Peso:       ${peso} kg`);
    console.log(`Cidade:     ${cidade}`);
    console.log(`Profissão:  ${profissao}`);
    console.log("========================================");
}

exibirCadastro("Lucas Costa", 25, 1.82, 80.2, "Belo Horizonte", "Engenheiro");

// Alternativa: usando table do console
console.log("\n========================================");
console.log("       CADASTRO COM CONSOLE.TABLE");
console.log("========================================");

const cadastros = [
    {
        nome: "Ana Oliveira",
        idade: 29,
        altura: 1.70,
        peso: 65.0,
        cidade: "Brasília",
        profissao: "Analista de Sistemas"
    },
    {
        nome: "Pedro Almeida",
        idade: 35,
        altura: 1.80,
        peso: 85.5,
        cidade: "Curitiba",
        profissao: "Gerente de Projetos"
    }
];

console.table(cadastros);
