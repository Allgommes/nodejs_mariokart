# 🏎️ Mario Kart

Um simulador de corridas de Mario Kart desenvolvido em Node.js para consolidar conceitos de lógica de programação, objetos e simulação de probabilidades.

## Este projeto faz parte de um desafio da Digital Innovation One (DIO) focado em aplicar os fundamentos do JavaScript no ambiente de execução Node.js.

# 📋 Sobre o Projeto
O objetivo do projeto é simular uma corrida entre dois personagens do universo Mario Kart. A vitória não depende apenas da sorte, mas de uma combinação de atributos específicos de cada personagem e dos resultados dos dados.

Neste projeto, foi desenvolvida uma corrida que considera as habilidades dos personagens e as variáveis das pistas. O desenvolvimento foi realizado utilizando NodeJS.

<table>
        <tr>
            <td>
                <img src="./docs/header.gif" alt="Mario Kart" width="200">
            </td>
            <td>
                <b>Objetivo:</b>
                <p>Mario Kart é uma série de jogos de corrida desenvolvida e publicada pela Nintendo. Nosso desafio será criar uma lógica de um jogo de vídeo game para simular corridas de Mario Kart, levando em consideração as regras e mecânicas abaixo.</p>
            </td>
        </tr>
    </table>

<h2>Players</h2>
      <table style="border-collapse: collapse; width: 800px; margin: 0 auto;">
        <tr>
            <td style="border: 1px solid black; text-align: center;">
                <p>Mario</p>
                <img src="./docs/mario.gif" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>Velocidade: 4</p>
                <p>Manobrabilidade: 3</p>
                <p>Poder: 3</p>
            </td>
             <td style="border: 1px solid black; text-align: center;">
                <p>Peach</p>
                <img src="./docs/peach.gif" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>Velocidade: 3</p>
                <p>Manobrabilidade: 4</p>
                <p>Poder: 2</p>
            </td>
              <td style="border: 1px solid black; text-align: center;">
                <p>Yoshi</p>
                <img src="./docs/yoshi.gif" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>Velocidade: 2</p>
                <p>Manobrabilidade: 4</p>
                <p>Poder: 3</p>
            </td>
        </tr>
        <tr>
            <td style="border: 1px solid black; text-align: center;">
                <p>Bowser</p>
                <img src="./docs/bowser.gif" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>Velocidade: 5</p>
                <p>Manobrabilidade: 2</p>
                <p>Poder: 5</p>
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>Luigi</p>
                <img src="./docs/luigi.gif" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>Velocidade: 3</p>
                <p>Manobrabilidade: 4</p>
                <p>Poder: 4</p>
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>Donkey Kong</p>
                <img src="./docs/dk.gif" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>Velocidade: 2</p>
                <p>Manobrabilidade: 2</p>
                <p>Poder: 5</p>
            </td>
        </tr>
    </table>

<p></p>

<h3>🕹️ Regras & mecânicas:</h3>

<b>Jogadores:</b>

<label for="jogadores-item">O Computador deve receber dois personagens para disputar a corrida em um objeto cada</label>

<b>Pistas:</b>

<ul>
  <li> <label for="pistas-1-item">Os personagens irão correr em uma pista aleatória de 5 rodadas</label></li>
  <li> <label for="pistas-2-item">A cada rodada, será sorteado um bloco da pista que pode ser uma reta, curva ou confronto</label>
    <ul>
      <li><label for="pistas-2-1-item">Caso o bloco da pista seja uma RETA, o jogador deve jogar um dado de 6 lados e somar o atributo VELOCIDADE, quem vencer ganha um ponto</label></li>
      <li><label for="pistas-2-2-item">Caso o bloco da pista seja uma CURVA, o jogador deve jogar um dado de 6 lados e somar o atributo MANOBRABILIDADE, quem vencer ganha um ponto</label></li>
      <li><label for="pistas-2-3-item">Caso o bloco da pista seja um CONFRONTO, o jogador deve jogar um dado de 6 lados e somar o atributo PODER, quem perder, perde um ponto</label></li>
      <li><label for="pistas-2-3-item">Nenhum jogador pode ter pontuação negativa (valores abaixo de 0)</label></li>
    </ul>
  </li>
</ul>

<b>Condição de vitória:</b>

<label for="vitoria-item">Ao final, vence quem acumulou mais pontos</label>

## Tecnologias Utilizadas

- JavaScript
- Node.js

## 🚀 Como Executar

1. Clone este repositório:
```bash
git clone https://github.com/Allgommes/nodejs_mariokart.git
```

2. Navegue até o diretório do projeto:
```bash
cd nodejs_mariokart
```

3. Execute o simulador:
```bash
node src/index.js
```

## 📁 Estrutura do Projeto

```
mario-kart-js/
│
├── docs/
│   ├── header.gif
│   ├── mario.gif
│   ├── peach.gif
│   ├── yoshi.gif
│   ├── bowser.gif
│   ├── luigi.gif
│   └── dk.gif
│
├── src/
│   └── index.js
│
├── .github/
│   └── copilot-instructions.md
│
├── GUIA-IMPLEMENTACAO.md
├── Plano-MarioKart.md
└── readme.md
```

## 🎮 Funcionalidades Implementadas

✅ Sistema de 6 personagens jogáveis com atributos únicos  
✅ Sorteio aleatório de 2 jogadores para cada corrida  
✅ 5 rodadas por corrida com blocos de pista aleatórios  
✅ Três tipos de desafio: RETA (velocidade), CURVA (manobrabilidade), CONFRONTO (poder)  
✅ Sistema de dados (1d6) + atributos  
✅ Proteção contra pontuação negativa  
✅ Declaração de vencedor ou empate  
✅ Interface colorida com emojis no console  

## 👨‍💻 Autor

**Alvaro Gomes** - Desenvolvido para aplicar os fundamentos de lógica com JavaScript no ambiente de execução Node.js.

## 🔗 Links

[![portfolio](https://img.shields.io/badge/my_portfolio-000?style=for-the-badge&logo=ko-fi&logoColor=white)](https://github.com/Allgommes)
[![linkedin](https://img.shields.io/badge/linkedin-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/)

## 📝 Licença

Este projeto foi desenvolvido como parte do desafio da Digital Innovation One (DIO).

---

⭐ Se você gostou deste projeto, não esqueça de dar uma estrela no repositório!
