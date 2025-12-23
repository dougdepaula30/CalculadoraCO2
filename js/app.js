/**
 * Inicialização e Manipulação de Eventos
 * Gerencia o fluxo principal da aplicação
 */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('calculator-form');

    if (!form) {
        console.error('Formulário não encontrado!');
        return;
    }

    /**
     * Handler para submissão do formulário
     */
    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        try {
            // Limpa resultados anteriores
            UI.clearResults();

            // Coleta dados do formulário
            const origin = document.getElementById('origin').value.trim();
            const destination = document.getElementById('destination').value.trim();
            const distance = parseFloat(document.getElementById('distance').value);
            const transportMode = document.querySelector('input[name="transport"]:checked')?.value;

            // Validações
            if (!origin) {
                throw new Error('Por favor, selecione a cidade de origem');
            }
            if (!destination) {
                throw new Error('Por favor, selecione a cidade de destino');
            }
            if (!distance || distance <= 0) {
                throw new Error('Por favor, insira uma distância válida');
            }
            if (!transportMode) {
                throw new Error('Por favor, selecione um modo de transporte');
            }

            // Exibe indicador de carregamento
            UI.showLoading();

            // Simula processamento (1500ms)
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Realiza cálculo
            const result = Calculator.calculateTrip({
                origin,
                destination,
                distance,
                transportMode
            });

            // Oculta indicador de carregamento
            UI.hideLoading();

            // Renderiza resultados em sequência
            setTimeout(() => UI.renderResults(result), 200);
            setTimeout(() => UI.renderComparison(result), 600);
            setTimeout(() => UI.renderCarbonCredits(result), 1000);

            // Log para debug
            console.log('Cálculo realizado com sucesso:', result);

        } catch (error) {
            // Oculta indicador de carregamento
            UI.hideLoading();

            // Exibe mensagem de erro
            alert(`Erro: ${error.message}`);
            console.error('Erro no cálculo:', error);
        }
    });

    /**
     * Handler para validação em tempo real
     */
    const distanceInput = document.getElementById('distance');
    const manualDistanceCheckbox = document.getElementById('manual-distance');

    if (distanceInput && manualDistanceCheckbox) {
        manualDistanceCheckbox.addEventListener('change', () => {
            if (manualDistanceCheckbox.checked) {
                distanceInput.removeAttribute('readonly');
            } else {
                distanceInput.setAttribute('readonly', 'readonly');
            }
        });

        distanceInput.addEventListener('input', () => {
            const value = parseFloat(distanceInput.value);
            if (value < 0) {
                distanceInput.value = '';
                alert('A distância não pode ser negativa');
            }
        });
    }

    /**
     * Validação de entrada de cidades
     */
    const originInput = document.getElementById('origin');
    const destinationInput = document.getElementById('destination');
    const cities = RoutesDB.getAllCities();

    const validateCity = (input) => {
        input.addEventListener('blur', () => {
            const value = input.value.trim();
            if (value && !cities.includes(value)) {
                const suggestion = `"${value}" não está na lista de cidades. Você pode inserir a distância manualmente.`;
                console.warn(suggestion);
            }
        });
    };

    if (originInput) validateCity(originInput);
    if (destinationInput) validateCity(destinationInput);

    console.log('Aplicação inicializada com sucesso!');
});
