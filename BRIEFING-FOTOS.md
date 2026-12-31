# Miradas — fotos e materiais para enviar

## Prioridade 1 — capa

**Arquivo:** `public/images/boda-portada.jpg`  
**Formato:** horizontal, 1600 × 1000 px ou maior, JPG.

Casal mexicano no dia do casamento, abraçado ou sorrindo, luz natural suave, decoração elegante e tons quentes. Enquadrar o casal no centro, com espaço ao redor para recortes. Evitar textos, marcas e poses muito rígidas.

## Prioridade 2 — demonstração do produto

1. **`public/images/mesa-qr.jpg`** — horizontal 1400 × 1000 px. Plaquinha real de mesa ao lado de flores e taças, com espaço frontal para inserir o QR gerado pelo projeto. Não gerar um QR dentro da foto.
2. **`public/images/convidado-celular.jpg`** — vertical 1000 × 1400 px. Mãos de convidado segurando um celular em uma festa, tela visível e sem reflexos fortes. A interface pode ser aplicada depois.
3. **`public/images/brinde.jpg`** — horizontal 1400 × 1000 px. Amigos brindando espontaneamente, luz quente e clima de celebração.

## Prioridade 3 — desafios e bônus

4. **`public/images/tres-geracoes.jpg`** — vertical 1000 × 1300 px. Três gerações da família juntas durante a festa, expressões naturais.
5. **`public/images/pista.jpg`** — horizontal 1400 × 1000 px. Convidados dançando, com luz de festa e movimento natural.
6. **`public/images/album.jpg`** — horizontal 1400 × 1000 px. Álbum impresso aberto com fotos de casamento, fundo neutro e espaço para mostrar uma mensagem.

As imagens são um briefing de produção. Quando forem entregues, podem substituir as fotos ilustrativas atuais em `app/page.jsx` e `app/landing-elements.jsx`.

## Depoimentos reais

Envie os prints originais de clientes da Miradas com autorização para publicação, ou o texto original e o nome de exibição autorizado. Inclua a data se quiser mostrá-la. Não inclua telefones ou outros dados pessoais. A tradução deve preservar o sentido e identificar a versão em espanhol como tradução quando necessário.

Coloque os arquivos finais em `public/testimonials/` e registre-os em `app/testimonials.json`, por exemplo:

```json
[
  {
    "name": "Nome autorizado",
    "event": "Boda",
    "quote": "Tradução aprovada do depoimento real",
    "image": "/testimonials/print-01.jpg",
    "alt": "Depoimento traduzido"
  }
]
```

O exemplo mostra apenas o formato. A lista começa vazia para evitar atribuir à Miradas depoimentos de outra empresa.

## Vídeo

Coloque o vídeo autorizado em `public/videos/miradas-demo.mp4`. O layout usa uma prévia ilustrativa até a reprodução. Atualize o crédito de música em `app/page.jsx` conforme a faixa efetivamente usada.

## QR Code

O QR da seção de etapas aponta para a demonstração local. O painel `/panel` gera o QR imprimível para a rota `/demo`. A demonstração armazena uploads no dispositivo e não compartilha arquivos entre convidados. Um serviço de armazenamento e álbum por evento é necessário para uso real.

## Oferta

O contador começa em 15 minutos a cada carregamento. Ao zerar, a seleção de planos fica bloqueada até recarregar a página. O reinício por F5 foi solicitado e está explícito neste comportamento. Antes de publicar, confira se as condições comerciais exibidas correspondem à oferta real.
