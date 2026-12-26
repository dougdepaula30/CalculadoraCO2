# 🌿 Calculadora de Emissão de CO₂

Projeto de estudo baseado no trabalho de Leonardo Oliveira (Bootcamp GitHub Copilot DIO), com adaptações de acessibilidade de Douglas Gonçalves de Paula.

Uma aplicação web moderna e responsiva para calcular a quantidade de dióxido de carbono emitida em viagens, comparar diferentes modos de transporte e descobrir como contribuir para um planeta mais sustentável.

**Desenvolvido para o Bootcamp de GitHub Copilot - DIO**

---

## 📋 Visão Geral

A Calculadora de Emissão de CO₂ é uma ferramenta interativa que permite aos usuários:

- Calcular emissões de CO₂ para diferentes modos de transporte
- Comparar o impacto ambiental de diferentes rotas
- Entender o conceito de créditos de carbono
- Tomar decisões mais sustentáveis em suas viagens

---

## ✨ Funcionalidades Principais

- **Cálculo de Emissões**: Calcule emissões de CO₂ para diferentes modos de transporte
- **Autopreenchimento de Distância**: Função inteligente que preenche automaticamente a distância entre cidades conhecidas
- **Comparação de Transportes**: Compare 4 modos de transporte (bicicleta, carro, ônibus, caminhão)
- **Créditos de Carbono**: Calcule quantos créditos de carbono sua viagem requer
- **Estimativa de Preços**: Veja o valor estimado em R$ dos créditos de carbono
- **Interface Responsiva**: Design moderno e responsivo para desktop e mobile

---

## 🏗️ Estrutura do Projeto

```
calculadora-carbono/
├── index.html             # Estrutura HTML semântica
├── css/
│   └── style.css          # Estilos CSS modernos com variáveis
├── js/
│   ├── routes-data.js     # Base de dados de rotas brasileiras
│   ├── config.js          # Configurações e fatores de emissão
│   ├── calculator.js      # Lógica de cálculo
│   ├── ui.js              # Gerenciador de UI e renderização
│   └── app.js             # Inicialização e manipulação de eventos
├── README.md              # Documentação
└── LICENSE                # Licença do projeto
```

---

## 📝 Detalhamento dos Arquivos

### 1. index.html - Estrutura Semântica HTML5

Estrutura semântica com:
- **Header**: Título com emoji de folha e subtítulo explicativo
- **Form Principal** (id="calculator-form"):
  - Inputs de origem e destino com datalist para autocompletar cidades
  - Input de distância (readonly) que é preenchido automaticamente
  - Checkbox para inserir distância manualmente
  - Seletor de modo de transporte com 4 radio buttons em grid visual
  - Botão de submissão "Calcular Emissão"
- **Seções de Resultados** (ocultas por padrão):
  - Seção de resultados (#results)
  - Seção de comparação (#comparison)
  - Seção de créditos de carbono (#carbon-credits)
- **Footer**: Créditos do desenvolvedor
- **Scripts**: 5 arquivos JavaScript carregados em ordem específica

### 2. css/style.css - Estilos Modernos

Inclui:
- **Variáveis CSS**:
  - Paleta eco-friendly (#10b981 primária, #059669 secundária, #34d399 acentuada)
  - Escala de espaçamento (xs até xl: 0.5rem a 3rem)
  - Sombras (sm, md, lg) e bordas arredondadas
- **Componentes**:
  - Header com fundo branco e sombra
  - Formulário com cartões e input styling
  - Grade de transporte (4 colunas desktop, 2 mobile)
  - Botão com efeito hover
  - Animação spinner para carregamento
  - Animação fadeIn para seções de resultado
- **Design Responsivo**:
  - Media queries para mobile (max-width: 767px)
  - Media queries para desktop (min-width: 768px)

### 3. js/routes-data.js - Base de Dados de Rotas

RoutesDB Object com:
- 40 rotas populares brasileiras (capitais, regiões)
- Método `getAllCities()`: retorna lista única e ordenada de cidades
- Método `findDistance(origin, destination)`: busca distância entre dois pontos

### 4. js/config.js - Configuração e Inicialização

CONFIG Object contendo:
- **EMISSION_FACTORS**: fatores de emissão por modo (kg CO₂/km)
  - Bicicleta: 0 kg/km
  - Carro: 0.12 kg/km
  - Ônibus: 0.089 kg/km
  - Caminhão: 0.96 kg/km
- **TRANSPORT_MODES**: metadados (label, ícone, cor)
- **CARBON_CREDIT**: preço e conversão de créditos
- `populateDatalist()`: popula datalist com cidades
- `setupDistanceAutofill()`: setup de autopreenchimento inteligente

### 5. js/calculator.js - Motor de Cálculo

Calculator Object com métodos:
- `calculateEmission()`: calcula emissão para modo/distância
- `calculateAllModes()`: compara todos os modos
- `calculateSavings()`: calcula economia vs baseline
- `calculateCarbonCredits()`: converte kg para créditos
- `estimateCreditPrice()`: estima preço em R$
- `calculateTrip()`: realiza cálculo completo

### 6. js/ui.js - Gerenciador de UI

Métodos de Utilidade:
- `formatNumber()`: formata com locale pt-BR
- `formatCurrency()`: formata como R$
- `showElement/hideElement()`: gerencia classe hidden
- `scrollToElement()`: scroll suave

Métodos de Renderização:
- `renderResults()`: cards de resultado
- `renderComparison()`: grid de comparação com barras coloridas
- `renderCarbonCredits()`: informações de créditos

Controle de Estado:
- `showLoading/hideLoading()`: gerencia estado de carregamento

### 7. js/app.js - Inicialização e Eventos

- DOMContentLoaded: inicializa aplicação
- Submit Handler: processa formulário com validação
- Try-catch: tratamento de erros
- setTimeout: simula processamento (1500ms)
- Renderização: exibe resultados em sequência

---

## 🚀 Como Usar

1. **Abrir a aplicação**: Abra `index.html` em um navegador moderno
2. **Preencher origem e destino**: Digite cidades brasileiras (autocomplete disponível)
3. **Selecionar modo de transporte**: Escolha entre bicicleta, carro, ônibus ou caminhão
4. **Distância automática**: A distância é preenchida automaticamente para rotas conhecidas
5. **Inserir manualmente**: Marque "Inserir distância manualmente" se necessário
6. **Calcular**: Clique em "Calcular Emissão"
7. **Ver resultados**: Analise emissões, comparações e créditos de carbono

---

## 📊 Exemplo de Resultado

**Rota**: São Paulo, SP → Rio de Janeiro, RJ  
**Distância**: 430 km  
**Modo**: Carro  
**Emissão CO₂**: 51.6 kg  
**Economia vs Ônibus**: 19.9% menos emissão  
**Créditos Necessários**: 0.0516 créditos

---

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Semântica e estrutura
- **CSS3**: Variáveis CSS, Grid, Flexbox, Animações
- **JavaScript Vanilla**: Sem dependências externas
- **Locale PT-BR**: Formatação brasileira

---

## 💻 Requisitos

- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Suporte a ES6+
- Suporte a CSS Grid e Flexbox

---

## 📱 Design Responsivo

- **Mobile First**: Otimizado para dispositivos móveis
- **Desktop**: Experiência completa em telas maiores
- **Acessibilidade**: Estrutura semântica e contraste adequado

---

## 🎨 Paleta de Cores

| Cor | Código | Uso |
|-----|--------|-----|
| Verde Eco | #10b981 | Primária |
| Verde Escuro | #059669 | Secundária |
| Verde Claro | #34d399 | Acentuada |
| Vermelho | #ef4444 | Perigo |
| Amarelo | #f59e0b | Aviso |
| Azul | #3b82f6 | Informação |

---

## 📈 Fatores de Emissão

Os fatores de emissão utilizados são baseados em dados de agências ambientais internacionais:

| Modo | Emissão | Observação |
|------|---------|-----------|
| Bicicleta | 0 kg/km | Zero emissão |
| Ônibus | 0.089 kg/km | Mais eficiente |
| Carro | 0.12 kg/km | Moderado |
| Caminhão | 0.96 kg/km | Mais poluente |

---

## 🎯 Próximas Melhorias

- [ ] Adicionar mais rotas brasileiras
- [ ] Integração com API de distância real
- [ ] Dashboard de histórico de cálculos
- [ ] Integração com sistema de compensação de carbono
- [ ] PWA para acesso offline
- [ ] Testes unitários e integração

---

## 👨‍💻 Autor

**Leonardo Oliveira** - Projeto GitHub Copilot Bootcamp DIO

---

## 📄 Licença

Este projeto está licenciado sob a Licença MIT. Veja o arquivo LICENSE para detalhes.

---

## 📞 Contato

Para dúvidas ou sugestões, entre em contato através do repositório GitHub.

---

**Desenvolvido com ❤️ para um planeta mais sustentável**
