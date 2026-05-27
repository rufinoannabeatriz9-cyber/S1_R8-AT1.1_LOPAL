let soma = 0;
let vetor = [];

for (let i = 0; i < 10; i++) {
    let numero = parseInt(prompt("Digite um número inteiro"));
    vetor[i] = numero;
    if (numero % 2 === 0) {
        soma += numero;
    }
}

alert("A soma dos pares: " + soma);
alert("Vetor: " + vetor);


