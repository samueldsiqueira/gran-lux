# StageKit

Componentes de palco em CSS e SVG, desenhados em vista de cima para mapas de palco, plantas de luz e riders técnicos. 81 ícones: iluminação, estrutura, backline e instrumentos de orquestra.

- Um arquivo CSS, sem JavaScript obrigatório.
- SVG puro em `viewBox` 64×64: nítido em qualquer zoom e em exportação.
- Dados e data URLs para desenhar em canvas.
- Componente React opcional.
- Sem dependências.

## Instalação

```bash
npm install stagekit-icons
```

## Uso

### CSS

```html
<link rel="stylesheet" href="node_modules/stagekit-icons/dist/stagekit.css">

<i class="sk sk-bateria"></i>
<i class="sk sk-lg sk-par-64" style="--sk-rotate: 90deg"></i>
<i class="sk sk-silhouette sk-guitarra" style="color: #e11d48"></i>
```

Com bundler:

```js
import "stagekit-icons/stagekit.css";
```

| Classe ou variável | Efeito |
|---|---|
| `sk` | base, obrigatória. 48px |
| `sk-sm`, `sk-md`, `sk-lg`, `sk-xl` | 24, 36, 72 e 128px |
| `--sk-size` | tamanho livre, ex.: `style="--sk-size: 56px"` |
| `--sk-rotate` | giro, ex.: `style="--sk-rotate: 45deg"` |
| `sk-silhouette` | só a silhueta, na cor do texto (`color`) |

Item de planta com número e legenda:

```html
<span class="sk-item">
  <i class="sk sk-microfone"></i>
  <b class="sk-badge">5</b>
  <span class="sk-label">Voz</span>
</span>
```

Cores do número: `--sk-badge-bg` e `--sk-badge-fg`.

### JavaScript

```js
import { STAGE_ICONS, stageIconDataUrl } from "stagekit-icons";

// Desenhar em canvas
const img = new Image();
img.onload = () => ctx.drawImage(img, x, y, 50, 50);
img.src = stageIconDataUrl("moving-head");

// Montar uma paleta
for (const icon of STAGE_ICONS) {
  console.log(icon.key, icon.label, icon.category);
}
```

| Export | O que é |
|---|---|
| `STAGE_ICONS` | lista de `{ key, label, category, svg }` |
| `STAGE_ICON_CATEGORIES` | categorias com rótulo |
| `STAGE_ICON_KEYS` | lista das chaves |
| `STAGE_ICON_SVG` | mapa chave → SVG |
| `getStageIcon(key)` | ícone ou `undefined` |
| `stageIconDataUrl(key)` | data URL; lança erro se a chave não existir |

Tipos TypeScript incluídos, com `StageIconKey` restrito às chaves do catálogo.

### React

```jsx
import "stagekit-icons/stagekit.css";
import { StageIcon } from "stagekit-icons/react";

<StageIcon name="bateria" size={72} rotate={90} title="Bateria" />
<StageIcon name="guitarra" silhouette style={{ color: "#e11d48" }} />
```

O componente não injeta CSS; carregue `stagekit.css` uma vez no app.

### Arquivos SVG

Cada ícone também vem como arquivo: `stagekit-icons/svg/<chave>.svg`.

## Catálogo

Convenção: vista de cima, plateia para baixo. Luz aponta para baixo; equipamento de músico fica virado para baixo. Iluminação usa contorno vermelho `#e11d48` com preenchimento `#ffe4e6`; o resto usa grafite `#2b2f33`, cinzas e um detalhe vermelho.

### Iluminação (`luz`)

| Classe | Item |
|---|---|
| `sk-par-64` | PAR 64 |
| `sk-par-led` | PAR LED |
| `sk-fresnel` | Fresnel |
| `sk-elipsoidal` | Elipsoidal |
| `sk-spot` | Refletor genérico |
| `sk-moving-head` | Moving head |
| `sk-strobo` | Strobo |
| `sk-barra-led` | Barra LED |
| `sk-set-light` | Set light |
| `sk-ribalta` | Ribalta |
| `sk-pc` | PC (plano-convexo) |
| `sk-canhao` | Canhão seguidor |
| `sk-mini-brut` | Mini brut |
| `sk-laser` | Laser |
| `sk-ciclorama` | Ciclorama |
| `sk-moving-spot` | Moving spot |
| `sk-moving-wash` | Moving wash |
| `sk-moving-beam` | Moving beam |

### Estrutura e energia (`estrutura`)

| Classe | Item |
|---|---|
| `sk-trelica` | Treliça / vara |
| `sk-tripe` | Tripé (pé de galinha) |
| `sk-arara` | Arara (T-bar) |
| `sk-mesa-luz` | Mesa de luz |
| `sk-dimmer` | Dimmer pack |
| `sk-maquina-fumaca` | Máquina de fumaça |
| `sk-ponto-energia` | Ponto de energia |
| `sk-talha` | Talha |
| `sk-caixa-sinal` | Caixa de sinal (stage box) |

### Palco e som (`palco`)

| Classe | Item |
|---|---|
| `sk-bateria` | Bateria |
| `sk-guitarra` | Guitarra |
| `sk-baixo` | Baixo |
| `sk-amplificador` | Amplificador |
| `sk-teclado` | Teclado |
| `sk-microfone` | Microfone |
| `sk-monitor` | Monitor de chão |
| `sk-caixa-pa` | Caixa de PA |
| `sk-cabine-dj` | Cabine de DJ |
| `sk-pulpito` | Púlpito |
| `sk-line-array` | Line array |
| `sk-subwoofer` | Subwoofer |
| `sk-in-ear` | In-ear (IEM) |
| `sk-direct-box` | Direct box (DI) |
| `sk-percussao` | Percussão |
| `sk-musico` | Músico |
| `sk-violao` | Violão |
| `sk-cavaquinho` | Cavaquinho |
| `sk-violino` | Violino |
| `sk-violoncelo` | Violoncelo |
| `sk-contrabaixo` | Contrabaixo acústico |
| `sk-harpa` | Harpa |
| `sk-piano-cauda` | Piano de cauda |
| `sk-piano-armario` | Piano de armário |
| `sk-acordeon` | Acordeon (sanfona) |
| `sk-saxofone` | Saxofone |
| `sk-trompete` | Trompete |
| `sk-trombone` | Trombone |
| `sk-flauta` | Flauta |
| `sk-clarinete` | Clarinete |
| `sk-cajon` | Cajón |
| `sk-pandeiro` | Pandeiro |
| `sk-surdo` | Surdo |
| `sk-triangulo` | Triângulo |
| `sk-bateria-eletronica` | Bateria eletrônica |
| `sk-marimba` | Marimba / xilofone |
| `sk-estante-partitura` | Estante de partitura |
| `sk-viola` | Viola (de arco) |
| `sk-oboe` | Oboé |
| `sk-corne-ingles` | Corne inglês |
| `sk-fagote` | Fagote |
| `sk-contrafagote` | Contrafagote |
| `sk-flautim` | Flautim (piccolo) |
| `sk-clarone` | Clarone (clarinete baixo) |
| `sk-trompa` | Trompa |
| `sk-tuba` | Tuba |
| `sk-timpanos` | Tímpanos |
| `sk-bumbo-sinfonico` | Bumbo sinfônico |
| `sk-pratos` | Pratos a dois |
| `sk-caixa-clara` | Caixa clara |
| `sk-glockenspiel` | Glockenspiel |
| `sk-vibrafone` | Vibrafone |
| `sk-sinos-tubulares` | Sinos tubulares |
| `sk-celesta` | Celesta |

## Desenvolvimento

Os desenhos ficam em `src/icons.ts`, fonte única. Todo o resto é gerado.

```bash
npm run build   # gera dist/
npm test        # build + testes
npm pack        # gera o .tgz para instalar em outro projeto
```

Para adicionar um ícone: desenhe em `src/icons.ts`, inclua em `STAGE_ICONS`, some a chave em `test/stagekit.test.mjs` e a linha no catálogo acima. O build recusa chave repetida, chave reservada e SVG com `<text>`, `<image>`, filtro, gradiente ou referência externa.

Requer Node 22.18 ou mais novo para o build. O pacote publicado roda em Node 18+ e em qualquer navegador atual.
