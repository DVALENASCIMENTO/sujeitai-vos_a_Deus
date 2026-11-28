
document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =========================================
       ABERTURA E FECHAMENTO DAS SÉRIES
    ========================================= */

    const seriesButtons = document.querySelectorAll(".series-header");

    seriesButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const currentSeries = button.closest(".series");

            if (!currentSeries) return;

            const isOpen = currentSeries.classList.contains("open");

            // Fecha todas as séries
            document.querySelectorAll(".series").forEach((series) => {

                series.classList.remove("open");

                const header = series.querySelector(".series-header");

                if (header) {
                    header.setAttribute("aria-expanded", "false");
                }

            });

            // Abre a série selecionada
            if (!isOpen) {

                currentSeries.classList.add("open");

                button.setAttribute("aria-expanded", "true");

            }

        });

    });


    /* =========================================
       ABERTURA E FECHAMENTO DAS MENSAGENS
    ========================================= */

    const messageButtons = document.querySelectorAll(".message-header");

    messageButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const currentMessage = button.closest(".message");

            if (!currentMessage) return;

            const isOpen = currentMessage.classList.contains("open");

            // Alterna a mensagem selecionada
            currentMessage.classList.toggle("open", !isOpen);

            button.setAttribute(
                "aria-expanded",
                String(!isOpen)
            );

        });

    });


    /* =========================================
       CONTROLE DOS ÁUDIOS
       Apenas um áudio por vez
    ========================================= */

    const audioPlayers = document.querySelectorAll("audio");

    audioPlayers.forEach((player) => {

        player.addEventListener("play", () => {

            audioPlayers.forEach((otherPlayer) => {

                if (otherPlayer !== player) {

                    otherPlayer.pause();

                }

            });

        });

    });


    /* =========================================
       ATUALIZAÇÃO AUTOMÁTICA DO ANO
    ========================================= */

    const yearElement = document.querySelector("[data-year]");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    /* =========================================
       ROLAGEM SUAVE PARA AS SÉRIES
    ========================================= */

    const seriesLink = document.querySelector('a[href="#series"]');

    const seriesSection = document.querySelector("#series");

    if (seriesLink && seriesSection) {

        seriesLink.addEventListener("click", (event) => {

            event.preventDefault();

            seriesSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    }


    /* =========================================
       ACESSIBILIDADE INICIAL
    ========================================= */

    seriesButtons.forEach((button) => {

        if (!button.hasAttribute("aria-expanded")) {

            button.setAttribute("aria-expanded", "false");

        }

    });

    messageButtons.forEach((button) => {

        if (!button.hasAttribute("aria-expanded")) {

            button.setAttribute("aria-expanded", "false");

        }

    });

});
