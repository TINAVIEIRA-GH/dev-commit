# PRD — Dev Commit

> **PRD = Documento de Requisitos do Produto.** É a ficha do seu app, com as regras escritas antes do código.
> A IA lê este arquivo antes de qualquer tarefa. O que não estiver decidido, marque como **[A DEFINIR]**: não deixe a IA inventar.
>
> **Rascunho** montado a partir das decisões da conversa de 12/12/2026. Confirme ou ajuste cada parte.

---

## 1. Ficha do app

**Frase da tarefa principal** (uma só):
A **pessoa que está aprendendo programação** entra pra **responder perguntas do nível que escolheu** e sai com **um diagnóstico do seu vocabulário dev**: o que já domina e o que vale estudar.

| Campo | Resposta |
|---|---|
| Problema | Quem está aprendendo ouve dezenas de termos novos (API, deploy, commit) e não sabe quais já domina. |
| Quem usa | O jogador, que joga sozinho no navegador. Não existe administrador nem multiplicador nesta versão. |
| Tarefa principal | A frase de cima. |
| Deu certo quando | [A DEFINIR] Sugestão: o jogador termina uma partida sozinho e vê o diagnóstico, sem pedir ajuda. |

---

## 2. O que fica pra depois

### Entra agora (versão de sexta, 18/12/2026)

- Ranking: primeiro no próprio celular (sem dados pessoais); depois, ranking da turma online com apelido (exige mudar a regra de dados e ter o modo honesto obrigatório)
- 3 níveis: iniciante (Bit), intermediário (Debug) e avançado (Kernel), cada um com seu mascote e som.
- Banco de pelo menos 45 perguntas por nível, cada uma com tema, dificuldade de 1 a 5 e explicação.
- Cada nível sorteia perguntas de uma faixa de dificuldade: iniciante 1–2, intermediário 2–4, avançado 3–5.
- Cada partida sorteia [A DEFINIR: quantas? sugestão 15] perguntas e embaralha a ordem das opções.
- Escada de pontos estilo show de prêmios: cada acerto sobe um degrau. Os prêmios são fictícios.
- Um erro encerra a partida. O jogador pode parar antes e guardar os pontos.
- Ajudas, uma vez cada: pular, eliminar duas opções e dica do mascote.
- Ao errar, aparece a explicação da pergunta.
- Tela final com diagnóstico por tema e a lista dos termos errados com as explicações.
- Publicação gratuita no GitHub Pages.
- Categoria **Mundo Dev**, com o mascote do planetinha, separada dos níveis. Tem dois temas:
    - **Atualidades:** lançamentos, polêmicas e assuntos em alta de programação e IA, com data do fato e fonte. Arquivo `perguntas/atualidades.js`, revisado a cada poucos meses.
    - **Curiosidades:** fatos divertidos da história da tecnologia, que não vencem (a mariposa do primeiro bug, o patinho de borracha, a origem do nome Python…). Arquivo `perguntas/curiosidades.js`.
- Cronômetro opcional de 30 segundos por pergunta. Tempo esgotado conta como erro.
- Colaboração sem servidor: qualquer pessoa sugere perguntas por issue ou pull request no GitHub, seguindo o `CONTRIBUTING.md`. Toda pergunta é revisada antes de entrar no banco.

### Fica pra depois

O que **não** entra nesta versão. A IA não deve construir nada desta lista.

- Login, contas e ranking online
- Parte paga, banco premium e versão para empresas e escolas
- App de celular
- Formulário de envio de perguntas dentro do jogo (precisa de servidor)
- Competição entre jogadores e ranking (cada um veria só a própria posição)

---

## 3. Dicionário do app

| Palavra | O que significa neste app |
|---|---|
| Jogador | Quem joga. O jogo não guarda nome nem e-mail. |
| Nível | Iniciante, intermediário ou avançado. Define a faixa de dificuldade sorteada. |
| Dificuldade | Número de 1 a 5 de cada pergunta. Uma pergunta pode cair em mais de um nível. |
| Banco | Todas as perguntas de onde o jogo sorteia. |
| Partida | Uma sequência de perguntas sorteadas, do início até errar, parar ou terminar. |
| Degrau | Cada posição da escada de pontos. Sobe um a cada acerto. |
| Ajuda | Pular, eliminar duas opções ou dica do mascote. Cada uma vale uma vez por partida. |
| Explicação | Texto curto (2 a 3 frases) que aparece quando o jogador erra. |
| Diagnóstico | Resumo final por tema: onde o jogador foi bem e o que estudar. |
| Nível x categoria | Nível é o caminho principal (iniciante, intermediário, avançado). Mundo Dev é uma categoria extra, fora dos níveis, com os temas Atualidades e Curiosidades. Um não mistura com o outro. |
| Mascote | Personagem de cada nível. Iniciante: Bit, o robozinho (o bit é a menor unidade de informação). Intermediário: Debug, o patinho (vem da técnica rubber duck debugging, de O Programador Pragmático). Avançado: Kernel, o dragão (o kernel é o núcleo do sistema operacional). Mundo Dev: o planetinha de óculos. |

---

## 4. Mapa de dados

| Dado | Quem cria | Quem vê | Quem edita | Sensível? |
|---|---|---|---|---|
| Banco de perguntas | Tina e colaboradores (por issue ou pull request) | Qualquer jogador (vai junto com o site) | Só Tina aprova o que entra | Não |
| Partida em andamento (perguntas, pontos, ajudas) | O jogo | Só o jogador, na própria tela | Ninguém | Não |
| Perguntas já vistas, para evitar repetir | O jogo, no navegador do jogador | Só o jogador | Ninguém | Não. [A DEFINIR: entra nesta versão?] |

Nenhum dado pessoal é guardado. Não existe servidor, chave ou senha nesta versão.

**Atenção:** tudo que vai para o navegador, incluindo as respostas certas do banco, pode ser visto por quem abrir o código do site. Um banco pago e protegido no futuro vai precisar de servidor.

---

## 5. Plano em etapas

1. Tela inicial: escolher o nível e conhecer o mascote.
2. O jogo carrega o banco, sorteia as perguntas da faixa do nível e embaralha as opções.
3. Tela da pergunta com a escada de pontos, o botão de parar e as ajudas.
4. Erro: mostrar a resposta certa e a explicação, e encerrar a partida.
5. Tela final com pontos e diagnóstico por tema.
6. Publicar no GitHub Pages e testar no celular e no computador.

---

## Pontos [A DEFINIR]

Perguntas que ainda precisam de resposta (sua ou do cliente).

- De quanto em quanto tempo o grupo Atualidades será revisado? Sugestão: a cada 3 meses.
- Nome: pesquisar "Dev Commit" no INPI (classes 9 e 41).

## Decisões já tomadas no protótipo

- Nome do produto: **Dev Commit** (antes "Quiz Super-Dev"). Trocado em 12/12/2026.
- Licenças: código em **AGPL-3.0**; perguntas em **CC BY-NC-SA 4.0**; nome, logo e mascotes com todos os direitos reservados. Detalhes em `MARCA-E-LICENCAS.md`.
- Já feitos no protótipo: mascotes Bit, Debug e Kernel em 3D, com som próprio ao escolher o nível; cronômetro opcional de 30 s; app instalável no celular (ícone do Kernel); vídeo explicativo.
- Repositório no GitHub: `TINAVIEIRA-GH/dev-commit`.
- Publicado no GitHub Pages: https://tinavieira-gh.github.io/dev-commit/
- Contador de visitas: Cloudflare Web Analytics (painel na conta Cloudflare da Tina). Sem cookies e sem dados pessoais de quem joga; conta visitas, país e tipo de aparelho.
- **Modo honesto** (já vem ligado; dá para desligar na tela inicial): se a pessoa sair da tela durante uma pergunta, recebe um aviso; na segunda vez, a partida acaba como se tivesse errado. Não detecta cola em outro aparelho; por isso combina com o cronômetro de 30 s.
- 15 perguntas por partida; escada de 1.000 a 1.000.000 de pontos dev.
- Errou: fica com metade dos pontos do último degrau. Parou: leva tudo.
- Sons gerados pelo navegador, com botão para desligar.
