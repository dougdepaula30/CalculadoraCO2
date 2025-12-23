/**
 * Configuração e Inicialização
 * Define fatores de emissão, modos de transporte e configurações de créditos de carbono
 */

const CONFIG = {
    /**
     * Fatores de emissão por modo de transporte (kg CO₂/km)
     * Baseado em dados de agências ambientais internacionais
     */
    EMISSION_FACTORS: {
        bicycle: 0,           // Bicicleta: zero emissão
        car: 0.12,            // Carro: 120g CO₂/km
        bus: 0.089,           // Ônibus: 89g CO₂/km
        truck: 0.96           // Caminhão: 960g CO₂/km
    },

    /**
     * Metadados dos modos de transporte
     */
    TRANSPORT_MODES: {
        bicycle: {
            label: 'Bicicleta',
            icon: '🚴',
            color: '#10b981',
            description: 'Transporte sustentável com zero emissões'
        },
        car: {
            label: 'Carro',
            icon: '🚗',
            color: '#ef4444',
            description: 'Transporte individual com emissões moderadas'
        },
        bus: {
            label: 'Ônibus',
            icon: '🚌',
            color: '#3b82f6',
            description: 'Transporte coletivo com baixas emissões per capita'
        },
        truck: {
            label: 'Caminhão',
            icon: '🚚',
            color: '#f59e0b',
            description: 'Transporte de carga com altas emissões'
        }
    },

    /**
     * Configuração de créditos de carbono
     */
    CARBON_CREDIT: {
        pricePerCredit: 25.00,  // Preço em R$ por crédito de carbono
        conversionFactor: 1000  // 1 crédito = 1000 kg CO₂
    },

    /**
     * Popula o datalist com cidades disponíveis
     */
    populateDatalist() {
        const datalist = document.getElementById('cities-list');
        if (!datalist) return;

        const cities = RoutesDB.getAllCities();
        datalist.innerHTML = '';

        cities.forEach(city => {
            const option = document.createElement('option');
            option.value = city;
            datalist.appendChild(option);
        });
    },

    /**
     * Configura o autopreenchimento inteligente de distância
     */
    setupDistanceAutofill() {
        const originInput = document.getElementById('origin');
        const destinationInput = document.getElementById('destination');
        const distanceInput = document.getElementById('distance');
        const manualDistanceCheckbox = document.getElementById('manual-distance');

        if (!originInput || !destinationInput || !distanceInput) return;

        /**
         * Função para atualizar distância automaticamente
         */
        const updateDistance = () => {
            if (manualDistanceCheckbox.checked) {
                distanceInput.removeAttribute('readonly');
                distanceInput.focus();
                return;
            }

            const origin = originInput.value.trim();
            const destination = destinationInput.value.trim();

            if (origin && destination) {
                const distance = RoutesDB.findDistance(origin, destination);
                if (distance !== null) {
                    distanceInput.value = distance;
                    distanceInput.setAttribute('readonly', 'readonly');
                } else {
                    distanceInput.value = '';
                    distanceInput.removeAttribute('readonly');
                }
            } else {
                distanceInput.value = '';
                distanceInput.setAttribute('readonly', 'readonly');
            }
        };

        /**
         * Event listeners para atualização automática
         */
        originInput.addEventListener('change', updateDistance);
        destinationInput.addEventListener('change', updateDistance);

        /**
         * Toggle para entrada manual de distância
         */
        manualDistanceCheckbox.addEventListener('change', () => {
            if (manualDistanceCheckbox.checked) {
                distanceInput.removeAttribute('readonly');
                distanceInput.value = '';
                distanceInput.focus();
            } else {
                distanceInput.setAttribute('readonly', 'readonly');
                updateDistance();
            }
        });
    }
};

/**
 * Inicializa configurações quando o DOM está pronto
 */
document.addEventListener('DOMContentLoaded', () => {
    CONFIG.populateDatalist();
    CONFIG.setupDistanceAutofill();
});
