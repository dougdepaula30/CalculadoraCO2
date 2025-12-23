/**
 * Motor de Cálculo
 * Realiza todos os cálculos de emissão de CO₂, comparações e créditos de carbono
 */

const Calculator = {
    /**
     * Calcula a emissão de CO₂ para um modo de transporte e distância específicos
     * @param {string} transportMode - Modo de transporte (bicycle, car, bus, truck)
     * @param {number} distance - Distância em km
     * @returns {number} Emissão em kg CO₂
     */
    calculateEmission(transportMode, distance) {
        const emissionFactor = CONFIG.EMISSION_FACTORS[transportMode];
        if (emissionFactor === undefined) {
            throw new Error(`Modo de transporte inválido: ${transportMode}`);
        }
        if (distance < 0) {
            throw new Error('Distância não pode ser negativa');
        }
        return (emissionFactor * distance);
    },

    /**
     * Calcula emissões para todos os modos de transporte
     * @param {number} distance - Distância em km
     * @returns {Object} Objeto com emissões para cada modo
     */
    calculateAllModes(distance) {
        const results = {};
        for (const mode in CONFIG.EMISSION_FACTORS) {
            results[mode] = this.calculateEmission(mode, distance);
        }
        return results;
    },

    /**
     * Calcula a economia de emissões comparado a um modo baseline
     * @param {number} selectedEmission - Emissão do modo selecionado (kg CO₂)
     * @param {number} baselineEmission - Emissão do modo baseline (kg CO₂)
     * @returns {number} Percentual de economia (0-100)
     */
    calculateSavings(selectedEmission, baselineEmission) {
        if (baselineEmission === 0) return 0;
        const savings = ((baselineEmission - selectedEmission) / baselineEmission) * 100;
        return Math.max(0, Math.min(100, savings));
    },

    /**
     * Converte kg de CO₂ para créditos de carbono
     * @param {number} kgCO2 - Quantidade em kg de CO₂
     * @returns {number} Quantidade de créditos de carbono
     */
    calculateCarbonCredits(kgCO2) {
        return kgCO2 / CONFIG.CARBON_CREDIT.conversionFactor;
    },

    /**
     * Estima o preço em R$ dos créditos de carbono
     * @param {number} credits - Quantidade de créditos
     * @returns {number} Preço em R$
     */
    estimateCreditPrice(credits) {
        return credits * CONFIG.CARBON_CREDIT.pricePerCredit;
    },

    /**
     * Realiza cálculo completo de uma viagem
     * @param {Object} tripData - Dados da viagem
     * @param {string} tripData.origin - Cidade de origem
     * @param {string} tripData.destination - Cidade de destino
     * @param {number} tripData.distance - Distância em km
     * @param {string} tripData.transportMode - Modo de transporte
     * @returns {Object} Resultado completo do cálculo
     */
    calculateTrip(tripData) {
        const { distance, transportMode } = tripData;

        // Validações
        if (!distance || distance <= 0) {
            throw new Error('Distância deve ser maior que zero');
        }
        if (!transportMode) {
            throw new Error('Modo de transporte não selecionado');
        }

        // Cálculos
        const selectedEmission = this.calculateEmission(transportMode, distance);
        const allEmissions = this.calculateAllModes(distance);
        const baselineEmission = allEmissions.car;
        const savings = this.calculateSavings(selectedEmission, baselineEmission);
        const credits = this.calculateCarbonCredits(selectedEmission);
        const creditPrice = this.estimateCreditPrice(credits);

        return {
            origin: tripData.origin,
            destination: tripData.destination,
            distance: distance,
            transportMode: transportMode,
            emission: selectedEmission,
            allEmissions: allEmissions,
            savings: savings,
            credits: credits,
            creditPrice: creditPrice,
            timestamp: new Date().toISOString()
        };
    }
};
