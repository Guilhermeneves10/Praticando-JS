// 1 do basico
/*
for(let i= 1; i <= 10; i++) {
    console.log("oi!!")
} */

// 2 do basico
/*
let numero = Number(prompt("Digite um numero:"));
for(let i= 1; i <= 10; i++) {
    console.log( numero * i);
} */

    // 3 do basico
    /*
let numero_N = Number(prompt("Digite um número: "));
let soma = 0;
for (let i = 1; i <= numero_N; i++) {
    soma += i;
}
console.log("Resultado da soma:", soma); 
*/

// 1 do intermediario 
/*
for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}*/
// 2 do intermediario 
/*
let numeroAleatorio = Number(prompt("Tente achar o numero aleatorio, para isso digite um numero"))
while (tentativa !== numeroAleatorio) {
    
    if (tentativa > numeroAleatorio) {
        tentativa = Number(prompt("Muito alto! Tente um número menor:"));
    } else {
        tentativa = Number(prompt("Muito baixo! Tente um número maior:"));
    }

}*/

// 3 do intermediario
let numero = Number(prompt("Digite um número:"));

while (numero >= 0) {
    console.log(numero);
    numero--;
}
