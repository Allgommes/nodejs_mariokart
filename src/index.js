//Projeto Mario Kart em Node.js
/*Data: 2024-06-15
1 - O computador deve receber dois personagens e simular uma corrida entre eles com base em seus atributos e nas condições da pista.

2 - Os personagens irão correr em uma pista aleatória de 5 rodadas
3 - A cada rodada, será sorteado um bloco da pista que pode ser uma reta, curva ou confronto
4 - Caso o bloco da pista seja uma RETA, o jogador deve jogar um dado de 6 lados e somar o atributo VELOCIDADE, quem vencer ganha um ponto
5 - Caso o bloco da pista seja uma CURVA, o jogador deve jogar um dado de 6 lados e somar o atributo MANOBRABILIDADE, quem vencer ganha um ponto
6 - Caso o bloco da pista seja um CONFRONTO, o jogador deve jogar um dado de 6 lados e somar o atributo PODER, quem perder, perde um ponto
7 - Nenhum jogador pode ter pontuação negativa (valores abaixo de 0)
8 - Condição de vitória:
9 - Ao final, vence quem acumulou mais pontos*/

//Declaração dos objetos jogadores
const jogador1 = {
    nome: "Mario",
    velocidade: 4,
    manobrabilidade: 3,
    poder: 3,
    pontos: 0,
};

const jogador2 = {
    nome: "Bowser",
    velocidade: 5,
    manobrabilidade: 2,
    poder: 5,
    pontos: 0,
};

const jogador3 = {
    nome: "Luigi",
    velocidade: 3,
    manobrabilidade: 4,
    poder: 4,
    pontos: 0,
};
const jogador4 = {
    nome: "Peach",
    velocidade: 3,
    manobrabilidade: 4,
    poder: 2,
    pontos: 0,
};

const jogador5 = {
    nome: "Yoshi",
    velocidade: 2,
    manobrabilidade: 4,
    poder: 3,
    pontos: 0,
};

const jogador6 = {
    nome: "Donkey",
    velocidade: 2,
    manobrabilidade: 2,
    poder: 5,
    pontos: 0,
};

//Declaração função para rodar o dado Async Funtions
//Funções são ações de código que podem ser reutilizadas várias vezes ao longo do programa

async function rolarDado() { // async significa que a função é assíncrona a função não acontece de forma imediata
    return Math.floor(Math.random() * 6) + 1; // metodo floor arredonda para baixo e random gera numero aleatorio
}

async function sortearBlocoPista() {
    let random = Math.random()
    let result

    switch (true) {
        case random < 0.33:
            result = "RETA"
            break;
        case random < 0.66:
            result = "CURVA"
            break;
        default:
            result = "CONFRONTO"
            break;
    }
     return result
}

async function inicioCorrida(jogadorA, jogadorB) {
    for (let rodada = 1; rodada <= 5; rodada++) {
        console.log(`  🚩 Rodada ${rodada}\n`);

        let blocoPista = await sortearBlocoPista();
        console.log(`  🛤️ Bloco da Pista: ${blocoPista}\n`);
        
        await calcularPontuacao(blocoPista, jogadorA, jogadorB);
    }
}

async function sortearJogadores() {
    console.log("\n🎮 Sorteando jogadores...\n");
    
    const jogadores = [jogador1, jogador2, jogador3, jogador4, jogador5, jogador6];
    
    const indice1 = Math.floor(Math.random() * jogadores.length);
    const primeiroJogador = jogadores[indice1];
    
    let indice2;
    do {
        indice2 = Math.floor(Math.random() * jogadores.length);
    } while (indice2 === indice1);
    
    const segundoJogador = jogadores[indice2];
    
    console.log(`   Jogador 1: ${primeiroJogador.nome}`);
    console.log(`   Jogador 2: ${segundoJogador.nome}\n`);
    
    primeiroJogador.pontos = 0;
    segundoJogador.pontos = 0;
    
    return [primeiroJogador, segundoJogador];
}

async function calcularPontuacao(blocoPista, jogadorA, jogadorB) {
    const dadoJogadorA = await rolarDado();
    const dadoJogadorB = await rolarDado();
    let pontuacaoA;
    let pontuacaoB;
    switch (blocoPista) {
        case "RETA":
            pontuacaoA = dadoJogadorA + jogadorA.velocidade;
            pontuacaoB = dadoJogadorB + jogadorB.velocidade;
            console.log(`   ${jogadorA.nome} rolou ${dadoJogadorA} + Velocidade(${jogadorA.velocidade}) = ${pontuacaoA}`);
            console.log(`   ${jogadorB.nome} rolou ${dadoJogadorB} + Velocidade(${jogadorB.velocidade}) = ${pontuacaoB}`);
            if (pontuacaoA > pontuacaoB) {
                jogadorA.pontos += 1;
                console.log(`   🏆 ${jogadorA.nome} vence a Reta e ganha 1 ponto!\n`);
            } else if (pontuacaoB > pontuacaoA) {
                jogadorB.pontos += 1;
                console.log(`   🏆 ${jogadorB.nome} vence a Reta e ganha 1 ponto!\n`);
            } else {
                console.log(`   🤝 Empate na Reta! Ninguém ganha pontos.\n`);
            }
            break;
        
        case "CURVA":
            pontuacaoA = dadoJogadorA + jogadorA.manobrabilidade;
            pontuacaoB = dadoJogadorB + jogadorB.manobrabilidade;
            console.log(`   ${jogadorA.nome} rolou ${dadoJogadorA} + Manobrabilidade(${jogadorA.manobrabilidade}) = ${pontuacaoA}`);
            console.log(`   ${jogadorB.nome} rolou ${dadoJogadorB} + Manobrabilidade(${jogadorB.manobrabilidade}) = ${pontuacaoB}`);
            if (pontuacaoA > pontuacaoB) {
                jogadorA.pontos += 1;
                console.log(`   🏆 ${jogadorA.nome} vence a Curva e ganha 1 ponto!\n`);
            } else if (pontuacaoB > pontuacaoA) {
                jogadorB.pontos += 1;
                console.log(`   🏆 ${jogadorB.nome} vence a Curva e ganha 1 ponto!\n`);
            } else {
                console.log(`   🤝 Empate na Curva! Ninguém ganha pontos.\n`);
            }
            break;
        
        case "CONFRONTO":
            pontuacaoA = dadoJogadorA + jogadorA.poder;
            pontuacaoB = dadoJogadorB + jogadorB.poder;
            console.log(`   ${jogadorA.nome} rolou ${dadoJogadorA} + Poder(${jogadorA.poder}) = ${pontuacaoA}`);
            console.log(`   ${jogadorB.nome} rolou ${dadoJogadorB} + Poder(${jogadorB.poder}) = ${pontuacaoB}`);
            if (pontuacaoA > pontuacaoB) {
                jogadorB.pontos = Math.max(0, jogadorB.pontos - 1);
                console.log(`   🥊 ${jogadorA.nome} vence o Confronto! ${jogadorB.nome} perde 1 ponto.\n`);
            } else if (pontuacaoB > pontuacaoA) {
                jogadorA.pontos = Math.max(0, jogadorA.pontos - 1);
                console.log(`   🥊 ${jogadorB.nome} vence o Confronto! ${jogadorA.nome} perde 1 ponto.\n`);
            } else {
                console.log(`   🤝 Empate no Confronto! Ninguém perde pontos.\n`);
            }
            break;
    }
}

async function declararVencedor(jogadorA, jogadorB) {
    console.log("\n===========================================");
    console.log("        🏁 RESULTADO FINAL DA CORRIDA");
    console.log("===========================================\n");
    
    console.log(`   ${jogadorA.nome}: ${jogadorA.pontos} ponto(s)`);
    console.log(`   ${jogadorB.nome}: ${jogadorB.pontos} ponto(s)\n`);
    
    if (jogadorA.pontos > jogadorB.pontos) {
        console.log(`   🏆 ${jogadorA.nome} É O CAMPEÃO! 🏆\n`);
    } else if (jogadorB.pontos > jogadorA.pontos) {
        console.log(`   🏆 ${jogadorB.nome} É O CAMPEÃO! 🏆\n`);
    } else {
        console.log(`   🤝 A CORRIDA TERMINOU EMPATADA! 🤝\n`);
    }
    
    console.log("===========================================\n");
}




(async function main() {
    console.log("\n=============================================");
    console.log("       🏎️  MARIO KART RACING SIMULATOR  🏎️");
    console.log("=============================================\n");
    
    const [jogador1_selecionado, jogador2_selecionado] = await sortearJogadores();
    
    console.log(`🚘 Início da Corrida entre ${jogador1_selecionado.nome} e ${jogador2_selecionado.nome}!\n`);
    
    await inicioCorrida(jogador1_selecionado, jogador2_selecionado);
    
    await declararVencedor(jogador1_selecionado, jogador2_selecionado);
})();
