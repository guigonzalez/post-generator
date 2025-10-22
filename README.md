# Gerador de Posts Instagram

Uma ferramenta simples e poderosa para criar posts profissionais para Instagram com design personalizado e exportação para imagem.

## Características

- **Editor Visual Intuitivo**: Edite título, subtítulo, descrição e badge em tempo real
- **Ícones Lucide**: Escolha entre 18 ícones profissionais para substituir o badge de texto
- **Cores Harmonizadas**: Esquema de cores automático que se adapta ao gradiente escolhido
- **Upload em Massa**: Importe múltiplos slides de uma vez via JSON
- **Visualização em Galeria**: Veja todos os slides juntos antes de exportar
- **Sistema de Carrossel**: Crie múltiplos slides para posts em carrossel
- **5 Gradientes Pré-definidos**: Escolha entre purple, blue, pink, orange e green
- **Exportação em Alta Qualidade**: Exporte slides individuais ou todos de uma vez em formato PNG (1080x1080px)
- **Preview em Tempo Real**: Veja as mudanças instantaneamente
- **Sem Banco de Dados**: Funciona completamente no navegador

## Tecnologias

- **React** - Framework JavaScript
- **Vite** - Build tool
- **Tailwind CSS** - Estilização
- **shadcn/ui** - Componentes UI
- **html-to-image** - Exportação para imagem
- **lucide-react** - Ícones

## Instalação

```bash
npm install
```

## Executar

```bash
npm run dev
```

Acesse `http://localhost:5173` no navegador.

## Build para Produção

```bash
npm run build
```

Os arquivos de produção estarão na pasta `dist/`.

## Como Usar

### Editor Individual

1. **Adicionar Slides**: Clique em "Novo Slide" para adicionar mais slides ao carrossel
2. **Editar Conteúdo**: Preencha os campos do editor (Badge/Ícone, Título, Subtítulo, Descrição)
3. **Escolher Ícone**: Selecione um dos 18 ícones disponíveis ou use texto no badge
4. **Escolher Gradiente**: Selecione uma das 5 opções de gradiente de fundo (as cores se ajustam automaticamente)
5. **Navegar**: Use os botões "Anterior" e "Próximo" ou os indicadores de slide
6. **Exportar**:
   - "Exportar Slide Atual" - Baixa apenas o slide em visualização
   - "Exportar Todos" - Baixa todos os slides do carrossel

### Upload em Massa

1. **Clique em "Upload em Massa"** no topo da página
2. **Prepare seu JSON**: Use o formato do arquivo `example-slides.json` como referência
3. **Carregue o arquivo** ou cole o JSON diretamente
4. **Clique em "Importar Slides"** - Todos os slides serão criados automaticamente

**Formato JSON:**
```json
[
  {
    "badge": "Texto do Badge",
    "icon": "Rocket",
    "title": "Título Principal",
    "subtitle": "Subtítulo",
    "description": "Descrição completa",
    "gradient": "purple"
  }
]
```

**Ícones disponíveis:** Sparkles, Rocket, Zap, Heart, Star, TrendingUp, Code, Lightbulb, Target, Award, Coffee, Music, Camera, Palette, Book, MessageCircle, Users, Globe

**Gradientes disponíveis:** purple, blue, pink, orange, green

### Visualização em Galeria

1. **Clique em "Ver Todos"** para abrir a visualização em galeria
2. **Revise todos os slides** em uma grade organizada
3. **Edite slides individuais** clicando no ícone de lápis
4. **Baixe slides individuais** ou **todos de uma vez**
5. **Feche a galeria** para voltar ao editor

## Estrutura do Projeto

```
geradordeposts/
├── src/
│   ├── components/
│   │   ├── ui/              # Componentes shadcn/ui
│   │   │   ├── button.jsx
│   │   │   ├── card.jsx
│   │   │   ├── input.jsx
│   │   │   └── textarea.jsx
│   │   ├── PostPreview.jsx  # Componente de preview do post
│   │   ├── BulkUpload.jsx   # Modal de upload em massa
│   │   └── GalleryView.jsx  # Visualização em galeria
│   ├── lib/
│   │   └── utils.js         # Utilitários (cn function)
│   ├── App.jsx              # Componente principal
│   ├── main.jsx             # Entry point
│   └── index.css            # Estilos globais
├── example-slides.json      # Exemplo de JSON para upload
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Personalização

### Adicionar Novos Ícones

1. Importe o ícone do Lucide React em `src/App.jsx`:
```javascript
import { NovoIcone } from 'lucide-react'
```

2. Adicione ao array `availableIcons`:
```javascript
const availableIcons = [
  // ... ícones existentes
  { name: 'NovoIcone', component: NovoIcone },
]
```

### Adicionar Novos Gradientes

1. Edite o objeto `gradients` em `src/components/PostPreview.jsx`:
```javascript
const gradients = {
  purple: 'bg-gradient-to-br from-blue-600 via-purple-600 to-purple-700',
  // Adicione novos gradientes aqui
  custom: 'bg-gradient-to-br from-yellow-500 to-red-500',
}
```

2. Adicione o esquema de cores correspondente em `colorSchemes`:
```javascript
const colorSchemes = {
  // ... esquemas existentes
  custom: {
    badge: 'bg-yellow-500',
    title: 'text-yellow-700',
    subtitle: 'text-amber-900',
    description: 'text-gray-700',
    icon: 'text-yellow-600'
  }
}
```

3. Atualize o seletor de gradientes em `src/App.jsx`.

### Modificar Dimensões do Post

Por padrão, os posts são exportados em 1080x1080px (formato quadrado do Instagram). Para alterar, edite:

- Width/Height no `PostPreview.jsx` (linha 58)
- Parâmetros de exportação em `App.jsx` (função `exportToImage`)

## Licença

MIT
