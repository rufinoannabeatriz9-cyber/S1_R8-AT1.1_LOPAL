# S1_R8-AT1.1_LOPAL
# 🚀 Exercícios de Vetores em JavaScript

Bem-vindo(a) ao meu repositório de exercícios de lógica de programação utilizando vetores em JavaScript.  
Este projeto foi desenvolvido como prática acadêmica no curso do SENAI, com foco em arrays, estruturas de repetição e lógica computacional.

---

# 📚 Exercício 1 — Soma dos números pares

## 📌 Descrição
Crie um programa que leia 10 números inteiros e armazene em um vetor.  
Depois, calcule e exiba a soma apenas dos números pares contidos no vetor.

## 💻 Código

```javascript
let vetor = [];
let soma = 0;

for (let i = 0; i < 10; i++) {
    vetor[i] = parseInt(prompt("Digite um número inteiro:"));

    if (vetor[i] % 2 === 0) {
        soma += vetor[i];
    }
}

alert("Vetor: " + vetor);
alert("Soma dos números pares: " + soma);
```

---

# 🎲 Exercício 2 — Vetor Aleatório

## 📌 Descrição
Crie um programa que preencha automaticamente um vetor numérico com 7 números gerados aleatoriamente pelo computador e depois mostre os valores gerados.

## 💻 Código

```javascript
let vetor = [];

for (let i = 0; i < 7; i++) {
    vetor[i] = Math.floor(Math.random() * 100);
}

alert("Números gerados: " + vetor);
```

---

# 🔍 Exercício 3 — Contagem de ocorrências

## 📌 Descrição
Crie um programa que solicite ao usuário 10 números inteiros e armazene em um vetor.  
Depois, peça ao usuário para digitar um número e verifique quantas vezes esse número aparece no vetor.

## 💻 Código

```javascript
let vetor = [];
let contador = 0;

for (let i = 0; i < 10; i++) {
    vetor[i] = parseInt(prompt("Digite um número inteiro:"));
}

let numero = parseInt(prompt("Digite um número para verificar quantas vezes ele aparece:"));

for (let i = 0; i < vetor.length; i++) {
    if (vetor[i] === numero) {
        contador++;
    }
}

alert("Vetor: " + vetor);
alert("O número " + numero + " aparece " + contador + " vezes.");
```

---

# ♻️ Exercício 4 — Removendo valores duplicados

## 📌 Descrição
Peça ao usuário para digitar 10 números e armazene em um vetor.  
Depois, crie um vetor removendo os valores duplicados.  
Exiba o vetor original e o vetor sem duplicatas.

## 💻 Código

```javascript
let vetor = [];

for (let i = 0; i < 10; i++) {
    vetor[i] = parseInt(prompt("Digite um número:"));
}

let vetorSemDuplicados = [...new Set(vetor)];

alert("Vetor original: " + vetor);
alert("Vetor sem duplicatas: " + vetorSemDuplicados);
```

---

# 🛠️ Tecnologias Utilizadas

- JavaScript
- Vetores (Arrays)
- Estruturas de repetição
- Condicionais
- Math.random()
- Set()

---

# 🎯 Objetivos de Aprendizagem

✅ Manipulação de vetores  
✅ Estruturas de repetição (`for`)  
✅ Condicionais (`if`)  
✅ Contagem de elementos  
✅ Geração de números aleatórios  
✅ Remoção de duplicados  
✅ Desenvolvimento da lógica computacional

---

# 👩‍💻 Desenvolvedora

**Anna Beatriz Rufino de Araújo**  
Estudante de Desenvolvimento de Sistemas — SENAI

---

# ⭐ Considerações

Este repositório representa minha evolução nos estudos de lógica de programação e JavaScript, aplicando conceitos fundamentais para o desenvolvimento de software.

💙 Obrigada por visitar meu projeto!
