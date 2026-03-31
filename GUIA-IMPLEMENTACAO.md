# 📚 Guia de Implementação - Mario Kart Simulator

## 🎯 Objetivo Didático

Este guia foi criado para você **aprender fazendo**! Aqui você encontrará todas as instruções para completar o projeto Mario Kart, com explicações detalhadas sobre o que cada parte faz e **por que** funciona assim.

---

## 🐛 TAREFA 1: Corrigir Bugs Existentes

### Bug 1: Erro de Sintaxe na Função `calcularPontuacao()`

**📍 Localização:** `src/index.js` - linhas 117-123

**❌ O Problema:**

```javascript
// CÓDIGO ATUAL (COM ERRO)
            } else {
                console.log(`   🤝 Empate na Reta! Ninguém ganha pontos.\n`)}
                break;
            }
        }
```

**Explicação do Erro:**

- Há **chaves extras** `}` que fecham a função prematuramente
- O `break;` está fora do lugar correto
- A estrutura do `switch` está mal formatada

**✅ Solução:**

```javascript
// CÓDIGO CORRETO
            } else {
                console.log(`   🤝 Empate na Reta! Ninguém ganha pontos.\n`);
            }
            break;
    }
}
```

**O que mudou?**

1. Removemos a chave `}` depois do console.log do empate
2. Colocamos o `break;` no lugar certo (dentro do case RETA)
3. Fechamos o `switch` com uma chave
4. Fechamos a função com outra chave

**🎓 Conceito:** Em JavaScript, cada `{` precisa ter um `}` correspondente. O `switch` precisa que cada `case` termine com `break;` para não executar os próximos casos.

---

### Bug 2: Erro de Digitação no Atributo do Jogador 5

**📍 Localização:** `src/index.js` - linha 47

**❌ O Problema:**

```javascript
const jogador5 = {
    nome: "yoshi",
    velocidade: 2,
    manobralidade: 4,  // ❌ ERRADO! Falta o 'i'
    poder: 3,
    pontos: 0,
};
```

**✅ Solução:**

```javascript
const jogador5 = {
    nome: "Yoshi",  // Também corrija a capitalização
    velocidade: 2,
    manobrabilidade: 4,  // ✅ CORRETO!
    poder: 3,
    pontos: 0,
};
```

**🎓 Conceito:** É importante manter a **consistência** nos nomes das propriedades. Todos os outros jogadores usam `manobrabilidade`, então este também deve usar.

---

## 🏗️ TAREFA 2: Completar a Função `calcularPontuacao()`

### O Que Esta Função Faz?

A função `calcularPontuacao()` é o **coração do jogo**! Ela:

1. Rola os dados para ambos os jogadores
2. Soma o resultado do dado com o atributo apropriado
3. Compara os resultados e atribui pontos

### Case CURVA (Teste de Manobrabilidade)

**📍 Onde adicionar:** Dentro do `switch(blocoPista)`, depois do `case "RETA"`

```javascript
case "CURVA":
    // PASSO 1: Calcular pontuação com manobrabilidade
    pontuacaoA = dadoJogadorA + jogadorA.manobrabilidade;
    pontuacaoB = dadoJogadorB + jogadorB.manobrabilidade;
    
    // PASSO 2: Mostrar os resultados dos dados
    console.log(`   ${jogadorA.nome} rolou ${dadoJogadorA} + Manobrabilidade(${jogadorA.manobrabilidade}) = ${pontuacaoA}`);
    console.log(`   ${jogadorB.nome} rolou ${dadoJogadorB} + Manobrabilidade(${jogadorB.manobrabilidade}) = ${pontuacaoB}`);
    
    // PASSO 3: Comparar e atribuir pontos
    if (pontuacaoA > pontuacaoB) {
        jogadorA.pontos += 1;  // Adiciona 1 ponto ao vencedor
        console.log(`   🏆 ${jogadorA.nome} vence a Curva e ganha 1 ponto!\n`);
    } else if (pontuacaoB > pontuacaoA) {
        jogadorB.pontos += 1;  // Adiciona 1 ponto ao vencedor
        console.log(`   🏆 ${jogadorB.nome} vence a Curva e ganha 1 ponto!\n`);
    } else {
        console.log(`   🤝 Empate na Curva! Ninguém ganha pontos.\n`);
    }
    break;  // IMPORTANTE: Sempre terminar com break!
```

**🎓 Explicação Detalhada:**

- **Linha 2-3:** Somamos o dado com a **manobrabilidade** (diferente da RETA que usa velocidade)
- **Linha 6-7:** Mostramos o cálculo para que o jogador veja como chegamos no resultado
- **Linha 10-15:** Usamos `if/else if/else` para verificar quem ganhou
- **`+=1`:** É o mesmo que `jogador.pontos = jogador.pontos + 1`
- **`break`:** Impede que o código continue executando os próximos cases

---

### Case CONFRONTO (Teste de Poder)

**⚠️ ATENÇÃO:** Este caso é **DIFERENTE**! Aqui o **perdedor perde 1 ponto**.

```javascript
case "CONFRONTO":
    // PASSO 1: Calcular pontuação com poder
    pontuacaoA = dadoJogadorA + jogadorA.poder;
    pontuacaoB = dadoJogadorB + jogadorB.poder;
    
    // PASSO 2: Mostrar os resultados
    console.log(`   ${jogadorA.nome} rolou ${dadoJogadorA} + Poder(${jogadorA.poder}) = ${pontuacaoA}`);
    console.log(`   ${jogadorB.nome} rolou ${dadoJogadorB} + Poder(${jogadorB.poder}) = ${pontuacaoB}`);
    
    // PASSO 3: Determinar o perdedor e remover ponto
    if (pontuacaoA > pontuacaoB) {
        // JogadorB perdeu, então perde 1 ponto
        jogadorB.pontos = Math.max(0, jogadorB.pontos - 1);
        console.log(`   🥊 ${jogadorA.nome} vence o Confronto! ${jogadorB.nome} perde 1 ponto.\n`);
    } else if (pontuacaoB > pontuacaoA) {
        // JogadorA perdeu, então perde 1 ponto
        jogadorA.pontos = Math.max(0, jogadorA.pontos - 1);
        console.log(`   🥊 ${jogadorB.nome} vence o Confronto! ${jogadorA.nome} perde 1 ponto.\n`);
    } else {
        console.log(`   🤝 Empate no Confronto! Ninguém perde pontos.\n`);
    }
    break;
```

**🎓 Explicação da Linha Mais Importante:**

```javascript
jogadorB.pontos = Math.max(0, jogadorB.pontos - 1);
```

Vamos decompor esta linha:

- **`jogadorB.pontos - 1`:** Subtrai 1 ponto do jogador
- **`Math.max(0, ...)`:** Escolhe o **maior** valor entre 0 e o resultado
- **Por quê?** Se o jogador tem 0 pontos, `0 - 1 = -1`, mas `Math.max(0, -1) = 0`, garantindo que **nunca ficamos negativos**!

**Exemplo Prático:**

- Jogador tem 3 pontos → `Math.max(0, 3 - 1)` = `Math.max(0, 2)` = **2** ✅
- Jogador tem 0 pontos → `Math.max(0, 0 - 1)` = `Math.max(0, -1)` = **0** ✅

---

## 🔗 TAREFA 3: Integrar a Pontuação na Corrida

### O Problema Atual

A função `inicioCorrida()` atualmente **só mostra as rodadas**, mas **não calcula pontos**!

**❌ Código Atual:**

```javascript
async function inicioCorrida(character1, character2, character3, character4, character5, character6) {
    for (let random = 1; random <= 5; random++) {
        console.log(`  🚩 Rodada ${random}\n`);
        let blocoPista = await sortearBlocoPista()
        console.log(` 🛤️ Bloco da Pista: ${blocoPista}\n`);
        // ❌ Falta chamar calcularPontuacao() aqui!
    }
}
```

### ✅ Solução: Adicionar o Cálculo de Pontos

**Modifique a função para:**

```javascript
async function inicioCorrida(jogadorA, jogadorB) {
    // PASSO 1: Simplificar - só precisamos de 2 jogadores para correr!
    
    for (let rodada = 1; rodada <= 5; rodada++) {
        console.log(`  🚩 Rodada ${rodada}\n`);
        
        // PASSO 2: Sortear o tipo de pista
        let blocoPista = await sortearBlocoPista();
        console.log(`  🛤️ Bloco da Pista: ${blocoPista}\n`);
        
        // PASSO 3: CALCULAR A PONTUAÇÃO! (Esta é a parte que faltava)
        await calcularPontuacao(blocoPista, jogadorA, jogadorB);
    }
}
```

**🎓 O Que Mudou?**

1. **Parâmetros simplificados:** Mudamos de 6 jogadores para apenas 2 (`jogadorA` e `jogadorB`)
   - Por quê? Porque a corrida é sempre entre **2 jogadores** de cada vez!

2. **Variável renomeada:** `random` → `rodada`
   - Mais descritivo! Sabemos que representa a rodada atual

3. **Adicionada a linha-chave:**

   ```javascript
   await calcularPontuacao(blocoPista, jogadorA, jogadorB);
   ```

   - Chamamos a função que calcula os pontos
   - Passamos o tipo de pista e os dois jogadores
   - Usamos `await` porque `calcularPontuacao()` é assíncrona

---

## 🏆 TAREFA 4: Criar a Função de Declaração do Vencedor

### Para Que Serve?

Depois das 5 rodadas, precisamos **declarar quem ganhou** a corrida!

### Código Completo da Função

**📍 Adicione esta nova função após `calcularPontuacao()`:**

```javascript
async function declararVencedor(jogadorA, jogadorB) {
    console.log("\n===========================================");
    console.log("        🏁 RESULTADO FINAL DA CORRIDA");
    console.log("===========================================\n");
    
    // PASSO 1: Mostrar pontuação final
    console.log(`   ${jogadorA.nome}: ${jogadorA.pontos} ponto(s)`);
    console.log(`   ${jogadorB.nome}: ${jogadorB.pontos} ponto(s)\n`);
    
    // PASSO 2: Determinar o vencedor
    if (jogadorA.pontos > jogadorB.pontos) {
        console.log(`   🏆 ${jogadorA.nome} É O CAMPEÃO! 🏆\n`);
    } else if (jogadorB.pontos > jogadorA.pontos) {
        console.log(`   🏆 ${jogadorB.nome} É O CAMPEÃO! 🏆\n`);
    } else {
        console.log(`   🤝 A CORRIDA TERMINOU EMPATADA! 🤝\n`);
    }
    
    console.log("===========================================\n");
}
```

**🎓 Explicação:**

- **Linhas 2-4:** Criamos um cabeçalho visual com linhas para destacar o resultado
- **Linhas 7-8:** Mostramos quantos pontos cada jogador fez
- **Linhas 11-17:** Comparamos os pontos e anunciamos o vencedor
- **Empate:** É possível! Se ambos tiverem a mesma pontuação

---

## 🎲 TAREFA 5: Implementar a Seleção Aleatória de Jogadores

### O Que Falta?

A função `sortearJogadores()` está **incompleta**. Ela deve escolher 2 jogadores aleatórios dos 6 disponíveis.

### Código Completo

**📍 Substitua a função `sortearJogadores()` atual por:**

```javascript
async function sortearJogadores() {
    console.log("\n🎮 Sorteando jogadores...\n");
    
    // PASSO 1: Array com todos os jogadores disponíveis
    const jogadores = [jogador1, jogador2, jogador3, jogador4, jogador5, jogador6];
    
    // PASSO 2: Sortear o primeiro jogador
    const indice1 = Math.floor(Math.random() * jogadores.length);
    const primeiroJogador = jogadores[indice1];
    
    // PASSO 3: Sortear o segundo jogador (diferente do primeiro)
    let indice2;
    do {
        indice2 = Math.floor(Math.random() * jogadores.length);
    } while (indice2 === indice1); // Repete até ser diferente do primeiro
    
    const segundoJogador = jogadores[indice2];
    
    // PASSO 4: Mostrar quem foi sorteado
    console.log(`   Jogador 1: ${primeiroJogador.nome}`);
    console.log(`   Jogador 2: ${segundoJogador.nome}\n`);
    
    // PASSO 5: Resetar pontos (caso tenham jogado antes)
    primeiroJogador.pontos = 0;
    segundoJogador.pontos = 0;
    
    // PASSO 6: Retornar os dois jogadores selecionados
    return [primeiroJogador, segundoJogador];
}
```

**🎓 Explicação Detalhada:**

### Como Funciona o Sorteio?

**Linha 8: Escolher um número aleatório**

```javascript
const indice1 = Math.floor(Math.random() * jogadores.length);
```

- `Math.random()` gera número entre 0 e 0.999...
- `* jogadores.length` multiplica por 6 → resultado entre 0 e 5.999...
- `Math.floor()` arredonda para baixo → resultado final: 0, 1, 2, 3, 4 ou 5
- Estes números correspondem às posições no array!

**Linhas 13-15: Loop do-while**

```javascript
do {
    indice2 = Math.floor(Math.random() * jogadores.length);
} while (indice2 === indice1);
```

- **`do { ... } while (condição)`:** Executa o código **pelo menos uma vez** e repete enquanto a condição for verdadeira
- **`indice2 === indice1`:** Verifica se são iguais
- **Objetivo:** Garantir que não sorteamos o mesmo jogador duas vezes!

**Exemplo:**

- Sorteamos indice1 = 2 (Luigi)
- Sorteamos indice2 = 2 (Luigi novamente)
- Como `2 === 2` é verdadeiro, sorteamos de novo
- Agora indice2 = 4 (Yoshi)
- Como `4 === 2` é falso, saímos do loop ✅

**Linha 28: Retornar um array**

```javascript
return [primeiroJogador, segundoJogador];
```

- Retornamos os dois jogadores **dentro de um array**
- Isso permite que a função `main()` receba ambos de uma vez

---

## 🚀 TAREFA 6: Atualizar a Função Principal (main)

### O Que Precisa Mudar?

A função `main()` é o **ponto de entrada** do programa. Ela precisa:

1. Sortear os jogadores
2. Iniciar a corrida
3. Declarar o vencedor

### ✅ Código Completo Atualizado

**📍 Substitua a função `main()` no final do arquivo:**

```javascript
(async function main() {
    console.log("\n=============================================");
    console.log("       🏎️  MARIO KART RACING SIMULATOR  🏎️");
    console.log("=============================================\n");
    
    // PASSO 1: Sortear os dois jogadores que vão correr
    const [jogador1_selecionado, jogador2_selecionado] = await sortearJogadores();
    
    // PASSO 2: Anunciar o início da corrida
    console.log(`🚘 Início da Corrida entre ${jogador1_selecionado.nome} e ${jogador2_selecionado.nome}!\n`);
    
    // PASSO 3: Executar as 5 rodadas da corrida
    await inicioCorrida(jogador1_selecionado, jogador2_selecionado);
    
    // PASSO 4: Declarar o vencedor
    await declararVencedor(jogador1_selecionado, jogador2_selecionado);
})();
```

**🎓 Explicação:**

### O Que É Esta Sintaxe Estranha?

```javascript
(async function main() {
    // código aqui
})();
```

Isso é chamado de **IIFE** (Immediately Invoked Function Expression) - Função Executada Imediatamente!

- **`(function main() { ... })`:** Define a função
- **`()`:** Executa a função imediatamente
- **`async`:** Permite usar `await` dentro dela

É como se fosse:

```javascript
async function main() {
    // código
}
main(); // Chama a função
```

Mas tudo em uma linha só!

### Destructuring Assignment

```javascript
const [jogador1_selecionado, jogador2_selecionado] = await sortearJogadores();
```

Esta linha faz **duas coisas ao mesmo tempo**:

1. Chama `sortearJogadores()` que retorna `[primeiroJogador, segundoJogador]`
2. **Desempacota** o array nas duas variáveis

É equivalente a:

```javascript
const jogadoresSorteados = await sortearJogadores();
const jogador1_selecionado = jogadoresSorteados[0];
const jogador2_selecionado = jogadoresSorteados[1];
```

Mas muito mais elegante! 🎯

---

## 📝 RESUMO DAS TAREFAS

### Checklist de Implementação

Use esta lista para acompanhar seu progresso:

- [ ] **Tarefa 1.1:** Corrigir erro de sintaxe na `calcularPontuacao()` (linhas 117-123)
- [ ] **Tarefa 1.2:** Corrigir typo `manobralidade` → `manobrabilidade` (linha 47)
- [ ] **Tarefa 2.1:** Adicionar case CURVA na `calcularPontuacao()`
- [ ] **Tarefa 2.2:** Adicionar case CONFRONTO na `calcularPontuacao()`
- [ ] **Tarefa 3:** Modificar `inicioCorrida()` para chamar `calcularPontuacao()`
- [ ] **Tarefa 4:** Criar função `declararVencedor()`
- [ ] **Tarefa 5:** Completar função `sortearJogadores()`
- [ ] **Tarefa 6:** Atualizar função `main()`
- [ ] **Teste Final:** Executar `node src/index.js` e verificar se funciona!

---

## 🧪 Como Testar Seu Código

### Passo a Passo para Testar

1. **Abra o terminal** na pasta do projeto
2. **Execute o comando:**

   ```bash
   node src/index.js
   ```

3. **Verifique se:**
   - ✅ São sorteados 2 jogadores diferentes
   - ✅ Aparecem 5 rodadas
   - ✅ Cada rodada mostra o tipo de pista (RETA, CURVA ou CONFRONTO)
   - ✅ Os cálculos de pontos estão corretos
   - ✅ No CONFRONTO, o perdedor perde 1 ponto
   - ✅ Nenhum jogador fica com pontos negativos
   - ✅ Ao final, é declarado um vencedor ou empate

### Exemplo de Saída Esperada

```
=============================================
       🏎️  MARIO KART RACING SIMULATOR  🏎️
=============================================

🎮 Sorteando jogadores...

   Jogador 1: Mario
   Jogador 2: Bowser

🚘 Início da Corrida entre Mario e Bowser!

  🚩 Rodada 1

  🛤️ Bloco da Pista: RETA

   Mario rolou 5 + Velocidade(4) = 9
   Bowser rolou 3 + Velocidade(5) = 8
   🏆 Mario vence a Reta e ganha 1 ponto!

  🚩 Rodada 2

  🛤️ Bloco da Pista: CURVA

   Mario rolou 2 + Manobrabilidade(3) = 5
   Bowser rolou 4 + Manobrabilidade(2) = 6
   🏆 Bowser vence a Curva e ganha 1 ponto!

  [... mais rodadas ...]

===========================================
        🏁 RESULTADO FINAL DA CORRIDA
===========================================

   Mario: 3 ponto(s)
   Bowser: 2 ponto(s)

   🏆 MARIO É O CAMPEÃO! 🏆

===========================================
```

---

## 💡 Dicas Importantes

### ⚠️ Erros Comuns a Evitar

1. **Esquecer o `break;` no final de cada case**
   - Sem o break, o código continua executando os próximos cases!

2. **Esquecer o `await` antes de chamar funções assíncronas**
   - Se esquecer, o código não vai esperar e dá erro!

3. **Não usar `Math.max(0, pontos - 1)` no CONFRONTO**
   - Sem isso, jogadores podem ficar com pontos negativos!

4. **Confundir os atributos**
   - RETA usa **velocidade**
   - CURVA usa **manobrabilidade**
   - CONFRONTO usa **poder**

### 🎯 Boas Práticas

1. **Teste frequentemente:** Depois de cada tarefa, execute o código para ver se funciona
2. **Leia os erros:** Se der erro, leia a mensagem - ela te diz onde está o problema!
3. **Use console.log():** Quando tiver dúvida, adicione `console.log()` para ver o valor das variáveis
4. **Copie com atenção:** Ao copiar código deste guia, preste atenção na indentação (espaços)

---

## 🎓 Conceitos de JavaScript Aprendidos

Ao completar este projeto, você terá praticado:

✅ **Objetos literais** - Organização de dados relacionados  
✅ **Funções assíncronas** - `async` / `await`  
✅ **Switch-case** - Decisões múltiplas  
✅ **Loops** - `for` e `do-while`  
✅ **Condicionais** - `if/else if/else`  
✅ **Arrays** - Armazenamento de listas  
✅ **Math.random()** - Geração de números aleatórios  
✅ **Math.floor()** - Arredondamento para baixo  
✅ **Math.max()** - Escolher o maior valor  
✅ **Template strings** - `` `Texto ${variavel}` ``  
✅ **Destructuring** - `const [a, b] = array`  
✅ **IIFE** - Funções auto-executáveis  

---

## 🚀 Próximos Passos (Desafios Extras)

Depois de completar todas as tarefas, que tal tentar estes desafios?

### 🌟 Nível 1: Melhorias Simples

- [ ] Adicionar mais personagens (Toad, Wario, etc.)
- [ ] Permitir escolher os jogadores manualmente (usando `readline`)
- [ ] Mudar o número de rodadas (10 rodadas em vez de 5)

### 🌟 Nível 2: Funcionalidades Novas

- [ ] Criar um sistema de "itens" como no jogo original (cogumelo, casca, etc.)
- [ ] Implementar um modo "torneio" com eliminatórias
- [ ] Salvar o histórico de corridas em um arquivo JSON

### 🌟 Nível 3: Refatoração

- [ ] Converter os objetos em Classes
- [ ] Separar o código em módulos diferentes
- [ ] Adicionar testes automatizados com Jest

---

## ❓ Precisa de Ajuda?

Se tiver dúvidas durante a implementação:

1. **Releia a explicação** da tarefa específica
2. **Execute o código** para ver qual erro aparece
3. **Use o GitHub Copilot** - ele conhece este projeto e pode te ajudar!
4. **Consulte a documentação:**
   - [MDN - JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
   - [Node.js - Documentação](https://nodejs.org/pt-br/docs/)

---

## 🎮 Boa Sorte, Programador

Agora é com você! Siga as tarefas passo a passo e construa seu próprio simulador de Mario Kart. Lembre-se: **programar é 10% escrever código e 90% resolver problemas** - então não desanime se encontrar dificuldades. Cada erro é uma oportunidade de aprender! 💪

**Que a melhor combinação de velocidade, manobrabilidade e poder vença! 🏁🏆**
