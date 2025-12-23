/**
 * Base de Dados de Rotas Brasileiras
 * Contém distâncias entre cidades populares do Brasil
 */

const RoutesDB = {
    routes: [
        // Sudeste
        { origin: 'São Paulo', destination: 'Rio de Janeiro', distance: 430 },
        { origin: 'São Paulo', destination: 'Belo Horizonte', distance: 586 },
        { origin: 'São Paulo', destination: 'Brasília', distance: 1040 },
        { origin: 'São Paulo', destination: 'Campinas', distance: 100 },
        { origin: 'Rio de Janeiro', destination: 'Belo Horizonte', distance: 450 },
        { origin: 'Rio de Janeiro', destination: 'Brasília', distance: 1200 },
        { origin: 'Belo Horizonte', destination: 'Brasília', distance: 740 },

        // Nordeste
        { origin: 'Salvador', destination: 'Recife', distance: 840 },
        { origin: 'Salvador', destination: 'Fortaleza', distance: 1460 },
        { origin: 'Recife', destination: 'Fortaleza', distance: 800 },
        { origin: 'Recife', destination: 'João Pessoa', distance: 120 },
        { origin: 'Fortaleza', destination: 'Teresina', distance: 600 },
        { origin: 'Salvador', destination: 'Brasília', distance: 1680 },

        // Norte
        { origin: 'Manaus', destination: 'Belém', distance: 1600 },
        { origin: 'Manaus', destination: 'Brasília', distance: 2800 },
        { origin: 'Belém', destination: 'Brasília', distance: 2100 },
        { origin: 'Manaus', destination: 'Porto Velho', distance: 1500 },
        { origin: 'Belém', destination: 'Macapá', distance: 400 },

        // Sul
        { origin: 'Rio de Janeiro', destination: 'Curitiba', distance: 1100 },
        { origin: 'São Paulo', destination: 'Curitiba', distance: 408 },
        { origin: 'Curitiba', destination: 'Porto Alegre', distance: 1100 },
        { origin: 'São Paulo', destination: 'Porto Alegre', distance: 1700 },
        { origin: 'Curitiba', destination: 'Florianópolis', distance: 700 },
        { origin: 'Porto Alegre', destination: 'Florianópolis', distance: 680 },

        // Centro-Oeste
        { origin: 'Brasília', destination: 'Goiânia', distance: 210 },
        { origin: 'Brasília', destination: 'Cuiabá', distance: 940 },
        { origin: 'Goiânia', destination: 'Cuiabá', distance: 750 },
        { origin: 'Brasília', destination: 'Campo Grande', distance: 1200 },

        // Rotas Adicionais
        { origin: 'Brasília', destination: 'Rio de Janeiro', distance: 1200 },
        { origin: 'Brasília', destination: 'São Paulo', distance: 1040 },
        { origin: 'Brasília', destination: 'Salvador', distance: 1680 },
        { origin: 'Brasília', destination: 'Fortaleza', distance: 2300 },
        { origin: 'São Paulo', destination: 'Manaus', distance: 3200 },
        { origin: 'Rio de Janeiro', destination: 'Salvador', distance: 1600 },
        { origin: 'Curitiba', destination: 'São Paulo', distance: 408 },
        { origin: 'Rio de Janeiro', destination: 'Brasília', distance: 1200 },
        { origin: 'Belo Horizonte', destination: 'Rio de Janeiro', distance: 450 },
        { origin: 'Goiânia', destination: 'Brasília', distance: 210 },
    ],

    /**
     * Obtém lista única e ordenada de todas as cidades
     * @returns {Array} Array de cidades ordenadas alfabeticamente
     */
    getAllCities() {
        const cities = new Set();
        this.routes.forEach(route => {
            cities.add(route.origin);
            cities.add(route.destination);
        });
        return Array.from(cities).sort();
    },

    /**
     * Encontra a distância entre duas cidades
     * @param {string} origin - Cidade de origem
     * @param {string} destination - Cidade de destino
     * @returns {number|null} Distância em km ou null se não encontrada
     */
    findDistance(origin, destination) {
        if (!origin || !destination) return null;

        // Normaliza as strings (remove espaços extras, converte para minúsculas)
        const normalizeCity = (city) => city.trim().toLowerCase();
        const normalizedOrigin = normalizeCity(origin);
        const normalizedDestination = normalizeCity(destination);

        // Mesma cidade
        if (normalizedOrigin === normalizedDestination) return 0;

        // Busca em ambas as direções
        for (const route of this.routes) {
            const routeOrigin = normalizeCity(route.origin);
            const routeDestination = normalizeCity(route.destination);

            if (routeOrigin === normalizedOrigin && routeDestination === normalizedDestination) {
                return route.distance;
            }
            if (routeOrigin === normalizedDestination && routeDestination === normalizedOrigin) {
                return route.distance;
            }
        }

        return null;
    },

    /**
     * Adiciona uma nova rota ao banco de dados
     * @param {string} origin - Cidade de origem
     * @param {string} destination - Cidade de destino
     * @param {number} distance - Distância em km
     */
    addRoute(origin, destination, distance) {
        if (origin && destination && distance > 0) {
            this.routes.push({
                origin: origin.trim(),
                destination: destination.trim(),
                distance: parseFloat(distance)
            });
        }
    }
};
