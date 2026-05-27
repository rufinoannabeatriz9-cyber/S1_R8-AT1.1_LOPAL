let vetor = [];
let vetorsemduplicadas = [];
for (let i = 0; i < 10; i++){
    vetor[i] = parseInt(prompt(" Digite um número inteiro"));
}
for (let i = 0; i < vetor.length; i++){
    if (!vetorsemduplicadas.includes(vetor[i])){
        vetorsemduplicadas.push(vetor[i]);
    }
    //includes() → verifica se o valor já existe no vetor.
    //push() → adiciona um novo valor no vetor

}
alert ("vetor original: "+vetor);
alert ("vetor sem duplicadas: "+vetorsemduplicadas);
