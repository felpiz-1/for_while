// for(let contador = 10; contador >= 0; contador--){
//     console.log(contador);
// }

const frutas = ["banana", "melão", "abacaxi", "pera", "uva"];

// console.log(frutas.length);

// const cache = frutas.length;

// for(let contador = 0; contador < cache; contador++){
//     if(contador % 2 / 0){
//     console.log(frutas[contador])
// }
// }

// for(const fruta of frutas) {
//     console.log(fruta)
// }

const cliente = {
    nome: "João",
    idade: 30,
    cidade: "osasco"
}

// for(const pessoa in cliente ){
//     console.log(pessoa);
//     console.log
// }

console.log("galo")

// let contador = 10

// while (contador >= 0) {
//     console.log(contador);
//     contador--;
// }

// let entradaUsusuario = +prompt("Digite um numero");


// while(entradaUsusuario != 2){
//     console.log((entradaUsusuario = +prompt ("Digite outro número")));
// }

let saldo = 10000;

let saque = prompt("Digite o valor que deseja acar:");

while(saldo>= saque){
    saldo -= saque;
    console.log('Saque de ${saque} realizado com sucesso.');
    console.log('saldo atual ${saldo}');
}

console.log("Saldo insulficiente")
