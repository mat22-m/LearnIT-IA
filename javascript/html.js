// ===================================================== LES VARIABLES  ==============================================================
let chapitre_name = "chapitre_1";
let exo_num = 0;
const chapitres_ids = Object.keys(cours_data);
let editor; // pas de pyo : on n'a pas besoin de Pyodide pour du HTML/CSS

// =============================================== INITIALISATION MONACO ==============================================

// require.config dit au navigateur où aller chercher les fichiers de l'éditeur
require.config({ paths: { 'vs': 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.33.0/min/vs' }});
require(['vs/editor/editor.main'], function() {
    // thème LearnIT adapté HTML/CSS : orange et bleu au lieu de jaune et bleu python
    monaco.editor.defineTheme('LearnITThemeHTML', {
        base: 'vs-dark', inherit: true,
        rules: [
            { token: 'tag', foreground: 'e34c26', fontStyle: 'bold' }, // balises HTML en orange
            { token: 'attribute.name', foreground: '264de4' }, // attributs en bleu CSS
            { token: 'attribute.value', foreground: '2ecc71' }, // valeurs en vert
            { token: 'string', foreground: '2ecc71' }, // strings en vert
        ],
        colors: { 'editor.background': '#010b17', 'editorCursor.foreground': '#FFFFFF' }
    });

    // langue HTML pour Monaco : coloration syntaxique HTML/CSS/JS automatique
    editor = monaco.editor.create(document.getElementById('monaco_editor'), {
        language: 'html', // HTML au lieu de python
        theme: 'LearnITThemeHTML',
        automaticLayout: true,
        fontSize: 16,
        fontFamily: 'monospace',
        minimap: { enabled: false },
        lineNumbers: "on",
    });
    charger_progression();
    charger_position();
    recalculer_progression();
    charger_exercice(chapitre_name, exo_num);
    generer_sidebar();
    afficher_pseudo_navbar();
});

// ====================================================== APERÇU HTML ==========================================================

/* injecte le code de l'éditeur directement dans l'iframe d'aperçu
   srcdoc = contenu HTML brut à afficher dans l'iframe */
function executer_html() {
    const code = editor.getValue();
    const iframe = document.getElementById("apercu_iframe");

    // animation "chargement" dans la barre d'URL
    const url_el = document.getElementById("url_text");
    if (url_el) {
        url_el.style.color = "#f58634";
        url_el.innerText = "Chargement...";
        setTimeout(() => {
            url_el.style.color = "#a0aec0";
            url_el.innerText = "learnit.html";
        }, 600);
    }

    // on injecte le code dans l'iframe — le navigateur le rend directement
    iframe.srcdoc = code;
}

// ======================================================= GESTION DES EXERCICES =========================================================
function charger_exercice(chap_id, exo_id) {
    chapitre_name = chap_id;
    exo_num = exo_id;
    const chapitre = cours_data[chap_id];
    const exo = chapitre.exercices[exo_id];

    // mettre a jour le cours
    const cours_reset = document.querySelector(".div_left");

    cours_reset.innerHTML = `
        <div class="cours">
            <h2 class="sous_titre">${exo.sous_titre}</h2>
            <h1 class="titre_cours">${exo.titre_exo}</h1>
            ${exo.contenu}
        </div>
    `;

    // remonter le scroll en haut
    cours_reset.scrollTop = 0;

    // charge le code de départ
    editor.setValue(exo.code_depart);

    // vide l'aperçu iframe quand on change d'exercice
    const iframe = document.getElementById("apercu_iframe");
    iframe.srcdoc = "";

    // info de la navbar du bas
    document.querySelector(".infos_bas h3").innerText = chapitre.titre;
    document.querySelector(".infos_bas p").innerText = `Exercice ${exo_id + 1} / ${chapitre.exercices.length}`;
    
    // boutons de navigation
    const btn_back = document.querySelector(".back");
    const btn_next = document.querySelector(".next");
    const btn_submit = document.querySelector(".submit");

    // bouton précédent
    const chapitre_index = chapitres_ids.indexOf(chapitre_name);
    const is_tout_premier_exo = chapitre_index === 0 && exo_id === 0;
    btn_back.disabled = is_tout_premier_exo;
    btn_back.style.opacity = is_tout_premier_exo ? "0.5" : "1";
    btn_back.style.cursor = is_tout_premier_exo ? "not-allowed" : "pointer";

    // état de l'exercice déjà reussi ou non 
    if (exo.reussi) {
        btn_next.disabled = false;
        btn_submit.disabled = true;
        btn_submit.innerText = "Mission Réussie !";
        btn_submit.style.background = "#0098da"; /* bleu CSS au lieu de jaune */
        btn_submit.style.boxShadow = "4px 4px 0px #005f8a";
        btn_submit.style.cursor = "default";
    } else {
        btn_next.disabled = true;
        btn_submit.disabled = false;
        btn_submit.innerText = "Valider la mission";
        btn_submit.style.background = "#2ecc71";
        btn_submit.style.boxShadow = "4px 4px 0px #1b7e43";
        btn_submit.style.cursor = "pointer";
    }

    recalculer_progression();
    btn_copy();
    sauvegarde_position();
    maj_sidebar_actif();
    fermer_sidebar();
}

function valider_exercice() {
    const exo = cours_data[chapitre_name].exercices[exo_num];
    const chapitre = cours_data[chapitre_name];
    const user_code = editor.getValue(); // récupère le code de l'utilisateur

    /* validation HTML/CSS : on vérifie le code avec check_syntax()
       pas de sortie console à comparer — on vérifie que les bonnes balises sont présentes */
    const syntax_correct = exo.check_syntax ? exo.check_syntax(user_code) : true;

    if (syntax_correct) {
        exo.reussi = true;
        sauvegarde_local();
        recalculer_progression();
        generer_sidebar();

        const est_dernier_exo = exo_num === chapitre.exercices.length - 1;
        if (est_dernier_exo && passer_au_chapitre_suivant()) {
            return;
        }

        document.querySelector(".next").disabled = false;
        const btn_submit = document.querySelector(".submit");
        btn_submit.disabled = true;
        btn_submit.innerText = "Mission Réussie !";
        btn_submit.style.background = "#0098da";
        btn_submit.style.boxShadow = "4px 4px 0px #005f8a";
        btn_submit.style.cursor = "default";
        showModal({
            type: "success",
            message: "Excellent ! Mission <strong>accomplie</strong> ! Passe au suivant !",
            btnLabel: "Continuer !"
        });
    } else {
        showModal({
            type: "error",
            message: "Pas tout à fait ! Vérifie que tu as bien utilisé <strong>toutes les balises demandées</strong>.",
            btnLabel: "Réessayer"
        });
    }
}

function etape_suivante() {
    const chapitre = cours_data[chapitre_name];

    if (exo_num < chapitre.exercices.length - 1) { // vérifie qu'on n'est pas au dernier
        exo_num++;
        charger_exercice(chapitre_name, exo_num);
    } else {
        if (!passer_au_chapitre_suivant()) showModal({
            type: "success",
            message: "Incroyable ! Tu as terminé <strong>tous les chapitres</strong> disponibles !",
            btnLabel: "🏆 Terminer"
        });
    }
}

function passer_au_chapitre_suivant() {
    const chapitre_index = chapitres_ids.indexOf(chapitre_name);
    const prochain_chapitre = chapitres_ids[chapitre_index + 1];
    if (!prochain_chapitre) return false;

    showModal({
        type: "chapter",
        message: "Tu as <strong>maîtrisé ce chapitre</strong> ! Prêt pour la suite ?",
        btnLabel: "Chapitre suivant ▶",
        onClose: () => charger_exercice(prochain_chapitre, 0)
    });
    return true;
}

function etape_precedente() {
    if (exo_num > 0) { // vérifie qu'on n'est pas au premier exo du chapitre
        exo_num--;
        charger_exercice(chapitre_name, exo_num);
    } else {
        // Premier exo du chapitre : aller au dernier exo du chapitre précédent
        const chapitre_index = chapitres_ids.indexOf(chapitre_name);
        if (chapitre_index <= 0) return; // déjà au tout début
        const chapitre_precedent = chapitres_ids[chapitre_index - 1];
        const dernier_exo = cours_data[chapitre_precedent].exercices.length - 1;
        charger_exercice(chapitre_precedent, dernier_exo);
    }
}

// sauvegarder dans le navigateur
// clé différente de Python pour ne pas mélanger les progressions
function sauvegarde_local() {
    localStorage.setItem('learnit_progression_html', JSON.stringify(cours_data));
    sauvegarde_position();
}

function sauvegarde_position() {
    localStorage.setItem('learnit_position_html', JSON.stringify({ chapitre_name, exo_num }));
}

// charger au démarrage
function charger_progression() {
    const saved = localStorage.getItem('learnit_progression_html'); // clé spécifique HTML
    if (saved) {
        const save_data = JSON.parse(saved);
        for (let chap in save_data) {
            if (!save_data[chap] || !Array.isArray(save_data[chap].exercices)) continue;
            save_data[chap].exercices.forEach((exo_saved, index) => {
                if (cours_data[chap] && cours_data[chap].exercices[index]) {
                    cours_data[chap].exercices[index].reussi = exo_saved.reussi;
                }
            });
        }
    }
}

function charger_position() {
    const saved_position = localStorage.getItem('learnit_position_html'); // clé spécifique HTML
    if (!saved_position) return;

    try {
        const position = JSON.parse(saved_position);
        const chapitre_existe = chapitres_ids.includes(position.chapitre_name);
        if (!chapitre_existe) return;

        const total_exos = cours_data[position.chapitre_name].exercices.length;
        const exo_valide = Number.isInteger(position.exo_num) && position.exo_num >= 0 && position.exo_num < total_exos;
        if (!exo_valide) return;

        chapitre_name = position.chapitre_name;
        exo_num = position.exo_num;
    } catch (_) {
        // ignore les positions corrompues
    }
}

function recalculer_progression() {
    const chapitre = cours_data[chapitre_name];
    let total_exo = chapitre.exercices.length;
    let reussis = chapitre.exercices.filter(exo => exo.reussi).length;

    let pourcentage = Math.round((reussis / total_exo) * 100);
    update_progression(pourcentage);
}

function update_progression(pourcentage) {
    document.querySelector(".progress_bar").style.width = pourcentage + "%";
    document.querySelector(".progress_percent").innerText = pourcentage + "%";
}

function btn_copy() {
    document.querySelectorAll(".cours pre").forEach((pre) => {
        // Éviter de créer un second wrapper si déjà fait
        if (pre.parentNode.classList.contains("pre_wrapper")) return;

        // Créer le wrapper autour du <pre>
        const wrapper = document.createElement("div");
        wrapper.className = "pre_wrapper";

        // Insérer le wrapper à la place du <pre>
        pre.parentNode.insertBefore(wrapper, pre);
        wrapper.appendChild(pre);

        // Créer le bouton Copie dans le wrapper (pas dans le <pre>)
        const button = document.createElement("button");
        button.innerText = "Copie";
        button.className = "copy-btn";
        button.onclick = () => {
            const code = pre.querySelector("code");
            navigator.clipboard.writeText(code ? code.innerText : pre.innerText);
            button.classList.add("active");
            button.innerText = "Copié !";
            setTimeout(() => {
                button.innerText = "Copie";
                button.classList.remove("active");
            }, 2000);
        };
        wrapper.appendChild(button);
    });
}

// ======================================================= SIDEBAR CHAPITRES & EXERCICES =========================================================

/* génère toute la sidebar avec les chapitres et exercices
   un exercice non réussi aura un cadenas si le précédent n'est pas fini */
function generer_sidebar() {
    const contenu = document.getElementById("sidebar_contenu");
    contenu.innerHTML = "";

    chapitres_ids.forEach((chap_id, chap_index) => {
        const chapitre = cours_data[chap_id];

        const nb_reussis = chapitre.exercices.filter(exo => exo.reussi).length;
        const tout_reussi = nb_reussis === chapitre.exercices.length;

        // Un chapitre est accessible seulement si c'est le premier
        // ou si le chapitre PRÉCÉDENT est entièrement terminé
        const chap_precedent_id = chap_index > 0 ? chapitres_ids[chap_index - 1] : null;
        const chap_precedent_termine = chap_precedent_id
            ? cours_data[chap_precedent_id].exercices.every(exo => exo.reussi)
            : true; // premier chapitre toujours accessible
        const chap_verrouille = !chap_precedent_termine && nb_reussis === 0;

        const bloc_chapitre = document.createElement("div");
        bloc_chapitre.className = "sidebar_chapitre";

        const header_chap = document.createElement("div");
        header_chap.className = "sidebar_chap_header" + (chap_verrouille ? " chap_verrouille" : "");
        header_chap.innerHTML = `
            <span class="sidebar_chap_titre">${chapitre.titre}</span>
            <span class="sidebar_chap_badge ${tout_reussi ? 'badge_termine' : ''}">
                ${chap_verrouille ? '🔒' : tout_reussi ? '✓' : `${nb_reussis}/${chapitre.exercices.length}`}
            </span>
        `;

        const liste_exos = document.createElement("div");
        liste_exos.className = "sidebar_exos_liste";

        // Chapitre actuel ouvert par défaut
        if (chap_id === chapitre_name) {
            liste_exos.classList.add("ouvert");
            header_chap.classList.add("actif");
        }

        if (chap_verrouille) {
            // Chapitre verrouillé : clic sur le header → message
            header_chap.addEventListener("click", () => {
                showModal({
                    type: "error",
                    message: "Tu dois d'abord <strong>terminer le chapitre précédent</strong> pour débloquer celui-ci !",
                    btnLabel: "Compris !"
                });
            });
        } else {
            // Chapitre accessible : toggle ouverture/fermeture
            header_chap.addEventListener("click", () => {
                liste_exos.classList.toggle("ouvert");
                header_chap.classList.toggle("actif");
            });

            // Générer les exercices du chapitre
            chapitre.exercices.forEach((exo, exo_index) => {
                const ligne_exo = document.createElement("div");

                const exo_precedent_reussi = exo_index === 0 || chapitre.exercices[exo_index - 1].reussi;
                const est_verrouille = !exo_precedent_reussi && !exo.reussi;

                ligne_exo.className = `sidebar_exo_ligne ${exo.reussi ? 'exo_reussi' : ''} ${est_verrouille ? 'exo_verrouille' : ''}`;

                if (chap_id === chapitre_name && exo_index === exo_num) {
                    ligne_exo.classList.add("exo_actif");
                }

                ligne_exo.innerHTML = `
                    <span class="sidebar_exo_icone">
                        ${exo.reussi ? '✓' : est_verrouille ? '🔒' : '▷'}
                    </span>
                    <span class="sidebar_exo_nom">Exo ${exo_index + 1}</span>
                `;

                if (!est_verrouille) {
                    const _chap = chap_id;
                    const _exo  = exo_index;
                    ligne_exo.addEventListener("click", () => {
                        fermer_sidebar();
                        setTimeout(() => charger_exercice(_chap, _exo), 50);
                    });
                } else {
                    ligne_exo.addEventListener("click", () => {
                        showModal({
                            type: "error",
                            message: "Tu dois d'abord <strong>terminer l'exercice précédent</strong> pour débloquer celui-ci !",
                            btnLabel: "Compris !"
                        });
                    });
                }

                liste_exos.appendChild(ligne_exo);
            });
        }

        bloc_chapitre.appendChild(header_chap);
        bloc_chapitre.appendChild(liste_exos);
        contenu.appendChild(bloc_chapitre);
    });
}


/* ouvre ou ferme la sidebar */
function toggle_sidebar() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebar_overlay");
    sidebar.classList.toggle("sidebar_ouverte");
    overlay.classList.toggle("overlay_actif");
}

/* ferme la sidebar */
function fermer_sidebar() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebar_overlay");
    sidebar.classList.remove("sidebar_ouverte");
    overlay.classList.remove("overlay_actif");
}

/* met en surbrillance l'exo actuel dans la sidebar sans tout regénérer */
function maj_sidebar_actif() {
    document.querySelectorAll(".sidebar_exo_ligne").forEach(el => el.classList.remove("exo_actif"));

    const chap_index = chapitres_ids.indexOf(chapitre_name);
    const blocs_chap = document.querySelectorAll(".sidebar_chapitre");
    if (!blocs_chap[chap_index]) return;

    const lignes = blocs_chap[chap_index].querySelectorAll(".sidebar_exo_ligne");
    if (lignes[exo_num]) lignes[exo_num].classList.add("exo_actif");
}

// ======================================================= COMPTE UTILISATEUR DANS LA NAVBAR =========================================================

/* affiche l'avatar pixel art dans la navbar avec la première lettre du pseudo */
function afficher_pseudo_navbar() {
    const user = get_user_connecte();
    if (!user) return;

    const lien = document.getElementById("lien_compte");
    if (!lien) return;

    const nom = user.pseudo || user.email.split("@")[0];
    lien.innerText = nom.charAt(0).toUpperCase();

    // palette de couleurs pixel art selon la lettre
    const couleurs_avatar = {
        A: "#FF6B6B", B: "#FFD43B", C: "#00d4ff", D: "#2ecc71",
        E: "#e74c3c", F: "#9b59b6", G: "#f39c12", H: "#1abc9c",
        I: "#3776AB", J: "#e91e63", K: "#00bcd4", L: "#8bc34a",
        M: "#00d4ff",
        N: "#ff9800", O: "#607d8b", P: "#3776AB", Q: "#673ab7",
        R: "#f44336", S: "#4caf50", T: "#FFD43B", U: "#009688",
        V: "#8bc34a", W: "#ff5722", X: "#9c27b0", Y: "#ffc107",
        Z: "#03a9f4"
    };

    const lettre = nom.charAt(0).toUpperCase();
    const couleur = couleurs_avatar[lettre] || "#00d4ff";

    lien.style.backgroundColor = couleur;

    const ombre = assombrir_couleur(couleur, 0.5);
    lien.style.boxShadow = `4px 0px 0px ${ombre}, 0px 4px 0px ${ombre}, 4px 4px 0px ${ombre}`;

    lien.title = nom;
}

/* assombrit une couleur hex en multipliant chaque composante RGB par le facteur donné */
function assombrir_couleur(hex, facteur) {
    const r = Math.round(parseInt(hex.slice(1, 3), 16) * facteur);
    const g = Math.round(parseInt(hex.slice(3, 5), 16) * facteur);
    const b = Math.round(parseInt(hex.slice(5, 7), 16) * facteur);
    return "#" + [r, g, b].map(v => v.toString(16).padStart(2, "0")).join("");
}

// ======================================================= Responsive ============================================================

// refresh au resize — exactement comme Python
let resize_timer;
window.addEventListener('resize', () => { // quand l'utilisateur modifie la taille de la fenetre
    clearTimeout(resize_timer); // annule le chrono 
    resize_timer = setTimeout(() => { // nouveau chrono de 0,3ms
        if (window.innerWidth > 899) { location.reload(); } // refresh seulement si on repasse en desktop
        if (editor) editor.layout(); // adapte l'editeur a la nouvel fenetre
    }, 300);
});

// Onglets Mobile — "terminal" devient "aperçu" pour HTML/CSS
function showTab(tabName, btn) {
    document.querySelectorAll('.tab_btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const views = {
        'cours':    ['.div_left'],
        'code':     ['.interpreteur', '.btn_run'],
        'terminal': ['.terminal', '.submit', '.group_btn']
    };

    document.querySelectorAll('.div_left, .div_right, .interpreteur, .terminal, .btn_run, .submit, .group_btn')
            .forEach(el => el.style.display = 'none');

    if (tabName === 'cours') {
        document.querySelector('.div_left').style.display = 'block';
    } else {
        document.querySelector('.div_right').style.display = 'flex';
        views[tabName].forEach(s => {
            const el = document.querySelector(s);
            if (el) el.style.display = (s === '.terminal' || s === '.interpreteur') ? 'flex' : 'block';
        });
        if (tabName === 'code' && editor) setTimeout(() => editor.layout(), 50);
    }
}

window.addEventListener('load', () => {
    if (window.innerWidth <= 899) {
        const btn = document.querySelector('.tab_btn');
        if (btn) showTab('cours', btn);
    }
});

// On crée une variable pour stocker l'orientation actuelle
let orientationActuelle = window.screen.orientation.type;

// On écoute le changement d'orientation
window.addEventListener("orientationchange", function() {
    setTimeout(function() {
        location.reload();
    }, 200);
});


// ======================================================= REDIMENSIONNEMENT DES COLONNES =======================================================

(function() {
    // On initialise le resize uniquement sur desktop (> 899px)
    function init_resize() {
        if (window.innerWidth <= 899) return; // mobile/tablet : onglets, pas de resize

        const principal   = document.getElementById("div_principal");
        const col_cours   = document.getElementById("col_cours");
        const col_editeur = document.getElementById("col_editeur");
        const col_apercu  = document.getElementById("col_apercu");
        const r1          = document.getElementById("resizer_1");
        const r2          = document.getElementById("resizer_2");

        if (!principal || !r1 || !r2) return;

        // Largeurs initiales en px basées sur les % CSS
        function set_initial_widths() {
            const total = principal.offsetWidth;
            if (!col_cours.style.width) {
                col_cours.style.width   = Math.round(total * 0.30) + "px";
                col_editeur.style.width = Math.round(total * 0.38) + "px";
                // col_apercu prend le reste avec flex:1
            }
        }
        set_initial_widths();

        // Redimensionnement d'un séparateur
        function make_resizable(resizer, col_left, col_right_or_null) {
            let x_start = 0;
            let w_left_start = 0;
            let w_right_start = 0;

            function on_mousedown(e) {
                e.preventDefault();
                x_start = e.clientX;
                w_left_start = col_left.offsetWidth;
                if (col_right_or_null) w_right_start = col_right_or_null.offsetWidth;
                resizer.classList.add("dragging");
                document.body.style.cursor = "col-resize";
                document.body.style.userSelect = "none";

                document.addEventListener("mousemove", on_mousemove);
                document.addEventListener("mouseup", on_mouseup);
            }

            function on_mousemove(e) {
                const dx = e.clientX - x_start;
                const total = principal.offsetWidth;

                // Nouvelle largeur de la colonne gauche
                let new_left = w_left_start + dx;

                // Limites min/max
                const min_px = 140;
                const max_px = total * 0.65;
                if (new_left < min_px) new_left = min_px;
                if (new_left > max_px) new_left = max_px;

                col_left.style.width = new_left + "px";

                // Si on redimensionne entre col 1 et col 2 :
                // la col 2 compense pour ne pas écraser l'aperçu
                if (col_right_or_null) {
                    let new_right = w_right_start - dx;
                    if (new_right < min_px) new_right = min_px;
                    if (new_right > total * 0.65) new_right = total * 0.65;
                    col_right_or_null.style.width = new_right + "px";
                }

                // Dire à Monaco de recalculer sa taille
                if (editor) editor.layout();
            }

            function on_mouseup() {
                resizer.classList.remove("dragging");
                document.body.style.cursor = "";
                document.body.style.userSelect = "";
                document.removeEventListener("mousemove", on_mousemove);
                document.removeEventListener("mouseup", on_mouseup);
                if (editor) editor.layout();
            }

            // Touch support (tablet avec stylet ou doigt)
            function on_touchstart(e) {
                if (e.touches.length !== 1) return;
                x_start = e.touches[0].clientX;
                w_left_start = col_left.offsetWidth;
                if (col_right_or_null) w_right_start = col_right_or_null.offsetWidth;
                resizer.classList.add("dragging");
                document.body.style.userSelect = "none";

                document.addEventListener("touchmove", on_touchmove, { passive: false });
                document.addEventListener("touchend", on_touchend);
            }

            function on_touchmove(e) {
                e.preventDefault();
                const dx = e.touches[0].clientX - x_start;
                const total = principal.offsetWidth;
                const min_px = 140;
                const max_px = total * 0.65;

                let new_left = w_left_start + dx;
                if (new_left < min_px) new_left = min_px;
                if (new_left > max_px) new_left = max_px;
                col_left.style.width = new_left + "px";

                if (col_right_or_null) {
                    let new_right = w_right_start - dx;
                    if (new_right < min_px) new_right = min_px;
                    if (new_right > max_px) new_right = max_px;
                    col_right_or_null.style.width = new_right + "px";
                }

                if (editor) editor.layout();
            }

            function on_touchend() {
                resizer.classList.remove("dragging");
                document.body.style.userSelect = "";
                document.removeEventListener("touchmove", on_touchmove);
                document.removeEventListener("touchend", on_touchend);
                if (editor) editor.layout();
            }

            resizer.addEventListener("mousedown", on_mousedown);
            resizer.addEventListener("touchstart", on_touchstart, { passive: false });
        }

        // r1 : entre cours et éditeur — les deux colonnes se redimensionnent ensemble
        make_resizable(r1, col_cours, col_editeur);

        // r2 : entre éditeur et aperçu — seul l'éditeur change (l'aperçu prend le reste avec flex:1)
        make_resizable(r2, col_editeur, null);
    }

    // Init au chargement (après Monaco)
    window.addEventListener("load", function() {
        if (window.innerWidth > 899) {
            setTimeout(init_resize, 300); // laisser Monaco s'initialiser
        }
    });

    // Re-init si on passe desktop ↔ mobile
    window.addEventListener("resize", function() {
        if (window.innerWidth > 899) {
            const col_cours   = document.getElementById("col_cours");
            const col_editeur = document.getElementById("col_editeur");
            if (col_cours && !col_cours.style.width) {
                setTimeout(init_resize, 100);
            }
        }
    });
})();