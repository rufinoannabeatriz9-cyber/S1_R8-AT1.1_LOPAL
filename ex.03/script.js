let vetor = [];
let contador = 0;
for (let i = 0; i < 10; i++){
vetor [i] = parseInt(prompt("Digite um número inteiro para o vetor"));
}
let numero = parseInt(prompt("Digite um número para ver quantas vezes ele aparece no vetor"));
for (let i = 0; i < vetor.length; i++){
if (vetor[i] === numero){
    contador++;
    }
}
alert ("O número " + numero + " aparece " + contador + " vezes no vetor");
alert (vetor);


