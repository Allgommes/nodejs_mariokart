# Plano de Desenvolvimento - MarioKart

## Objetivo
Desenvolver um simulador de corridas Mario Kart em Node.js, aplicando boas práticas de engenharia de software, código limpo e princípios de arquitetura.

## Passos para Conclusão

### 1. Estruturação do Projeto
- [x] Criar estrutura de pastas (`src`, `docs`, etc.)
- [x] Inicializar `package.json`
- [x] Criar README com regras e objetivos

### 2. Modelagem dos Personagens
- [ ] Definir classe/função construtora para personagens
- [ ] Atributos: velocidade, manobrabilidade, poder
- [ ] Instanciar personagens pré-definidos (Mario, Peach, Yoshi, etc.)

```js
// Exemplo de classe Personagem
class Personagem {
  constructor(nome, velocidade, manobrabilidade, poder) {
    this.nome = nome;
    this.velocidade = velocidade;
    this.manobrabilidade = manobrabilidade;
    this.poder = poder;
  }
}
```

### 3. Lógica da Corrida
- [ ] Implementar função para sortear pista/bloco (reta, curva, confronto)
- [ ] Implementar rolagem de dados (função para gerar número aleatório de 1 a 6)
- [ ] Calcular pontos por rodada conforme regras
- [ ] Garantir que pontuação não fique negativa

```js
// Exemplo de rolagem de dado
function rolarDado() {
  return Math.floor(Math.random() * 6) + 1;
}
```

### 4. Simulação e Interface
- [ ] Função principal para simular corrida entre dois personagens
- [ ] Exibir resultado de cada rodada e placar final no console
- [ ] Permitir escolha dos personagens via prompt ou argumentos

### 5. Boas Práticas e Extras
- [ ] Comentar o código explicando decisões
- [ ] Validar entradas do usuário
- [ ] Organizar código em módulos (se crescer)
- [ ] Escrever testes básicos (opcional)

## Recomendações
- Use nomes claros para variáveis e funções
- Separe lógica em funções pequenas e reutilizáveis
- Comente trechos importantes
- Valide sempre as entradas do usuário
- Prefira código simples e legível

## Próximos Passos
1. Implementar a classe Personagem e instanciar personagens
2. Criar lógica de sorteio de blocos e rolagem de dados
3. Desenvolver a função principal da corrida
4. Testar e refatorar

---

> Siga este plano para evoluir o projeto de forma organizada e profissional. Dúvidas ou sugestões, peça exemplos ou explicações detalhadas.
