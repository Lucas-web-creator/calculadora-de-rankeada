# ⚔️ Ranked Calculator

> **Uma calculadora interativa de progressão ranqueada inspirada no universo competitivo de League of Legends.**

![Status](https://img.shields.io/badge/status-finalizado-success?style=for-the-badge)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge\&logo=html5\&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge\&logo=css3\&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)
![LocalStorage](https://img.shields.io/badge/LocalStorage-Data%20Persistence-8A2BE2?style=for-the-badge)

---

## 🏆 Sobre o projeto

O **Ranked Calculator** é uma aplicação web interativa desenvolvida para simular a progressão de um jogador dentro de um sistema de partidas ranqueadas.

A proposta do projeto é transformar uma ideia relativamente simples — **calcular o impacto de uma vitória ou derrota sobre o LP do jogador** — em uma aplicação completa, organizada e visualmente imersiva.

A aplicação permite informar:

* Elo atual;
* Divisão atual;
* LP atual;
* LP ganho por vitória;
* LP perdido por derrota;
* Resultado da partida;
* Tipo de fila ranqueada.

A partir dessas informações, o sistema calcula automaticamente a nova situação do jogador.

O projeto também conta com:

* Progressão entre divisões;
* Progressão entre elos;
* Cálculo de LP;
* Identificação do próximo elo;
* Barra de progresso;
* Estatísticas de partidas;
* Taxa de vitória;
* Histórico de partidas;
* Persistência de dados;
* Feedback visual;
* Sistema de notificações;
* Validação de dados;
* Interface responsiva;
* Arquitetura modular.

---

<img width="1884" height="936" alt="image" src="https://github.com/user-attachments/assets/fbd8335a-3d57-491c-a672-31c1bdd37c42" />


# 🎮 Conceito

A experiência visual foi desenvolvida com inspiração na identidade competitiva de **League of Legends**, utilizando conceitos visuais associados a:

> **competição + estratégia + progressão + ranking + conquista**

A interface busca transmitir a sensação de estar acompanhando uma jornada ranqueada.

O objetivo não foi simplesmente criar uma calculadora com alguns campos, mas desenvolver uma pequena aplicação que tenha:

```text
ENTRADA
   ↓
PROCESSAMENTO
   ↓
RESULTADO
   ↓
PROGRESSÃO
   ↓
HISTÓRICO
   ↓
ESTATÍSTICAS
```

Essa estrutura representa uma das principais bases do projeto:

> **dados entram → dados são processados → informações úteis são produzidas.**

---

<img width="1892" height="931" alt="image" src="https://github.com/user-attachments/assets/3f61b4c6-a355-4bc4-b1af-e8644f08c129" />


# 🧠 Como funciona?

O usuário começa informando sua situação atual.

Por exemplo:

```text
Elo: Ouro
Divisão: IV
LP: 80

Vitória: +25 LP
Derrota: -20 LP
```

Se o jogador vencer:

```text
80 LP
+
25 LP
=
105 LP
```

Como o sistema considera o limite de:

```text
100 LP
```

os pontos excedentes são utilizados para promover o jogador:

```text
Ouro IV
100+ LP
     ↓
Ouro III
```

O resultado final passa a ser:

```text
Ouro III
5 LP
```

O mesmo princípio funciona para derrotas.

Se o jogador possui:

```text
10 LP
```

e perde:

```text
-20 LP
```

o sistema calcula:

```text
10 - 20 = -10
```

Como o LP não pode permanecer negativo, ocorre a regressão:

```text
Ouro IV
     ↓
Prata I
```

E o sistema ajusta o LP restante.

---

<img width="1887" height="939" alt="image" src="https://github.com/user-attachments/assets/5eea7c88-5cd0-4bf1-9b20-e46330c87ed6" />


# 🏅 Sistema de Elos

O projeto possui uma estrutura completa de progressão:

```text
FERRO
  ↓
BRONZE
  ↓
PRATA
  ↓
OURO
  ↓
PLATINA
  ↓
ESMERALDA
  ↓
DIAMANTE
  ↓
MESTRE
  ↓
GRÃO-MESTRE
  ↓
DESAFIANTE
```

Para os elos que possuem divisões:

```text
IV
 ↓
III
 ↓
II
 ↓
I
```

A progressão acontece automaticamente.

Exemplo:

```text
Prata IV
   ↓
Prata III
   ↓
Prata II
   ↓
Prata I
   ↓
Ouro IV
```

Isso permite que a aplicação trate não apenas o LP, mas também a progressão hierárquica do jogador.

---

# ⚔️ Filas disponíveis

O projeto trabalha com duas categorias de fila:

### Solo/Duo

Representa uma experiência ranqueada individual ou em dupla.

### Flex

Representa uma experiência ranqueada flexível.

A fila selecionada também é armazenada no histórico da partida.

---

# 📊 Sistema de estatísticas

Além de calcular o resultado individual da partida, a aplicação mantém estatísticas gerais.

Entre elas:

* Total de partidas;
* Total de vitórias;
* Total de derrotas;
* Taxa de vitória;
* Variação acumulada de LP.

Exemplo:

```text
PARTIDAS
24

VITÓRIAS
15

DERROTAS
9

WIN RATE
62%
```

A taxa de vitória é calculada através da relação entre vitórias e partidas realizadas:

```text
Vitórias ÷ Partidas × 100
```

---

# 📜 Histórico de partidas

Cada partida processada pode ser adicionada ao histórico.

O registro contém informações como:

```text
Data
Fila
Elo
Resultado
LP ganho/perdido
LP final
```

Exemplo:

```text
┌──────────────┬───────────┬──────────┬──────────┬──────────┐
│ DATA         │ FILA      │ ELO      │ RESULT.  │ LP       │
├──────────────┼───────────┼──────────┼──────────┼──────────┤
│ 10/08/2026   │ Solo/Duo  │ Ouro IV  │ Vitória  │ +25 LP   │
│ 10/08/2026   │ Solo/Duo  │ Ouro IV  │ Derrota  │ -20 LP   │
│ 10/08/2026   │ Flex      │ Ouro III │ Vitória  │ +24 LP   │
└──────────────┴───────────┴──────────┴──────────┴──────────┘
```

O sistema mantém os registros mais recentes de acordo com o limite configurado na aplicação.

---

# 💾 Persistência de dados

Um dos diferenciais do projeto é que o histórico não depende exclusivamente da sessão atual da página.

A aplicação utiliza:

```javascript
localStorage
```

para armazenar os dados localmente no navegador.

São armazenados:

* Histórico;
* Estatísticas.

Isso significa que, ao fechar e abrir novamente a página, os dados podem continuar disponíveis no mesmo navegador.

---

# 🧱 Arquitetura do projeto

O projeto possui uma arquitetura simples, porém organizada.

```text
RANKED-CALCULATOR/
│
├── index.html
│
├── variables.css
├── components.css
├── style.css
│
├── data.js
└── app.js
```

Todos os arquivos estão propositalmente na raiz do projeto.

---

# 📂 Estrutura dos arquivos

## `index.html`

É a camada responsável pela estrutura semântica da aplicação.

Contém:

* Estrutura principal;
* Formulários;
* Seletores;
* Campos de LP;
* Área de resultados;
* Estatísticas;
* Histórico;
* Modal;
* Toasts;
* Elementos de acessibilidade;
* Estrutura da interface.

O HTML representa a camada de:

> **estrutura e conteúdo.**

---

## `variables.css`

É responsável pelas variáveis globais do projeto.

Entre elas:

* Cores;
* Tipografia;
* Espaçamentos;
* Bordas;
* Sombras;
* Transições;
* Dimensões;
* Configurações visuais.

A centralização dessas informações facilita a manutenção do projeto.

Em vez de repetir:

```css
#d4af37
```

em dezenas de lugares, podemos trabalhar com variáveis:

```css
var(--color-gold)
```

Isso torna o código mais organizado e consistente.

---

## `components.css`

Responsável pelos componentes reutilizáveis da interface.

Entre eles:

* Botões;
* Cards;
* Inputs;
* Selects;
* Badges;
* Progress bars;
* Toasts;
* Modal;
* Elementos de resultado;
* Componentes de histórico.

A ideia é separar os componentes individuais da estrutura geral da página.

---

## `style.css`

É responsável pelo estilo estrutural da aplicação.

Controla principalmente:

* Layout;
* Grid;
* Flexbox;
* Seções;
* Posicionamento;
* Responsividade;
* Estrutura visual;
* Organização dos componentes.

Enquanto o `components.css` trabalha com componentes, o `style.css` trabalha com a composição geral da página.

---

# 🧠 `data.js`

O `data.js` funciona como a camada de dados estáticos da aplicação.

Ele concentra informações como:

```text
CONFIGURAÇÕES
     ↓
FILAS
     ↓
ELOS
     ↓
DIVISÕES
     ↓
PROGRESSÃO
     ↓
VALORES DE LP
     ↓
NÍVEIS DE PERFORMANCE
     ↓
TEXTOS
```

Entre os dados definidos estão:

* Ferro;
* Bronze;
* Prata;
* Ouro;
* Platina;
* Esmeralda;
* Diamante;
* Mestre;
* Grão-Mestre;
* Desafiante.

Também existem estruturas responsáveis por determinar a progressão entre os níveis.

---

# ⚙️ `app.js`

O `app.js` é o cérebro da aplicação.

É nele que acontece a maior parte da lógica.

Responsabilidades:

```text
DOM
↓
EVENTOS
↓
VALIDAÇÃO
↓
PROCESSAMENTO
↓
CÁLCULO
↓
PROGRESSÃO
↓
ESTADO
↓
INTERFACE
↓
HISTÓRICO
↓
PERSISTÊNCIA
```

O arquivo controla:

* Inicialização;
* Eventos;
* Formulário;
* Validação;
* Cálculo de LP;
* Promoção;
* Rebaixamento;
* Estatísticas;
* Histórico;
* LocalStorage;
* Toasts;
* Modal;
* Estado da aplicação.

---

# 🔄 Fluxo de funcionamento

O funcionamento geral da aplicação pode ser representado assim:

```text
                 USUÁRIO
                    │
                    ▼
          ┌──────────────────┐
          │ Preenche os dados│
          └────────┬─────────┘
                   │
                   ▼
          ┌──────────────────┐
          │    Validação     │
          └────────┬─────────┘
                   │
                   ▼
          ┌──────────────────┐
          │    app.js        │
          │                  │
          │ Processamento    │
          └────────┬─────────┘
                   │
                   ▼
          ┌──────────────────┐
          │     data.js      │
          │                  │
          │ Regras e dados   │
          └────────┬─────────┘
                   │
                   ▼
          ┌──────────────────┐
          │ Resultado final  │
          └────────┬─────────┘
                   │
        ┌──────────┴──────────┐
        ▼                     ▼
   Atualiza UI          Salva histórico
                              │
                              ▼
                       LocalStorage
```

---

# 🧮 Motor de cálculo

O cálculo foi pensado para funcionar de maneira previsível.

### Vitória

```text
LP atual + LP da vitória
```

### Derrota

```text
LP atual - LP da derrota
```

Depois disso, o sistema verifica se houve alteração de nível.

---

## Exemplo de promoção

```text
Elo atual:
Ouro IV

LP atual:
90

Vitória:
+25 LP
```

Cálculo:

```text
90 + 25 = 115
```

Resultado:

```text
Ouro III
15 LP
```

---

## Exemplo de derrota

```text
Elo atual:
Ouro IV

LP atual:
15

Derrota:
-25 LP
```

Cálculo:

```text
15 - 25 = -10
```

Resultado:

```text
Prata I
90 LP
```

---

# 📈 Barra de progresso

A interface apresenta visualmente a quantidade de LP atual.

Exemplo:

```text
0 LP                              100 LP
│──────────────────────────────────│
████████████████████░░░░░░░░░░░░░░
                  60 LP
```

Isso permite que o usuário compreenda rapidamente sua distância em relação ao próximo nível.

---

# 🎨 Identidade visual

A interface foi desenvolvida com inspiração no estilo visual de **League of Legends**.

A proposta utiliza conceitos como:

* Tons escuros;
* Dourado;
* Azul;
* Contraste elevado;
* Bordas refinadas;
* Painéis;
* Elementos luminosos;
* Gradientes;
* Hierarquia visual;
* Sensação de interface competitiva.

A inspiração é especialmente perceptível na combinação entre:

```text
DARK UI
+
GOLD ACCENTS
+
BLUE DETAILS
+
RANKED ELEMENTS
```

---

# 🖥️ Responsividade

O projeto foi pensado para diferentes tamanhos de tela.

A interface busca funcionar adequadamente em:

```text
Desktop
   ↓
Notebook
   ↓
Tablet
   ↓
Smartphone
```

O layout utiliza recursos modernos de CSS, como:

* Flexbox;
* CSS Grid;
* Media Queries;
* Unidades relativas;
* Variáveis CSS;
* Componentização visual.

---

# ♿ Acessibilidade

Embora o projeto possua uma estética bastante visual, a interface também considera princípios de acessibilidade.

Entre as práticas utilizadas estão:

* HTML semântico;
* Labels associados aos campos;
* Estados visuais;
* Contraste;
* Feedback textual;
* Estrutura lógica;
* Elementos de formulário adequadamente identificados;
* Uso de atributos ARIA quando necessários.

A intenção é evitar que a experiência dependa exclusivamente de elementos visuais.

---

# 🔐 Segurança

Como a aplicação é executada inteiramente no navegador, não existe um backend responsável por autenticação ou armazenamento remoto.

Mesmo assim, algumas precauções foram utilizadas.

Por exemplo, conteúdos inseridos dinamicamente no histórico passam por uma função de escape:

```javascript
escapeHTML()
```

Isso reduz o risco de inserir HTML arbitrário através de valores exibidos dinamicamente.

---

# 🧩 Princípios utilizados

O projeto foi desenvolvido seguindo alguns princípios importantes.

### Separação de responsabilidades

Cada arquivo possui uma função específica.

```text
HTML
→ estrutura

CSS
→ apresentação

data.js
→ dados

app.js
→ lógica
```

---

### Reutilização

Informações repetidas foram centralizadas.

Por exemplo:

```javascript
RANKS
```

em vez de espalhar informações sobre os elos pelo código.

---

### Manutenibilidade

A aplicação foi organizada para que novas funcionalidades possam ser adicionadas sem precisar reescrever todo o projeto.

---

### Estado centralizado

O `app.js` mantém um estado central:

```javascript
state
```

Esse estado representa informações como:

```text
elo atual
divisão atual
LP atual
último resultado
histórico
estatísticas
estado de cálculo
```

---

# 🚀 Possíveis evoluções

O projeto pode evoluir bastante.

Algumas possibilidades futuras:

### 🔹 Sistema de MMR

Adicionar uma simulação de MMR para determinar ganhos e perdas de LP dinamicamente.

### 🔹 Histórico avançado

Adicionar filtros por:

* Vitória;
* Derrota;
* Fila;
* Elo;
* Período.

### 🔹 Gráficos

Criar gráficos mostrando:

```text
LP × partidas
```

e:

```text
Win Rate × partidas
```

### 🔹 Simulação de sequência

Permitir que o usuário informe:

```text
10 vitórias
5 derrotas
```

e calcular a progressão final.

### 🔹 Meta de elo

Por exemplo:

```text
Atual:
Ouro IV

Objetivo:
Diamante IV
```

O sistema poderia calcular uma estimativa de partidas necessárias.

### 🔹 Simulação probabilística

Permitir definir:

```text
Win Rate: 65%
LP por vitória: +25
LP por derrota: -20
```

e estimar diferentes cenários.

### 🔹 API

Uma futura versão poderia utilizar backend para armazenar contas e históricos remotamente.

---

# 🛠️ Tecnologias utilizadas

## HTML5

Utilizado para estruturar semanticamente a aplicação.

## CSS3

Utilizado para:

* Layout;
* Responsividade;
* Animações;
* Componentes;
* Identidade visual.

## JavaScript

Responsável por toda a lógica da aplicação.

Utilizado para:

* DOM;
* Eventos;
* Cálculos;
* Estado;
* Validação;
* Histórico;
* Persistência.

## LocalStorage

Utilizado para manter os dados localmente no navegador.

---

# 📦 Como executar

Não existem dependências externas obrigatórias.

Basta baixar ou clonar o projeto.

```bash
git clone SEU_REPOSITORIO
```

Depois, abra:

```text
index.html
```

em um navegador moderno.

Também é possível utilizar uma extensão de servidor local, como o Live Server, para desenvolvimento.

---

# 📁 Estrutura final

```text
📦 ranked-calculator
│
├── 📄 index.html
│
├── 🎨 variables.css
├── 🎨 components.css
├── 🎨 style.css
│
├── ⚙️ data.js
└── ⚙️ app.js
```

---

# 🧪 Validações

A aplicação possui validações para impedir entradas inválidas.

Exemplos:

```text
LP < 0
LP > 100
```

ou:

```text
LP de vitória > 40
```

ou:

```text
LP de derrota > 40
```

Quando uma informação inválida é identificada, o sistema apresenta um feedback ao usuário.

---

# 🔔 Sistema de feedback

A aplicação possui notificações visuais para informar ações importantes.

Exemplos:

```text
✓ Vitória registrada
```

```text
✓ Calculadora redefinida
```

```text
✓ Histórico limpo
```

```text
! Dados inválidos
```

Isso evita que o usuário precise interpretar sozinho o que aconteceu após uma ação.

---

# 🧹 Organização do código

Uma preocupação importante durante o desenvolvimento foi evitar transformar o JavaScript em um arquivo completamente desorganizado.

O `app.js` foi dividido conceitualmente em áreas:

```text
01. Inicialização
02. Estado
03. DOM
04. Eventos
05. Formulário
06. Validação
07. Cálculo
08. Captura de dados
09. Processamento
10. Progressão
11. Elo anterior
12. Estado
13. Resultado
14. Próximo elo
15. Progress bar
16. Preview
17. Estado vazio
18. Loading
19. Estatísticas
20. Histórico
21. LocalStorage
22. Limpeza
23. Modal
24. Toast
25. Reset
26. Segurança
```

Essa organização facilita a leitura e manutenção.

---

# 🎯 Objetivo educacional

Além de ser uma aplicação funcional, o projeto também foi pensado como um exercício prático de desenvolvimento web.

Ele reúne diversos conceitos importantes em um único projeto:

```text
HTML
+
CSS
+
JavaScript
+
DOM
+
Eventos
+
Lógica
+
Estado
+
Persistência
+
Responsividade
+
Acessibilidade
```

Isso torna o projeto um excelente exercício para compreender como diferentes partes do desenvolvimento front-end trabalham juntas.

---

# 💡 O que este projeto demonstra?

O projeto demonstra que uma aplicação aparentemente simples pode envolver diversas camadas de desenvolvimento.

Uma calculadora de LP não é apenas:

```javascript
lp + 25
```

Existe toda uma cadeia de decisões:

```text
Entrada
 ↓
Validação
 ↓
Estado
 ↓
Regra de negócio
 ↓
Processamento
 ↓
Progressão
 ↓
Resultado
 ↓
Interface
 ↓
Histórico
 ↓
Persistência
```

Essa visão é fundamental para compreender o desenvolvimento de aplicações reais.

---

# 🏗️ Arquitetura conceitual

A arquitetura pode ser resumida em quatro grandes áreas:

```text
┌────────────────────────────────────┐
│              VIEW                  │
│            index.html              │
└────────────────┬───────────────────┘
                 │
                 ▼
┌────────────────────────────────────┐
│             STYLE                  │
│ variables.css                      │
│ components.css                     │
│ style.css                          │
└────────────────┬───────────────────┘
                 │
                 ▼
┌────────────────────────────────────┐
│              DATA                  │
│              data.js               │
└────────────────┬───────────────────┘
                 │
                 ▼
┌────────────────────────────────────┐
│             LOGIC                  │
│              app.js                │
└────────────────────────────────────┘
```

Embora seja uma aplicação pequena e sem framework, existe uma clara separação entre:

> **estrutura, apresentação, dados e lógica.**

---

# ⚔️ Resultado

O resultado final é uma aplicação web que transforma informações de partidas ranqueadas em uma experiência visual de progressão.

O usuário informa sua situação:

```text
Elo
Divisão
LP
Resultado
```

O sistema processa:

```text
LP
+
Progressão
+
Regras
```

E entrega:

```text
Novo Elo
Novo LP
Próximo nível
Estatísticas
Histórico
```

Tudo isso dentro de uma interface inspirada no universo competitivo de League of Legends.

---

# 📚 Aprendizados

Durante o desenvolvimento deste projeto, diversos conceitos podem ser praticados:

* Manipulação do DOM;
* Eventos;
* Objetos;
* Arrays;
* Funções;
* Estruturas condicionais;
* Loops;
* Validação;
* Estado;
* Persistência;
* LocalStorage;
* Componentização CSS;
* Responsividade;
* Acessibilidade;
* Organização de código;
* Separação de responsabilidades;
* Lógica de negócio.

---

# ⚠️ Aviso

Este projeto é uma **aplicação independente desenvolvida para fins educacionais e de portfólio**.

O projeto é inspirado na estética e no conceito de partidas ranqueadas de **League of Legends**, mas **não é um produto oficial da Riot Games**.

League of Legends e suas respectivas propriedades intelectuais pertencem aos seus respectivos detentores.

A calculadora não representa os valores oficiais de MMR, matchmaking ou distribuição de LP utilizados pelos sistemas internos do jogo.

---

# 👨‍💻 Desenvolvimento

Projeto desenvolvido como parte de uma jornada prática de desenvolvimento web, utilizando tecnologias fundamentais do front-end.

A proposta principal foi sair de uma simples ideia de calculadora e transformá-la em uma aplicação com:

> **interface + lógica + dados + estado + persistência.**

---

# ⭐ Conclusão

O **Ranked Calculator** é mais do que uma calculadora de LP.

Ele representa um exercício de construção de uma aplicação web completa a partir de uma regra de negócio relativamente simples.

A partir de:

```text
"Ganhei ou perdi uma partida."
```

foi construída uma aplicação capaz de:

```text
calcular
↓
processar
↓
promover
↓
rebaixar
↓
registrar
↓
persistir
↓
analisar
```

O projeto demonstra, na prática, como conceitos fundamentais de desenvolvimento web podem ser combinados para produzir uma experiência interativa, organizada e funcional.

---

## ⚔️ Ranked Calculator

**Calculate your LP. Track your progress. Climb the ranks.**

```text
        RANKED CALCULATOR
             
      ─────────────────────
      
       PLAY
        ↓
       WIN / LOSS
        ↓
       CALCULATE LP
        ↓
       CLIMB
        ↓
       REPEAT
      
      ─────────────────────
```

**Built with HTML, CSS and JavaScript.**
