# Bruno Simas — Landing Page

Landing page pessoal. HTML + CSS puro, sem build. Conceito: **marketing e vendas, de empresário pra empresário** — lead é uma etapa, receita é o objetivo.

## Estrutura de conversão

- **Porta de entrada gratuita**: Diagnóstico dos 17 Vazamentos, direto no WhatsApp (sem formulário).
- **Escada de ofertas**: Método Oferta Direta (R$ 147, checkout Kiwify) → Consultoria (WhatsApp) → Assessoria de Marketing (destaque, WhatsApp).
- Todos os CTAs de conversa vão para o WhatsApp 47 98473-7106 com mensagem pré-preenchida específica por oferta.

## Rodar localmente

Abrir `index.html` no navegador, ou servir a pasta com qualquer servidor estático.

## Deploy

Vercel, projeto estático (sem framework). Basta importar o repo.

## Pendências

- [x] **Fotos** — img/bruno.jpg (hero) e img/bruno-2.jpg (sobre) adicionadas
- [x] **Instagram** — @brunosimasoficial
- [ ] **Copy da Consultoria** — texto do card escrito como rascunho (marcado com `[REVISAR]` no HTML); ajustar à oferta real
- [ ] **Números da seção Prova** — hoje com DADOS FICTÍCIOS (clínica de estética, R$ 48 mil → R$ 517 mil, 11%→34%, CAC R$ 412→R$ 186); trocar por cases reais antes de publicar
- [ ] **Links do footer** — Light Marketing, Política de Privacidade, Termos
- [ ] **GA4** — descomentar o bloco no `<head>` e trocar `G-XXXXXXX`
- [ ] **Meta Pixel** — descomentar o bloco no `<head>` e trocar `PIXEL_ID`
- [ ] **og:image** — subir `img/og.jpg` (1200x630) e descomentar a meta tag

## Materiais gratuitos no Drive

Mapa de Aquisição e Script de Atendimento ficaram fora da página (estratégia: menos opções). Os materiais estão no Drive e são enviados manualmente na conversa do Diagnóstico quando fizer sentido.

## Medição

Cliques em qualquer elemento com `data-event` disparam evento no GA4 e no Meta Pixel (CTAs de WhatsApp disparam `Lead`). Só funciona depois de ativar os blocos de medição no `<head>`.
