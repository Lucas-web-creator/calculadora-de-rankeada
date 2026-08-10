/* ============================================================
   RANKED CALCULATOR
   DATA
   ------------------------------------------------------------
   Banco de dados estático da aplicação.
   Este arquivo NÃO manipula o DOM e NÃO possui eventos.
   O app.js será responsável pela lógica da aplicação.
   ============================================================ */


/* ============================================================
   01. CONFIGURAÇÃO GERAL
   ============================================================ */

const RANKED_CONFIG = {
    minLP: 0,
    maxLP: 100,

    defaultLP: 50,

    defaultWins: 0,
    defaultLosses: 0,

    defaultWinLP: 25,
    defaultLossLP: 25,

    minimumWinLP: 10,
    maximumWinLP: 40,

    minimumLossLP: 10,
    maximumLossLP: 40,

    historyLimit: 20,

    storageKey: "ranked-calculator-history",

    animationDuration: 500
};


/* ============================================================
   02. RESULTADOS DE PARTIDA
   ============================================================ */

const MATCH_RESULTS = {
    WIN: "win",
    LOSS: "loss"
};


/* ============================================================
   03. TIPOS DE FILA
   ============================================================ */

const QUEUE_TYPES = {
    SOLO_DUO: "solo-duo",
    FLEX: "flex"
};


/* ============================================================
   04. FILAS RANQUEADAS
   ============================================================ */

const QUEUES = [
    {
        id: QUEUE_TYPES.SOLO_DUO,
        name: "Solo/Duo",
        description: "Partida ranqueada individual ou em dupla",
        shortName: "Solo/Duo"
    },

    {
        id: QUEUE_TYPES.FLEX,
        name: "Flex",
        description: "Partida ranqueada flexível",
        shortName: "Flex"
    }
];


/* ============================================================
   05. ELOS
   ============================================================ */

const RANKS = [
    {
        id: "iron",
        name: "Ferro",
        shortName: "FERRO",
        color: "iron",
        order: 1,

        divisions: [
            "IV",
            "III",
            "II",
            "I"
        ]
    },

    {
        id: "bronze",
        name: "Bronze",
        shortName: "BRONZE",
        color: "bronze",
        order: 2,

        divisions: [
            "IV",
            "III",
            "II",
            "I"
        ]
    },

    {
        id: "silver",
        name: "Prata",
        shortName: "PRATA",
        color: "silver",
        order: 3,

        divisions: [
            "IV",
            "III",
            "II",
            "I"
        ]
    },

    {
        id: "gold",
        name: "Ouro",
        shortName: "OURO",
        color: "gold",
        order: 4,

        divisions: [
            "IV",
            "III",
            "II",
            "I"
        ]
    },

    {
        id: "platinum",
        name: "Platina",
        shortName: "PLATINA",
        color: "platinum",
        order: 5,

        divisions: [
            "IV",
            "III",
            "II",
            "I"
        ]
    },

    {
        id: "emerald",
        name: "Esmeralda",
        shortName: "ESMERALDA",
        color: "emerald",
        order: 6,

        divisions: [
            "IV",
            "III",
            "II",
            "I"
        ]
    },

    {
        id: "diamond",
        name: "Diamante",
        shortName: "DIAMANTE",
        color: "diamond",
        order: 7,

        divisions: [
            "IV",
            "III",
            "II",
            "I"
        ]
    },

    {
        id: "master",
        name: "Mestre",
        shortName: "MESTRE",
        color: "master",
        order: 8,

        divisions: []
    },

    {
        id: "grandmaster",
        name: "Grão-Mestre",
        shortName: "GRÃO-MESTRE",
        color: "grandmaster",
        order: 9,

        divisions: []
    },

    {
        id: "challenger",
        name: "Desafiante",
        shortName: "DESAFIANTE",
        color: "challenger",
        order: 10,

        divisions: []
    }
];


/* ============================================================
   06. DIVISÕES
   ============================================================ */

const DIVISIONS = [
    {
        id: "IV",
        name: "IV",
        order: 4
    },

    {
        id: "III",
        name: "III",
        order: 3
    },

    {
        id: "II",
        name: "II",
        order: 2
    },

    {
        id: "I",
        name: "I",
        order: 1
    }
];


/* ============================================================
   07. REGRAS DE PROGRESSÃO
   ------------------------------------------------------------
   A ordem abaixo representa a progressão visual da aplicação.
   ============================================================ */

const RANK_PROGRESSION = [
    {
        rankId: "iron",
        division: "IV",
        nextRankId: "iron",
        nextDivision: "III"
    },

    {
        rankId: "iron",
        division: "III",
        nextRankId: "iron",
        nextDivision: "II"
    },

    {
        rankId: "iron",
        division: "II",
        nextRankId: "iron",
        nextDivision: "I"
    },

    {
        rankId: "iron",
        division: "I",
        nextRankId: "bronze",
        nextDivision: "IV"
    },

    {
        rankId: "bronze",
        division: "IV",
        nextRankId: "bronze",
        nextDivision: "III"
    },

    {
        rankId: "bronze",
        division: "III",
        nextRankId: "bronze",
        nextDivision: "II"
    },

    {
        rankId: "bronze",
        division: "II",
        nextRankId: "bronze",
        nextDivision: "I"
    },

    {
        rankId: "bronze",
        division: "I",
        nextRankId: "silver",
        nextDivision: "IV"
    },

    {
        rankId: "silver",
        division: "IV",
        nextRankId: "silver",
        nextDivision: "III"
    },

    {
        rankId: "silver",
        division: "III",
        nextRankId: "silver",
        nextDivision: "II"
    },

    {
        rankId: "silver",
        division: "II",
        nextRankId: "silver",
        nextDivision: "I"
    },

    {
        rankId: "silver",
        division: "I",
        nextRankId: "gold",
        nextDivision: "IV"
    },

    {
        rankId: "gold",
        division: "IV",
        nextRankId: "gold",
        nextDivision: "III"
    },

    {
        rankId: "gold",
        division: "III",
        nextRankId: "gold",
        nextDivision: "II"
    },

    {
        rankId: "gold",
        division: "II",
        nextRankId: "gold",
        nextDivision: "I"
    },

    {
        rankId: "gold",
        division: "I",
        nextRankId: "platinum",
        nextDivision: "IV"
    },

    {
        rankId: "platinum",
        division: "IV",
        nextRankId: "platinum",
        nextDivision: "III"
    },

    {
        rankId: "platinum",
        division: "III",
        nextRankId: "platinum",
        nextDivision: "II"
    },

    {
        rankId: "platinum",
        division: "II",
        nextRankId: "platinum",
        nextDivision: "I"
    },

    {
        rankId: "platinum",
        division: "I",
        nextRankId: "emerald",
        nextDivision: "IV"
    },

    {
        rankId: "emerald",
        division: "IV",
        nextRankId: "emerald",
        nextDivision: "III"
    },

    {
        rankId: "emerald",
        division: "III",
        nextRankId: "emerald",
        nextDivision: "II"
    },

    {
        rankId: "emerald",
        division: "II",
        nextRankId: "emerald",
        nextDivision: "I"
    },

    {
        rankId: "emerald",
        division: "I",
        nextRankId: "diamond",
        nextDivision: "IV"
    },

    {
        rankId: "diamond",
        division: "IV",
        nextRankId: "diamond",
        nextDivision: "III"
    },

    {
        rankId: "diamond",
        division: "III",
        nextRankId: "diamond",
        nextDivision: "II"
    },

    {
        rankId: "diamond",
        division: "II",
        nextRankId: "diamond",
        nextDivision: "I"
    },

    {
        rankId: "diamond",
        division: "I",
        nextRankId: "master",
        nextDivision: null
    },

    {
        rankId: "master",
        division: null,
        nextRankId: "grandmaster",
        nextDivision: null
    },

    {
        rankId: "grandmaster",
        division: null,
        nextRankId: "challenger",
        nextDivision: null
    },

    {
        rankId: "challenger",
        division: null,
        nextRankId: null,
        nextDivision: null
    }
];


/* ============================================================
   08. VALORES DE LP
   ============================================================ */

const LP_VALUES = {
    win: {
        minimum: 10,
        default: 25,
        maximum: 40
    },

    loss: {
        minimum: 10,
        default: 25,
        maximum: 40
    }
};


/* ============================================================
   09. FAIXAS DE PERFORMANCE
   ============================================================ */

const PERFORMANCE_LEVELS = [
    {
        id: "negative",
        label: "Performance baixa",

        minimumWinRate: 0,
        maximumWinRate: 39,

        description:
            "A sequência atual apresenta mais derrotas do que vitórias."
    },

    {
        id: "stable",
        label: "Performance estável",

        minimumWinRate: 40,
        maximumWinRate: 59,

        description:
            "O desempenho está relativamente equilibrado."
    },

    {
        id: "positive",
        label: "Performance positiva",

        minimumWinRate: 60,
        maximumWinRate: 79,

        description:
            "A quantidade de vitórias está superando significativamente as derrotas."
    },

    {
        id: "excellent",
        label: "Performance excelente",

        minimumWinRate: 80,
        maximumWinRate: 100,

        description:
            "A sequência apresenta um excelente aproveitamento."
    }
];


/* ============================================================
   10. DADOS DE INTERFACE
   ============================================================ */

const UI_TEXT = {
    emptyResult: {
        title: "Aguardando cálculo",
        description:
            "Preencha os dados da partida e execute o cálculo para visualizar sua progressão."
    },

    win: {
        title: "Vitória",
        description:
            "Os pontos da vitória foram adicionados ao seu total."
    },

    loss: {
        title: "Derrota",
        description:
            "Os pontos da derrota foram descontados do seu total."
    },

    maximumRank: {
        title: "Rank máximo alcançado",
        description:
            "Você já está no maior elo disponível nesta calculadora."
    },

    invalidData: {
        title: "Dados inválidos",
        description:
            "Verifique os dados informados antes de realizar o cálculo."
    }
};


/* ============================================================
   11. DESCRIÇÃO DOS ELOS
   ============================================================ */

const RANK_DESCRIPTIONS = {
    iron:
        "O ponto de entrada da jornada ranqueada.",

    bronze:
        "O início da evolução competitiva.",

    silver:
        "Um nível que exige maior consistência.",

    gold:
        "Um elo que representa uma base competitiva sólida.",

    platinum:
        "Um nível avançado que exige domínio e regularidade.",

    emerald:
        "Uma faixa competitiva de alto nível.",

    diamond:
        "Um dos principais marcos da jornada competitiva.",

    master:
        "Um dos mais altos níveis da classificação.",

    grandmaster:
        "Uma faixa extremamente competitiva e restrita.",

    challenger:
        "O topo da classificação ranqueada."
};


/* ============================================================
   12. FUNÇÕES AUXILIARES DE DADOS
   ------------------------------------------------------------
   Funções puras:
   recebem dados e retornam dados.
   Não manipulam HTML.
   ============================================================ */


/**
 * Busca um elo pelo ID.
 *
 * @param {string} rankId
 * @returns {Object|null}
 */
function getRankById(rankId) {
    return RANKS.find(
        rank => rank.id === rankId
    ) || null;
}


/**
 * Busca a posição de um elo.
 *
 * @param {string} rankId
 * @returns {number}
 */
function getRankIndex(rankId) {
    return RANKS.findIndex(
        rank => rank.id === rankId
    );
}


/**
 * Busca a regra de progressão atual.
 *
 * @param {string} rankId
 * @param {string|null} division
 * @returns {Object|null}
 */
function getProgressionRule(rankId, division) {
    return RANK_PROGRESSION.find(
        item =>
            item.rankId === rankId &&
            item.division === division
    ) || null;
}


/**
 * Verifica se o elo possui divisões.
 *
 * @param {string} rankId
 * @returns {boolean}
 */
function rankHasDivisions(rankId) {
    const rank = getRankById(rankId);

    return Boolean(
        rank &&
        rank.divisions &&
        rank.divisions.length > 0
    );
}


/**
 * Retorna a descrição de um elo.
 *
 * @param {string} rankId
 * @returns {string}
 */
function getRankDescription(rankId) {
    return (
        RANK_DESCRIPTIONS[rankId] ||
        "Elo ranqueado."
    );
}


/**
 * Busca um nível de performance pelo percentual.
 *
 * @param {number} winRate
 * @returns {Object}
 */
function getPerformanceLevel(winRate) {
    const level = PERFORMANCE_LEVELS.find(
        item =>
            winRate >= item.minimumWinRate &&
            winRate <= item.maximumWinRate
    );

    return (
        level ||
        PERFORMANCE_LEVELS[0]
    );
}


/**
 * Limita um valor de LP dentro dos limites permitidos.
 *
 * @param {number} lp
 * @returns {number}
 */
function clampLP(lp) {
    return Math.min(
        RANKED_CONFIG.maxLP,
        Math.max(
            RANKED_CONFIG.minLP,
            lp
        )
    );
}


/**
 * Formata o nome completo do elo.
 *
 * @param {string} rankId
 * @param {string|null} division
 * @returns {string}
 */
function formatRankName(rankId, division = null) {
    const rank = getRankById(rankId);

    if (!rank) {
        return "Elo desconhecido";
    }

    if (!division) {
        return rank.name;
    }

    return `${rank.name} ${division}`;
}


/* ============================================================
   13. EXPORTAÇÃO GLOBAL
   ------------------------------------------------------------
   Como o projeto utiliza JavaScript tradicional no navegador,
   os dados permanecem disponíveis globalmente para o app.js.
   ============================================================ */

window.RANKED_DATA = {
    config: RANKED_CONFIG,

    results: MATCH_RESULTS,

    queues: QUEUES,

    queueTypes: QUEUE_TYPES,

    ranks: RANKS,

    divisions: DIVISIONS,

    progression: RANK_PROGRESSION,

    lpValues: LP_VALUES,

    performanceLevels: PERFORMANCE_LEVELS,

    text: UI_TEXT,

    descriptions: RANK_DESCRIPTIONS,

    getRankById,
    getRankIndex,
    getProgressionRule,
    rankHasDivisions,
    getRankDescription,
    getPerformanceLevel,
    clampLP,
    formatRankName
};
