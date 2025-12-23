/**
 * Gerenciador de Interface e Renderização
 * Responsável por toda a interação visual e atualização do DOM
 */

const UI = {
    /**
     * Formata número com locale pt-BR
     * @param {number} value - Valor a formatar
     * @param {number} decimals - Número de casas decimais
     * @returns {string} Número formatado
     */
    formatNumber(value, decimals = 2) {
        return new Intl.NumberFormat('pt-BR', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        }).format(value);
    },

    /**
     * Formata valor como moeda em R$
     * @param {number} value - Valor a formatar
     * @returns {string} Valor formatado em R$
     */
    formatCurrency(value) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value);
    },

    /**
     * Exibe um elemento removendo a classe 'hidden'
     * @param {HTMLElement|string} element - Elemento ou ID do elemento
     */
    showElement(element) {
        const el = typeof element === 'string' ? document.getElementById(element) : element;
        if (el) el.classList.remove('hidden');
    },

    /**
     * Oculta um elemento adicionando a classe 'hidden'
     * @param {HTMLElement|string} element - Elemento ou ID do elemento
     */
    hideElement(element) {
        const el = typeof element === 'string' ? document.getElementById(element) : element;
        if (el) el.classList.add('hidden');
    },

    /**
     * Realiza scroll suave para um elemento
     * @param {HTMLElement|string} element - Elemento ou ID do elemento
     */
    scrollToElement(element) {
        const el = typeof element === 'string' ? document.getElementById(element) : element;
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    },

    /**
     * Exibe o indicador de carregamento
     */
    showLoading() {
        this.showElement('loading');
    },

    /**
     * Oculta o indicador de carregamento
     */
    hideLoading() {
        this.hideElement('loading');
    },

    /**
     * Renderiza os resultados da emissão
     * @param {Object} result - Resultado do cálculo
     */
    renderResults(result) {
        const resultsContent = document.getElementById('results-content');
        if (!resultsContent) return;

        const transportMode = CONFIG.TRANSPORT_MODES[result.transportMode];
        const emissionValue = this.formatNumber(result.emission, 3);

        resultsContent.innerHTML = `
            <div class="result-card">
                <div class="result-card__label">Modo de Transporte</div>
                <div class="result-card__value">${transportMode.icon}</div>
                <div class="result-card__unit">${transportMode.label}</div>
            </div>
            <div class="result-card">
                <div class="result-card__label">Distância</div>
                <div class="result-card__value">${this.formatNumber(result.distance, 1)}</div>
                <div class="result-card__unit">km</div>
            </div>
            <div class="result-card">
                <div class="result-card__label">Emissão de CO₂</div>
                <div class="result-card__value">${emissionValue}</div>
                <div class="result-card__unit">kg CO₂</div>
            </div>
            <div class="result-card">
                <div class="result-card__label">Economia vs Carro</div>
                <div class="result-card__value">${this.formatNumber(result.savings, 1)}</div>
                <div class="result-card__unit">%</div>
            </div>
        `;

        this.showElement('results');
        this.scrollToElement('results');
    },

    /**
     * Renderiza a comparação entre modos de transporte
     * @param {Object} result - Resultado do cálculo
     */
    renderComparison(result) {
        const comparisonContent = document.getElementById('comparison-content');
        if (!comparisonContent) return;

        const maxEmission = Math.max(...Object.values(result.allEmissions));
        let html = '';

        for (const [mode, emission] of Object.entries(result.allEmissions)) {
            const transportMode = CONFIG.TRANSPORT_MODES[mode];
            const percentage = (emission / maxEmission) * 100;
            const isSelected = mode === result.transportMode;
            const selectedClass = isSelected ? 'style="opacity: 1;"' : 'style="opacity: 0.6;"';

            html += `
                <div class="comparison-item" ${selectedClass}>
                    <div class="comparison-icon">${transportMode.icon}</div>
                    <div class="comparison-info">
                        <div class="comparison-name">${transportMode.label}</div>
                        <div class="comparison-bar-container">
                            <div class="comparison-bar" style="width: ${percentage}%; background-color: ${transportMode.color};"></div>
                        </div>
                        <div class="comparison-value">${this.formatNumber(emission, 3)} kg CO₂</div>
                    </div>
                </div>
            `;
        }

        html += `
            <div class="comparison-tip">
                💡 <strong>Dica:</strong> O ônibus é uma excelente opção para reduzir emissões de CO₂ em viagens longas, 
                especialmente em comparação com carros particulares. Considere usar transporte coletivo sempre que possível!
            </div>
        `;

        comparisonContent.innerHTML = html;
        this.showElement('comparison');
    },

    /**
     * Renderiza informações sobre créditos de carbono
     * @param {Object} result - Resultado do cálculo
     */
    renderCarbonCredits(result) {
        const creditsContent = document.getElementById('credits-content');
        if (!creditsContent) return;

        const credits = this.formatNumber(result.credits, 4);
        const price = this.formatCurrency(result.creditPrice);

        creditsContent.innerHTML = `
            <div class="credits-card">
                <div class="credits-card__label">Créditos de Carbono Necessários</div>
                <div class="credits-card__value">${credits}</div>
            </div>
            <div class="credits-card">
                <div class="credits-card__label">Valor Estimado em R$</div>
                <div class="credits-card__value">${price}</div>
            </div>
            <div class="credits-info-box">
                <p>
                    <strong>O que são créditos de carbono?</strong><br>
                    Créditos de carbono são certificados que representam a redução ou remoção de uma tonelada de CO₂ 
                    (ou equivalente em gases de efeito estufa) da atmosfera. Você pode compensar suas emissões 
                    investindo em projetos de energia renovável, reflorestamento ou eficiência energética.
                </p>
            </div>
            <button class="credits-button" onclick="alert('Funcionalidade de compra de créditos em desenvolvimento!')">
                Compensar Emissões
            </button>
        `;

        this.showElement('carbon-credits');
    },

    /**
     * Limpa todos os resultados
     */
    clearResults() {
        this.hideElement('results');
        this.hideElement('comparison');
        this.hideElement('carbon-credits');
    }
};
