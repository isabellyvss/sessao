# sessão. — um streaming que acaba com a indecisão

> Projeto pessoal de **Isabelly Swiecik**, com design e código. A marca, os filmes e as séries são inventados.

**[Ver o app no ar](https://sessao-alpha.vercel.app)** · [Portfólio](https://isabellyswiecik.vercel.app) · [LinkedIn](https://www.linkedin.com/in/isabellyswiecik)

![Tela inicial do sessão.](./docs/preview.png)

| Detalhes | Player |
|---|---|
| ![Tela de detalhes](./docs/detalhes.png) | ![Player](./docs/player.png) |

---

## O problema

Em apps de streaming, a gente passa mais tempo rolando o catálogo do que assistindo. A tela inicial mostra dezenas de fileiras, e cada uma é mais uma decisão. Resultado: cansaço, maratona sem querer e aquela sensação de "não achei nada".

## A ideia

Trocar dez fileiras por **uma pergunta**: *como você quer se sentir e quanto tempo você tem?*

O app responde com **uma sugestão só, sempre com o motivo**. Não gostou? Um toque em "Outra".

## Decisões de design

| Decisão | Por quê |
|---|---|
| Uma sugestão por vez | Menos opções na tela = menos tempo decidindo. |
| O motivo aparece junto ("porque você quer rir e tem 30 min") | Sugestão explicada gera confiança. |
| "Continuar" mostra só o que falta pouco | O que você largou na metade há meses vira ruído. |
| Cada título diz **a que horas termina** | Ajuda a não virar a madrugada sem perceber. |
| Próximo episódio automático vem **desligado** | Quem decide quando parar é a pessoa, não o app. |
| Pôsteres tipográficos | Identidade própria e zero imagens de terceiros. |

## O que dá pra fazer

- **Início:** escolher sensação (rir, chorar um pouco, tensão, desligar a cabeça) e tempo (30 min, 1h, 2h+), receber a sugestão e pedir outra.
- **Detalhes:** sinopse, duração, horário de término e por que o título combina com você.
- **Player simulado:** play/pausa, barra de progresso, "Pular abertura" (1 segundo = 1 minuto do título).
- **Buscar:** busca por texto e filtros por sensação e duração.
- **Minha lista:** adicionar e remover, salva no navegador.
- **Perfil:** nome, contador de sessões e preferências (autoplay, horário de término, menos animações).

## Acessibilidade

- Botões e controles reais, navegáveis por teclado (Tab, Enter, Espaço, Esc).
- Seletores com `role="radiogroup"` e estados anunciados (`aria-checked`, `aria-pressed`, `aria-live`).
- Nos seletores de sensação e tempo, as setas trocam a opção (Home e End vão para a primeira e a última), e o Tab pula o grupo inteiro de uma vez.
- Quando os detalhes ou o player abrem, o foco vai para dentro deles, o Tab não escapa para a tela de trás e, ao fechar, o foco volta para onde você estava.
- Áreas de toque de pelo menos 44 px e contraste alto.
- Respeita `prefers-reduced-motion`, e o perfil tem a opção "Menos animações".

## Tecnologias

React 18 · Vite · CSS puro (animações sem biblioteca) · localStorage

## Rodar no seu computador

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

## Publicar na Vercel

1. Suba este repositório no GitHub.
2. Na Vercel, clique em **Add New → Project** e importe o repositório.
3. A Vercel detecta o Vite sozinha. Clique em **Deploy**.
4. Pronto: o endereço gerado é o link do app.

## Estrutura

```
src/
  App.jsx            navegação, estado global, lista e preferências
  data.js            catálogo fictício e regras de sugestão
  storage.js         leitura e gravação segura no navegador
  useDialog.js       foco e teclado nos painéis (detalhes e player)
  styles.css         visual, layout e animações
  components/
    Home.jsx         pergunta + sugestão + continuar
    Details.jsx      bottom sheet de detalhes
    Player.jsx       player simulado
    Search.jsx       busca e filtros
    MyList.jsx       minha lista
    Profile.jsx      perfil e preferências
    Poster.jsx       pôster tipográfico
    Icon.jsx         ícones em SVG
```

---

Feito com carinho em São Paulo.
