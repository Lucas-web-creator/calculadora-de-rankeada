/* ============================================================
   RANKED CALCULATOR
   APP
   ------------------------------------------------------------
   Controlador principal da aplicação.

   Responsabilidades:
   - Inicializar a aplicação
   - Capturar elementos do DOM
   - Controlar eventos
   - Validar formulário
   - Calcular LP
   - Processar progressão de elo
   - Atualizar resultados
   - Gerenciar histórico
   - Gerenciar estatísticas
   - Persistir dados no localStorage
   - Controlar estados visuais
   ============================================================ */


/* ============================================================
   01. PROTEÇÃO DE INICIALIZAÇÃO
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
    RankedCalculator.init();
});


/* ============================================================
   02. APLICAÇÃO PRINCIPAL
   ============================================================ */

const RankedCalculator = {

    /* ========================================================
       ESTADO
       ======================================================== */

    state: {
        currentRank: "gold",
        currentDivision: "IV",
        currentLP: 50,

        lastResult: null,

        history: [],

        statistics: {
            matches: 0,
            wins: 0,
            losses: 0,
            totalLP: 0
        },

        isCalculating: false
    },


    /* ========================================================
       DADOS
       ======================================================== */

    data: window.RANKED_DATA || null,


    /* ========================================================
       ELEMENTOS DO DOM
       ======================================================== */

    elements: {},


    /* ========================================================
       INICIALIZAÇÃO
       ======================================================== */

    init() {

        if (!this.data) {
            console.error(
                "RANKED_DATA não foi carregado."
            );

            return;
        }

        this.cacheElements();

        this.loadHistory();

        this.loadStatistics();

        this.setupEvents();

        this.initializeForm();

        this.updateStatistics();

        this.renderHistory();

        this.updateRankPreview();

        this.showEmptyResult();

        console.info(
            "Ranked Calculator inicializada com sucesso."
        );
    },


    /* ========================================================
       03. CACHE DE ELEMENTOS
       ======================================================== */

    cacheElements() {

        this.elements = {

            /* ----------------------------------------------
               Formulário
               ---------------------------------------------- */

            form:
                document.querySelector("#ranked-form"),

            rank:
                document.querySelector("#rank"),

            division:
                document.querySelector("#division"),

            currentLP:
                document.querySelector("#current-lp"),

            winLP:
                document.querySelector("#win-lp"),

            lossLP:
                document.querySelector("#loss-lp"),

            resultInputs:
                document.querySelectorAll(
                    'input[name="match-result"]'
                ),

            queue:
                document.querySelector("#queue-type"),


            /* ----------------------------------------------
               Resultado
               ---------------------------------------------- */

            resultEmpty:
                document.querySelector("#result-empty"),

            resultContent:
                document.querySelector("#result-content"),

            resultRank:
                document.querySelector("#result-rank"),

            resultDivision:
                document.querySelector("#result-division"),

            resultLP:
                document.querySelector("#result-lp"),

            resultPreviousLP:
                document.querySelector("#result-previous-lp"),

            resultLPChange:
                document.querySelector("#result-lp-change"),

            resultStatus:
                document.querySelector("#match-status"),

            resultStatusTitle:
                document.querySelector("#match-status-title"),

            resultStatusDescription:
                document.querySelector(
                    "#match-status-description"
                ),

            resultProgress:
                document.querySelector("#rank-progress"),

            resultProgressText:
                document.querySelector(
                    "#rank-progress-text"
                ),

            nextRank:
                document.querySelector("#next-rank"),

            nextRankPoints:
                document.querySelector(
                    "#next-rank-points"
                ),


            /* ----------------------------------------------
               Estatísticas
               ---------------------------------------------- */

            totalMatches:
                document.querySelector("#total-matches"),

            totalWins:
                document.querySelector("#total-wins"),

            totalLosses:
                document.querySelector("#total-losses"),

            winRate:
                document.querySelector("#win-rate"),


            /* ----------------------------------------------
               Progressão
               ---------------------------------------------- */

            progressRank:
                document.querySelector("#progress-rank"),

            progressDivision:
                document.querySelector("#progress-division"),

            progressLP:
                document.querySelector("#progress-lp"),

            progressBar:
                document.querySelector("#progress-bar"),


            /* ----------------------------------------------
               Histórico
               ---------------------------------------------- */

            historyContainer:
                document.querySelector("#history-container"),

            historyEmpty:
                document.querySelector("#history-empty"),

            historyTable:
                document.querySelector("#history-table"),

            historyBody:
                document.querySelector("#history-body"),

            clearHistory:
                document.querySelector("#clear-history"),


            /* ----------------------------------------------
               Botões
               ---------------------------------------------- */

            calculateButton:
                document.querySelector("#calculate-button"),

            resetButton:
                document.querySelector("#reset-button"),


            /* ----------------------------------------------
               Toast
               ---------------------------------------------- */

            toastContainer:
                document.querySelector("#toast-container"),


            /* ----------------------------------------------
               Modal
               ---------------------------------------------- */

            modal:
                document.querySelector("#confirmation-modal"),

            modalConfirm:
                document.querySelector(
                    "#modal-confirm"
                ),

            modalCancel:
                document.querySelector(
                    "#modal-cancel"
                )
        };
    },


    /* ========================================================
       04. EVENTOS
       ======================================================== */

    setupEvents() {

        /* ----------------------------------------------
           Formulário
           ---------------------------------------------- */

        if (this.elements.form) {

            this.elements.form.addEventListener(
                "submit",
                event => {
                    event.preventDefault();

                    this.calculate();
                }
            );
        }


        /* ----------------------------------------------
           Elo
           ---------------------------------------------- */

        if (this.elements.rank) {

            this.elements.rank.addEventListener(
                "change",
                () => {

                    this.updateDivisionOptions();

                    this.updateRankPreview();
                }
            );
        }


        /* ----------------------------------------------
           Inputs
           ---------------------------------------------- */

        if (this.elements.currentLP) {

            this.elements.currentLP.addEventListener(
                "input",
                () => {
                    this.validateLPInput();
                }
            );
        }


        if (this.elements.winLP) {

            this.elements.winLP.addEventListener(
                "input",
                () => {
                    this.validateLPInput(
                        this.elements.winLP
                    );
                }
            );
        }


        if (this.elements.lossLP) {

            this.elements.lossLP.addEventListener(
                "input",
                () => {
                    this.validateLPInput(
                        this.elements.lossLP
                    );
                }
            );
        }


        /* ----------------------------------------------
           Limpar histórico
           ---------------------------------------------- */

        if (this.elements.clearHistory) {

            this.elements.clearHistory.addEventListener(
                "click",
                () => {

                    this.openConfirmationModal();
                }
            );
        }


        /* ----------------------------------------------
           Modal
           ---------------------------------------------- */

        if (this.elements.modalConfirm) {

            this.elements.modalConfirm.addEventListener(
                "click",
                () => {

                    this.clearHistory();

                    this.closeConfirmationModal();
                }
            );
        }


        if (this.elements.modalCancel) {

            this.elements.modalCancel.addEventListener(
                "click",
                () => {

                    this.closeConfirmationModal();
                }
            );
        }


        /* ----------------------------------------------
           Escape
           ---------------------------------------------- */

        document.addEventListener(
            "keydown",
            event => {

                if (
                    event.key === "Escape" &&
                    this.isModalOpen()
                ) {
                    this.closeConfirmationModal();
                }
            }
        );
    },


    /* ========================================================
       05. FORMULÁRIO
       ======================================================== */

    initializeForm() {

        this.populateRanks();

        this.updateDivisionOptions();

        this.setDefaultValues();

        this.updateRankPreview();
    },


    populateRanks() {

        const select = this.elements.rank;

        if (!select) {
            return;
        }

        select.innerHTML = "";

        this.data.ranks.forEach(rank => {

            const option =
                document.createElement("option");

            option.value = rank.id;

            option.textContent = rank.name;

            select.appendChild(option);
        });
    },


    updateDivisionOptions() {

        const rankId =
            this.elements.rank?.value;

        const divisionSelect =
            this.elements.division;

        if (
            !rankId ||
            !divisionSelect
        ) {
            return;
        }

        const rank =
            this.data.getRankById(rankId);

        divisionSelect.innerHTML = "";


        /* ----------------------------------------------
           Elos sem divisão
           ---------------------------------------------- */

        if (
            !rank ||
            !rank.divisions ||
            rank.divisions.length === 0
        ) {

            const option =
                document.createElement("option");

            option.value = "";

            option.textContent =
                "Sem divisão";

            divisionSelect.appendChild(option);

            divisionSelect.disabled = true;

            return;
        }


        /* ----------------------------------------------
           Elos com divisão
           ---------------------------------------------- */

        divisionSelect.disabled = false;

        rank.divisions.forEach(
            division => {

                const option =
                    document.createElement("option");

                option.value = division;

                option.textContent =
                    division;

                divisionSelect.appendChild(
                    option
                );
            }
        );


        if (
            rank.divisions.includes(
                this.state.currentDivision
            )
        ) {

            divisionSelect.value =
                this.state.currentDivision;

        } else {

            divisionSelect.value =
                rank.divisions[
                    rank.divisions.length - 1
                ];
        }
    },


    setDefaultValues() {

        if (this.elements.rank) {

            this.elements.rank.value =
                this.state.currentRank;
        }

        this.updateDivisionOptions();


        if (this.elements.division) {

            this.elements.division.value =
                this.state.currentDivision;
        }


        if (this.elements.currentLP) {

            this.elements.currentLP.value =
                this.state.currentLP;
        }


        if (this.elements.winLP) {

            this.elements.winLP.value =
                this.data.lpValues.win.default;
        }


        if (this.elements.lossLP) {

            this.elements.lossLP.value =
                this.data.lpValues.loss.default;
        }


        const defaultResult =
            document.querySelector(
                'input[name="match-result"][value="win"]'
            );

        if (defaultResult) {
            defaultResult.checked = true;
        }


        if (this.elements.queue) {

            this.elements.queue.value =
                this.data.queueTypes.SOLO_DUO;
        }
    },


    /* ========================================================
       06. VALIDAÇÃO
       ======================================================== */

    validateLPInput(input = null) {

        const target =
            input ||
            this.elements.currentLP;

        if (!target) {
            return true;
        }

        let value =
            Number(target.value);

        const isCurrentLP =
            target ===
            this.elements.currentLP;

        const minimum =
            isCurrentLP
                ? this.data.config.minLP
                : isCurrentLP
                    ? 0
                    : 0;

        const maximum =
            isCurrentLP
                ? this.data.config.maxLP
                : 40;

        if (
            Number.isNaN(value)
        ) {
            return false;
        }

        if (value < minimum) {

            target.value = minimum;

            value = minimum;
        }

        if (value > maximum) {

            target.value = maximum;

            value = maximum;
        }

        return true;
    },


    validateForm() {

        const rank =
            this.elements.rank?.value;

        const division =
            this.elements.division?.value;

        const currentLP =
            Number(
                this.elements.currentLP?.value
            );

        const winLP =
            Number(
                this.elements.winLP?.value
            );

        const lossLP =
            Number(
                this.elements.lossLP?.value
            );


        if (!rank) {

            this.showToast(
                "Dados inválidos",
                "Selecione um elo.",
                "danger"
            );

            return false;
        }


        const rankData =
            this.data.getRankById(rank);


        if (
            rankData &&
            rankData.divisions.length > 0 &&
            !division
        ) {

            this.showToast(
                "Dados inválidos",
                "Selecione uma divisão.",
                "danger"
            );

            return false;
        }


        if (
            Number.isNaN(currentLP) ||
            currentLP < 0 ||
            currentLP > 100
        ) {

            this.showToast(
                "Dados inválidos",
                "O LP atual deve estar entre 0 e 100.",
                "danger"
            );

            return false;
        }


        if (
            Number.isNaN(winLP) ||
            winLP < 0 ||
            winLP > 40
        ) {

            this.showToast(
                "Dados inválidos",
                "O ganho de LP deve estar entre 0 e 40.",
                "danger"
            );

            return false;
        }


        if (
            Number.isNaN(lossLP) ||
            lossLP < 0 ||
            lossLP > 40
        ) {

            this.showToast(
                "Dados inválidos",
                "A perda de LP deve estar entre 0 e 40.",
                "danger"
            );

            return false;
        }


        return true;
    },


    /* ========================================================
       07. CÁLCULO PRINCIPAL
       ======================================================== */

    calculate() {

        if (this.state.isCalculating) {
            return;
        }

        if (!this.validateForm()) {
            return;
        }


        this.state.isCalculating = true;

        this.setLoadingState(true);


        const formData =
            this.getFormData();


        setTimeout(
            () => {

                try {

                    const result =
                        this.processMatch(
                            formData
                        );

                    this.state.lastResult =
                        result;

                    this.applyResultToState(
                        result
                    );

                    this.renderResult(
                        result
                    );

                    this.registerMatch(
                        result
                    );

                    this.updateStatistics();

                    this.renderHistory();

                    this.saveData();

                    this.showToast(
                        result.result ===
                            this.data.results.WIN
                            ? "Vitória registrada"
                            : "Derrota registrada",

                        result.result ===
                            this.data.results.WIN
                            ? "A progressão foi atualizada."
                            : "A derrota foi registrada.",

                        result.result ===
                            this.data.results.WIN
                            ? "success"
                            : "danger"
                    );

                } catch (error) {

                    console.error(
                        "Erro ao calcular partida:",
                        error
                    );

                    this.showToast(
                        "Erro",
                        "Não foi possível processar a partida.",
                        "danger"
                    );

                } finally {

                    this.state.isCalculating =
                        false;

                    this.setLoadingState(false);
                }

            },

            this.data.config.animationDuration
        );
    },


    /* ========================================================
       08. CAPTURA DOS DADOS
       ======================================================== */

    getFormData() {

        const resultInput =
            document.querySelector(
                'input[name="match-result"]:checked'
            );


        return {

            rank:
                this.elements.rank.value,

            division:
                this.elements.division.disabled
                    ? null
                    : this.elements.division.value,

            currentLP:
                Number(
                    this.elements.currentLP.value
                ),

            winLP:
                Number(
                    this.elements.winLP.value
                ),

            lossLP:
                Number(
                    this.elements.lossLP.value
                ),

            result:
                resultInput
                    ? resultInput.value
                    : this.data.results.WIN,

            queue:
                this.elements.queue
                    ? this.elements.queue.value
                    : this.data.queueTypes.SOLO_DUO
        };
    },


    /* ========================================================
       09. PROCESSAMENTO DA PARTIDA
       ======================================================== */

    processMatch(data) {

        const lpChange =
            data.result === this.data.results.WIN
                ? data.winLP
                : -data.lossLP;


        let rank =
            data.rank;

        let division =
            data.division;

        let lp =
            data.currentLP;


        const previousRank =
            rank;

        const previousDivision =
            division;

        const previousLP =
            lp;


        lp += lpChange;


        /* ----------------------------------------------
           Vitória
           ---------------------------------------------- */

        if (
            data.result === this.data.results.WIN
        ) {

            while (lp >= 100) {

                const progression =
                    this.getNextRank(
                        rank,
                        division
                    );


                if (!progression) {

                    lp = 100;

                    break;
                }


                lp -= 100;

                rank =
                    progression.rank;

                division =
                    progression.division;
            }
        }


        /* ----------------------------------------------
           Derrota
           ---------------------------------------------- */

        if (
            data.result === this.data.results.LOSS
        ) {

            while (lp < 0) {

                const previous =
                    this.getPreviousRank(
                        rank,
                        division
                    );


                if (!previous) {

                    lp = 0;

                    break;
                }


                rank =
                    previous.rank;

                division =
                    previous.division;

                lp += 100;
            }
        }


        lp =
            this.data.clampLP(lp);


        const next =
            this.getNextRank(
                rank,
                division
            );


        const rankChanged =
            rank !== previousRank ||
            division !== previousDivision;


        const isMaximumRank =
            !next;


        return {

            id:
                this.generateId(),

            timestamp:
                new Date().toISOString(),

            result:
                data.result,

            queue:
                data.queue,

            previousRank,

            previousDivision,

            previousLP,

            rank,

            division,

            lp,

            lpChange,

            rankChanged,

            isMaximumRank,

            nextRank:
                next,

            progress:
                lp,

            rankName:
                this.data.formatRankName(
                    rank,
                    division
                )
        };
    },


    /* ========================================================
       10. PRÓXIMO ELO
       ======================================================== */

    getNextRank(rankId, division) {

        const rule =
            this.data.getProgressionRule(
                rankId,
                division
            );


        if (
            !rule ||
            !rule.nextRankId
        ) {
            return null;
        }


        return {

            rank:
                rule.nextRankId,

            division:
                rule.nextDivision
        };
    },


    /* ========================================================
       11. ELO ANTERIOR
       ======================================================== */

    getPreviousRank(rankId, division) {

        const currentIndex =
            this.data.progression.findIndex(
                item =>
                    item.rankId === rankId &&
                    item.division === division
            );


        if (
            currentIndex <= 0
        ) {
            return null;
        }


        const previous =
            this.data.progression[
                currentIndex - 1
            ];


        return {

            rank:
                previous.rankId,

            division:
                previous.division
        };
    },


    /* ========================================================
       12. APLICA RESULTADO AO ESTADO
       ======================================================== */

    applyResultToState(result) {

        this.state.currentRank =
            result.rank;

        this.state.currentDivision =
            result.division;

        this.state.currentLP =
            result.lp;
    },


    /* ========================================================
       13. RENDERIZAÇÃO DO RESULTADO
       ======================================================== */

    renderResult(result) {

        this.showResultContent();


        /* ----------------------------------------------
           Status
           ---------------------------------------------- */

        const isWin =
            result.result ===
            this.data.results.WIN;


        if (this.elements.resultStatus) {

            this.elements.resultStatus.classList.toggle(
                "loss",
                !isWin
            );
        }


        if (this.elements.resultStatusTitle) {

            this.elements.resultStatusTitle.textContent =
                isWin
                    ? "Vitória"
                    : "Derrota";
        }


        if (this.elements.resultStatusDescription) {

            this.elements.resultStatusDescription.textContent =
                isWin
                    ? this.data.text.win.description
                    : this.data.text.loss.description;
        }


        /* ----------------------------------------------
           Elo
           ---------------------------------------------- */

        if (this.elements.resultRank) {

            const rank =
                this.data.getRankById(
                    result.rank
                );

            this.elements.resultRank.textContent =
                rank
                    ? rank.name
                    : "Desconhecido";
        }


        if (this.elements.resultDivision) {

            this.elements.resultDivision.textContent =
                result.division || "—";
        }


        /* ----------------------------------------------
           LP
           ---------------------------------------------- */

        if (this.elements.resultLP) {

            this.elements.resultLP.textContent =
                `${result.lp} LP`;
        }


        if (this.elements.resultPreviousLP) {

            this.elements.resultPreviousLP.textContent =
                `${result.previousLP} LP`;
        }


        if (this.elements.resultLPChange) {

            const prefix =
                result.lpChange >= 0
                    ? "+"
                    : "";

            this.elements.resultLPChange.textContent =
                `${prefix}${result.lpChange} LP`;


            this.elements.resultLPChange.classList.toggle(
                "positive",
                result.lpChange > 0
            );

            this.elements.resultLPChange.classList.toggle(
                "negative",
                result.lpChange < 0
            );
        }


        /* ----------------------------------------------
           Barra de progresso
           ---------------------------------------------- */

        this.updateProgressBar(
            result.lp
        );


        /* ----------------------------------------------
           Próximo elo
           ---------------------------------------------- */

        this.renderNextRank(
            result
        );
    },


    /* ========================================================
       14. PRÓXIMO ELO — UI
       ======================================================== */

    renderNextRank(result) {

        if (
            !this.elements.nextRank
        ) {
            return;
        }


        const next =
            result.nextRank;


        if (!next) {

            this.elements.nextRank.textContent =
                "Elo máximo";

            if (this.elements.nextRankPoints) {

                this.elements.nextRankPoints.textContent =
                    "Você alcançou o topo da classificação.";
            }

            return;
        }


        const nextName =
            this.data.formatRankName(
                next.rank,
                next.division
            );


        this.elements.nextRank.textContent =
            nextName;


        if (this.elements.nextRankPoints) {

            const remaining =
                100 - result.lp;

            this.elements.nextRankPoints.textContent =
                `${remaining} LP para o próximo nível`;
        }
    },


    /* ========================================================
       15. BARRA DE PROGRESSO
       ======================================================== */

    updateProgressBar(lp) {

        const percentage =
            Math.max(
                0,
                Math.min(
                    100,
                    lp
                )
            );


        if (this.elements.resultProgress) {

            this.elements.resultProgress.style.width =
                `${percentage}%`;
        }


        if (this.elements.progressBar) {

            this.elements.progressBar.style.width =
                `${percentage}%`;
        }


        if (this.elements.resultProgressText) {

            this.elements.resultProgressText.textContent =
                `${percentage}/100 LP`;
        }


        if (this.elements.progressLP) {

            this.elements.progressLP.textContent =
                `${lp} LP`;
        }
    },


    /* ========================================================
       16. PREVIEW DO ELO
       ======================================================== */

    updateRankPreview() {

        const rankId =
            this.elements.rank?.value;

        const division =
            this.elements.division?.disabled
                ? null
                : this.elements.division?.value;


        if (!rankId) {
            return;
        }


        const rank =
            this.data.getRankById(
                rankId
            );


        if (!rank) {
            return;
        }


        this.state.currentRank =
            rankId;

        this.state.currentDivision =
            division;


        if (this.elements.progressRank) {

            this.elements.progressRank.textContent =
                rank.name;
        }


        if (this.elements.progressDivision) {

            this.elements.progressDivision.textContent =
                division || "—";
        }
    },


    /* ========================================================
       17. ESTADO VAZIO
       ======================================================== */

    showEmptyResult() {

        if (this.elements.resultEmpty) {

            this.elements.resultEmpty.classList.remove(
                "hidden"
            );
        }


        if (this.elements.resultContent) {

            this.elements.resultContent.classList.add(
                "hidden"
            );
        }
    },


    showResultContent() {

        if (this.elements.resultEmpty) {

            this.elements.resultEmpty.classList.add(
                "hidden"
            );
        }


        if (this.elements.resultContent) {

            this.elements.resultContent.classList.remove(
                "hidden"
            );
        }
    },


    /* ========================================================
       18. LOADING
       ======================================================== */

    setLoadingState(isLoading) {

        const button =
            this.elements.calculateButton;


        if (!button) {
            return;
        }


        button.disabled =
            isLoading;


        if (isLoading) {

            button.dataset.originalText =
                button.textContent;

            button.textContent =
                "Calculando...";

            button.classList.add(
                "is-loading"
            );

        } else {

            button.textContent =
                button.dataset.originalText ||
                "Calcular";

            button.classList.remove(
                "is-loading"
            );
        }
    },


    /* ========================================================
       19. ESTATÍSTICAS
       ======================================================== */

    registerMatch(result) {

        this.state.statistics.matches++;

        if (
            result.result ===
            this.data.results.WIN
        ) {

            this.state.statistics.wins++;

        } else {

            this.state.statistics.losses++;
        }


        this.state.statistics.totalLP +=
            result.lpChange;
    },


    updateStatistics() {

        const stats =
            this.state.statistics;


        const winRate =
            stats.matches > 0
                ? Math.round(
                    (
                        stats.wins /
                        stats.matches
                    ) * 100
                )
                : 0;


        if (this.elements.totalMatches) {

            this.elements.totalMatches.textContent =
                stats.matches;
        }


        if (this.elements.totalWins) {

            this.elements.totalWins.textContent =
                stats.wins;
        }


        if (this.elements.totalLosses) {

            this.elements.totalLosses.textContent =
                stats.losses;
        }


        if (this.elements.winRate) {

            this.elements.winRate.textContent =
                `${winRate}%`;
        }
    },


    /* ========================================================
       20. HISTÓRICO
       ======================================================== */

    registerHistory(result) {

        this.state.history.unshift(
            result
        );


        if (
            this.state.history.length >
            this.data.config.historyLimit
        ) {

            this.state.history =
                this.state.history.slice(
                    0,
                    this.data.config.historyLimit
                );
        }
    },


    renderHistory() {

        const history =
            this.state.history;


        if (
            !this.elements.historyBody
        ) {
            return;
        }


        this.elements.historyBody.innerHTML =
            "";


        if (
            history.length === 0
        ) {

            if (this.elements.historyEmpty) {

                this.elements.historyEmpty.classList.remove(
                    "hidden"
                );
            }

            return;
        }


        if (this.elements.historyEmpty) {

            this.elements.historyEmpty.classList.add(
                "hidden"
            );
        }


        history.forEach(
            match => {

                const row =
                    document.createElement(
                        "tr"
                    );


                const date =
                    new Date(
                        match.timestamp
                    );


                const formattedDate =
                    date.toLocaleString(
                        "pt-BR",
                        {
                            dateStyle: "short",
                            timeStyle: "short"
                        }
                    );


                const resultLabel =
                    match.result ===
                    this.data.results.WIN
                        ? "Vitória"
                        : "Derrota";


                const resultClass =
                    match.result ===
                    this.data.results.WIN
                        ? "history-win"
                        : "history-loss";


                const lpPrefix =
                    match.lpChange >= 0
                        ? "+"
                        : "";


                row.innerHTML = `
                    <td>${formattedDate}</td>

                    <td>
                        ${this.escapeHTML(
                            match.queue
                        )}
                    </td>

                    <td>
                        ${this.escapeHTML(
                            this.data.formatRankName(
                                match.rank,
                                match.division
                            )
                        )}
                    </td>

                    <td class="${resultClass}">
                        ${resultLabel}
                    </td>

                    <td>
                        ${lpPrefix}${match.lpChange} LP
                    </td>

                    <td>
                        ${match.lp} LP
                    </td>
                `;


                this.elements.historyBody.appendChild(
                    row
                );
            }
        );
    },


    /* ========================================================
       21. HISTÓRICO + ESTATÍSTICAS
       ======================================================== */

    addResultToHistory(result) {

        this.registerHistory(
            result
        );
    },


    /* ========================================================
       22. LOCAL STORAGE
       ======================================================== */

    saveData() {

        try {

            localStorage.setItem(
                this.data.config.storageKey,
                JSON.stringify(
                    this.state.history
                )
            );


            localStorage.setItem(
                `${this.data.config.storageKey}-stats`,
                JSON.stringify(
                    this.state.statistics
                )
            );

        } catch (error) {

            console.warn(
                "Não foi possível salvar os dados.",
                error
            );
        }
    },


    loadHistory() {

        try {

            const saved =
                localStorage.getItem(
                    this.data.config.storageKey
                );


            if (!saved) {
                return;
            }


            const parsed =
                JSON.parse(saved);


            if (
                Array.isArray(parsed)
            ) {

                this.state.history =
                    parsed.slice(
                        0,
                        this.data.config.historyLimit
                    );
            }

        } catch (error) {

            console.warn(
                "Não foi possível carregar o histórico.",
                error
            );

            this.state.history = [];
        }
    },


    loadStatistics() {

        try {

            const saved =
                localStorage.getItem(
                    `${this.data.config.storageKey}-stats`
                );


            if (!saved) {
                return;
            }


            const parsed =
                JSON.parse(saved);


            if (
                parsed &&
                typeof parsed === "object"
            ) {

                this.state.statistics = {

                    matches:
                        Number(
                            parsed.matches
                        ) || 0,

                    wins:
                        Number(
                            parsed.wins
                        ) || 0,

                    losses:
                        Number(
                            parsed.losses
                        ) || 0,

                    totalLP:
                        Number(
                            parsed.totalLP
                        ) || 0
                };
            }

        } catch (error) {

            console.warn(
                "Não foi possível carregar as estatísticas.",
                error
            );
        }
    },


    /* ========================================================
       23. LIMPAR HISTÓRICO
       ======================================================== */

    clearHistory() {

        this.state.history = [];

        this.state.statistics = {

            matches: 0,

            wins: 0,

            losses: 0,

            totalLP: 0
        };


        this.saveData();

        this.updateStatistics();

        this.renderHistory();


        this.showToast(
            "Histórico limpo",
            "Todas as partidas registradas foram removidas.",
            "success"
        );
    },


    /* ========================================================
       24. MODAL
       ======================================================== */

    openConfirmationModal() {

        if (
            !this.elements.modal
        ) {
            return;
        }


        this.elements.modal.classList.remove(
            "hidden"
        );


        this.elements.modal.setAttribute(
            "aria-hidden",
            "false"
        );


        document.body.style.overflow =
            "hidden";
    },


    closeConfirmationModal() {

        if (
            !this.elements.modal
        ) {
            return;
        }


        this.elements.modal.classList.add(
            "hidden"
        );


        this.elements.modal.setAttribute(
            "aria-hidden",
            "true"
        );


        document.body.style.overflow =
            "";
    },


    isModalOpen() {

        return Boolean(
            this.elements.modal &&
            !this.elements.modal.classList.contains(
                "hidden"
            )
        );
    },


    /* ========================================================
       25. TOAST
       ======================================================== */

    showToast(
        title,
        message,
        type = "success"
    ) {

        if (
            !this.elements.toastContainer
        ) {
            return;
        }


        const toast =
            document.createElement(
                "div"
            );


        toast.className =
            `toast toast-${type}`;


        const icon =
            type === "danger"
                ? "!"
                : "✓";


        toast.innerHTML = `
            <div
                class="toast-icon"
                aria-hidden="true"
            >
                ${icon}
            </div>

            <div class="toast-content">

                <span class="toast-title">
                    ${this.escapeHTML(title)}
                </span>

                <span class="toast-message">
                    ${this.escapeHTML(message)}
                </span>

            </div>
        `;


        this.elements.toastContainer.appendChild(
            toast
        );


        setTimeout(
            () => {

                toast.style.opacity =
                    "0";

                toast.style.transform =
                    "translateY(10px)";


                setTimeout(
                    () => {

                        toast.remove();

                    },
                    250
                );

            },
            3500
        );
    },


    /* ========================================================
       26. RESET DA CALCULADORA
       ======================================================== */

    resetCalculator() {

        this.state.currentRank =
            "gold";

        this.state.currentDivision =
            "IV";

        this.state.currentLP =
            this.data.config.defaultLP;

        this.state.lastResult =
            null;


        this.setDefaultValues();

        this.showEmptyResult();

        this.updateRankPreview();

        this.showToast(
            "Calculadora redefinida",
            "Os dados atuais foram restaurados.",
            "success"
        );
    },


    /* ========================================================
       27. SEGURANÇA
       ======================================================== */

    escapeHTML(value) {

        return String(value)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#039;");
    },


    /* ========================================================
       28. ID ÚNICO
       ======================================================== */

    generateId() {

        return [
            Date.now().toString(36),

            Math.random()
                .toString(36)
                .slice(2, 8)
        ].join("-");
    }
};


/* ============================================================
   29. CORREÇÃO DO FLUXO DE HISTÓRICO
   ------------------------------------------------------------
   O resultado deve ser adicionado ao histórico antes da
   renderização e persistência.
   ============================================================ */

const originalRegisterMatch =
    RankedCalculator.registerMatch.bind(
        RankedCalculator
    );


RankedCalculator.registerMatch =
    function (result) {

        originalRegisterMatch(result);

        this.addResultToHistory(
            result
        );
    };


/* ============================================================
   30. EXPOSIÇÃO PARA DEBUG
   ------------------------------------------------------------
   Permite inspecionar a aplicação pelo console.
   ============================================================ */

window.RankedCalculator =
    RankedCalculator;
