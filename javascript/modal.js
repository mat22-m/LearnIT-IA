// ======================================================= SYSTÈME DE MODALES CUSTOM =======================================================

function showModal({ type = "info", title, message, btnLabel = "OK !", onClose = null } = {}) {

    // Icônes selon le type
    const icons = {
        success: "★",
        error:   "✗",
        info:    "ℹ",
        chapter: "▶",
        cyan:    "★"
    };

    // Labels du header selon le type
    const headers = {
        success: "MISSION RÉUSSIE",
        error:   "ERREUR DÉTECTÉE",
        info:    "INFORMATION",
        chapter: "CHAPITRE TERMINÉ",
        cyan:    "SUCCÈS"
    };

    // Style du bouton selon le type
    const btnClass = {
        success: "success_btn",
        error:   "primary",
        info:    "primary",
        chapter: "chapter_btn",
        cyan:    "cyan_btn"
    };

    const overlay = document.createElement("div");
    overlay.className = "modal_overlay";
    overlay.innerHTML = `
        <div class="modal_box">
            <div class="modal_header ${type}">
                <span class="modal_icon">${icons[type]}</span>
                <span>${headers[type]}</span>
            </div>
            <div class="modal_body">
                <p>${message}</p>
                ${type === "chapter" ? '<p class="modal_scan">>> CHARGEMENT...</p>' : ""}
            </div>
            <div class="modal_sep"></div>
            <div class="modal_footer">
                <button class="modal_btn ${btnClass[type]}">${btnLabel}</button>
            </div>
        </div>
    `;
    overlay.querySelector(".modal_box").classList.add("modal_box_" + type);

    document.body.appendChild(overlay);

    const btn = overlay.querySelector(".modal_btn");
    btn.focus();

    // Fermeture sur le bouton
    btn.addEventListener("click", () => {
        overlay.style.opacity = "0";
        overlay.style.transition = "opacity 0.15s ease";
        setTimeout(() => {
            overlay.remove();
            if (onClose) onClose();
        }, 150);
    });

    // Fermeture sur Entrée ou Échap
    const keyHandler = (e) => {
        if (e.key === "Enter" || e.key === "Escape") {
            btn.click();
            document.removeEventListener("keydown", keyHandler);
        }
    };
    document.addEventListener("keydown", keyHandler);
}