// Catálogo 100% fictício: títulos, sinopses e números inventados para o conceito.

export const MOODS = [
  { id: 'rir', label: 'Rir', emoji: 'smile' },
  { id: 'chorar', label: 'Chorar um pouco', emoji: 'drop' },
  { id: 'tensao', label: 'Tensão', emoji: 'bolt' },
  { id: 'desligar', label: 'Desligar a cabeça', emoji: 'leaf' },
];

export const TIMES = [
  { id: 'curto', label: '30 min', max: 35 },
  { id: 'medio', label: '1 hora', max: 70 },
  { id: 'longo', label: '2h ou mais', max: 999 },
];

export const MOOD_COLORS = {
  rir: ['#FFB86B', '#F7D27A'],
  chorar: ['#A9C7FF', '#C9B8FF'],
  tensao: ['#FF8A7A', '#FF9F8A'],
  desligar: ['#9FE0B8', '#B8E89F'],
};

const t = (id, title, mood, kind, minutes, year, synopsis, c = 0) => ({
  id, title, mood, kind, minutes, year, synopsis, color: MOOD_COLORS[mood][c],
});

export const CATALOG = [
  t('pequenos-furtos', 'Pequenos Furtos', 'rir', 'Série · Comédia', 24, 2026, 'Dois irmãos atrapalhados tentam devolver tudo o que roubaram sem que a vizinhança perceba.'),
  t('vizinhos', 'Vizinhos', 'rir', 'Sitcom', 22, 2025, 'Um prédio de seis andares, um interfone quebrado e nenhuma privacidade.', 1),
  t('cozinha-de-familia', 'Cozinha de Família', 'rir', 'Série · Comédia', 58, 2024, 'Três gerações dividem uma cozinha pequena e um restaurante que nunca dá lucro.', 1),
  t('o-estagiario-2', 'O Estagiário 2', 'rir', 'Especial de comédia', 55, 2026, 'Uma hora de stand-up sobre o primeiro emprego, o crachá e o café da firma.'),
  t('casamento-no-interior', 'Casamento no Interior', 'rir', 'Filme · Comédia', 112, 2023, 'A noiva é da capital, a família do noivo não perde uma festa. O que pode dar errado?'),
  t('ferias-erradas', 'Férias Erradas', 'rir', 'Filme · Comédia', 100, 2025, 'Ele comprou a passagem para a cidade com o nome certo, no país errado.', 1),

  t('cartas', 'Cartas', 'chorar', 'Curta-metragem', 28, 2026, 'Uma carteira de bairro descobre que uma senhora escreve para si mesma há trinta anos.', 1),
  t('volta-pra-casa', 'Volta pra Casa', 'chorar', 'Série · Drama', 30, 2025, 'Depois de dez anos fora, Lia volta para cuidar do pai e da padaria da família.'),
  t('tres-veroes', 'Três Verões', 'chorar', 'Filme · Drama', 65, 2024, 'Três amigas, três verões na mesma praia e tudo o que muda entre eles.'),
  t('avo', 'Avó', 'chorar', 'Documentário', 58, 2026, 'Netos de todo o país contam a receita que aprenderam com a avó.', 1),
  t('mare-baixa', 'Maré Baixa', 'chorar', 'Filme · Drama', 130, 2025, 'Um pescador e o filho tentam salvar o barco da família antes da última temporada.'),
  t('o-ultimo-turno', 'O Último Turno', 'chorar', 'Filme · Drama', 118, 2024, 'A última noite de uma enfermeira antes de se aposentar.', 1),

  t('sinal-fraco', 'Sinal Fraco', 'tensao', 'Série · Suspense', 26, 2026, 'Uma rádio de cidade pequena começa a receber chamadas do dia seguinte.'),
  t('porta-9', 'Porta 9', 'tensao', 'Série · Mistério', 29, 2025, 'Num hotel com oito andares, alguém insiste em ir ao nono.', 1),
  t('ninguem-saiu', 'Ninguém Saiu', 'tensao', 'Filme · Suspense', 62, 2026, 'Uma festa termina, as portas trancam e as câmeras mostram que ninguém saiu.'),
  t('turno-da-noite', 'Turno da Noite', 'tensao', 'Série · Policial', 55, 2024, 'Dois detetives só trabalham das 22h às 6h, e a cidade muda nesse horário.', 1),
  t('o-cofre', 'O Cofre', 'tensao', 'Filme · Assalto', 125, 2025, 'Seis especialistas, um banco antigo e um plano com um defeito que ninguém viu.'),
  t('estrada-40', 'Estrada 40', 'tensao', 'Filme · Thriller', 110, 2023, 'Uma carona noturna que parecia uma boa ideia.', 1),

  t('jardins-do-mundo', 'Jardins do Mundo', 'desligar', 'Documentário', 25, 2025, 'Jardineiros mostram, sem pressa, os jardins que cuidam há décadas.'),
  t('massa-caseira', 'Massa Caseira', 'desligar', 'Culinária', 22, 2026, 'Uma receita de massa por episódio, do zero, sem máquina.', 1),
  t('ilhas', 'Ilhas', 'desligar', 'Documentário', 50, 2024, 'Uma viagem lenta por ilhas onde quase nada acontece, e é isso que é bom.'),
  t('reforma-rapida', 'Reforma Rápida', 'desligar', 'Reality', 45, 2026, 'Um cômodo, um fim de semana e um orçamento apertado.', 1),
  t('planeta-azul-profundo', 'Planeta Azul Profundo', 'desligar', 'Documentário', 105, 2025, 'As criaturas mais estranhas do fundo do mar, em silêncio e câmera lenta.'),
  t('maratona-massa', 'Maratona Massa Caseira', 'desligar', '5 episódios', 110, 2026, 'Cinco episódios seguidos para quem quer cozinhar o domingo inteiro.', 1),
];

export const CONTINUE = [
  { id: 'sinal-fraco', label: 'T1:E6', left: 12, progress: 0.78 },
  { id: 'tres-veroes', label: 'Filme', left: 25, progress: 0.62 },
];

export const byId = (id) => CATALOG.find((x) => x.id === id);

export function formatMinutes(m) {
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? `${h}h${String(r).padStart(2, '0')}` : `${h}h`;
}

export function endsAt(minutes, now = new Date()) {
  const d = new Date(now.getTime() + minutes * 60000);
  return `${d.getHours()}h${String(d.getMinutes()).padStart(2, '0')}`;
}

export function suggestionsFor(moodId, timeId) {
  const time = TIMES.find((x) => x.id === timeId);
  const min = timeId === 'longo' ? 70 : timeId === 'medio' ? 36 : 0;
  return CATALOG.filter((x) => x.mood === moodId && x.minutes <= time.max && x.minutes >= min);
}
