// ===================================================== LES VARIABLES  ==============================================================
let chapitre_name = "chapitre_1";
let exo_num = 0;
const chapitres_ids = Object.keys(cours_data);
let pyo;
let editor;
let pythonNamespace = {};

// =============================================== INITIALISATION MONACO & PYODIDE ==============================================

// require.config dit au navigateur où aller cherhcer les fichiers de l'éditeur
require.config({ paths: { 'vs': 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.33.0/min/vs' }});
require(['vs/editor/editor.main'], function() {
    // definir le thème de l'éditeur une fois charger
    monaco.editor.defineTheme('LearnITTheme', {
        base: 'vs-dark', inherit: true,
        rules: [
            { token: 'keyword', foreground: 'FFD43B', fontStyle: 'bold' }, // mot clé en jaune et en gras
            { token: 'string', foreground: '3776AB' }, // les chaines de caractère en bleu
        ],
        colors: { 'editor.background': '#010b17', 'editorCursor.foreground': '#FFFFFF' } // fond et curseur de l'éditeur
    });

    // on recupere le id="monaco_editor" pour mettre l'éditeur dans cette div
    editor = monaco.editor.create(document.getElementById('monaco_editor'), {
        language: 'python',
        theme: 'LearnITTheme',
        automaticLayout: true, // s'adapte automatiquement a la fenetre
        fontSize: 16,
        fontFamily: 'monospace',
        minimap: { enabled: false }, // enleve la mini carte a droite
        lineNumbers: "on",
    });
    charger_progression();
    charger_position();
    recalculer_progression();
    charger_exercice(chapitre_name, exo_num);
    generer_sidebar(); // construit la sidebar au chargement
    afficher_pseudo_navbar(); // affiche le pseudo si connecté
});

// async permet d'utiliser await
async function charger_pyodide() {
    pyo = await loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.25.0/full/" });
    document.getElementById("console").innerText = "Prêt à coder !"; // une fois charger cela affiche ce texte
}
charger_pyodide();

// ====================================================== EXECUTION PYTHON ==========================================================
async function executer_python() {
    const console = document.getElementById("console");
    const code = editor.getValue(); // recupere le texte de l'utilisateur

    console.innerText = ""; // efface l'ancien texte
    console.parentElement.scrollTop = 0; // remet le scroll en haut
    console.innerText = "Exécution...\n";

    // tout ce qui a dans le try peut générer une erreur
    try {
        // détection d'imports
        const imports = code.match(/^(?:from|import)\s+(\w+)/gm);
        // si on a trouvé des imports
        if (imports) {
            const modules = [...new Set(imports.map((imp) => imp.split(/\s+/)[1]))];
            const packages_dispo = ["numpy", "pandas", "matplotlib", "scipy", "scikit-learn", "pillow", "requests", "beautifulsoup4"];
            for (const module of modules) {
                if (packages_dispo.includes(module)) {
                    console.innerText += `Chargement de ${module}...\n`;
                    await pyo.loadPackage(module);
                }
            }
        }

        // config python
        await pyo.runPythonAsync(`
            import sys, io, builtins
            sys.stdout = io.StringIO()
            sys.stderr = io.StringIO()
            def custom_input(prompt=""):
                if prompt: print(prompt, end="")
                from js import window
                result = window.prompt(prompt)
                if result is None: raise KeyboardInterrupt("Input annulé")
                print(result)
                return result
            builtins.input = custom_input
        `);

        if (Object.keys(pythonNamespace).length === 0) { // vérifie si l'objet est vide
            pythonNamespace = pyo.globals.get("dict")(); // créé un dictionnaire python global
        }
        await pyo.runPythonAsync(code, { globals: pythonNamespace }); // execute le code de l'utilisateur

        const stdout = pyo.runPython("sys.stdout.getvalue()"); // récupère ce qui a été écrit
        const stderr = pyo.runPython("sys.stderr.getvalue()"); // récupère les erreurs

        let resultat = stdout;
        if (stderr) resultat += "\n Avertissements:\n" + stderr;

        console.innerText = resultat || "Exécuté avec succès (aucune sortie)";
    } catch (err) {
        console.innerText = "Erreur Python :\n\n" + err.message;
    }
}

// ======================================================= GESTION DES EXERCICES =========================================================
function charger_exercice(chap_id, exo_id) {
    chapitre_name = chap_id;
    exo_num = exo_id;
    const chapitre = cours_data[chap_id];
    const exo = chapitre.exercices[exo_id];

    // mettre a jour le cours
    const cours_reset = document.querySelector(".div_left"); // séléctionne .div_left

    // ici ${...} permet d'insérer directement du javascript
    cours_reset.innerHTML = `
        <div class="cours">
            <h2 class="sous_titre">${exo.sous_titre}</h2>
            <h1 class="titre_cours">${exo.titre_exo}</h1>
            ${exo.contenu}
        </div>
    `;

    // remonter le scroll en haut
    cours_reset.scrollTop = 0;

    // charge le code de départ par exemple : # Ecris ton code ici
    editor.setValue(exo.code_depart);


    // info de la navbar du bas

    document.querySelector(".infos_bas h3").innerText = chapitre.titre;
    // l'exo actuel +1 pour passer au prochain et ca sur tout les exos du chapitre
    document.querySelector(".infos_bas p").innerText = `Exercice ${exo_id + 1} / ${chapitre.exercices.length}`;
    
    // boutons de navigation
    const btn_back = document.querySelector(".back");
    const btn_next = document.querySelector(".next");
    const btn_submit = document.querySelector(".submit");

    // bouton précédent
    const chapitre_index = chapitres_ids.indexOf(chapitre_name);
    const is_tout_premier_exo = chapitre_index === 0 && exo_id === 0;
    btn_back.disabled = is_tout_premier_exo; // bouton désactiver si on est au tout premier exo
    btn_back.style.opacity = is_tout_premier_exo ? "0.5" : "1"; // condition ? valeur si vrai : valeur si faux
    btn_back.style.cursor = is_tout_premier_exo ? "not-allowed" : "pointer"; // condition ? valeur si vrai : valeur si faux

    // état de l'exercice déjà reussi ou non 
    if (exo.reussi) {
        btn_next.disabled = false; // débloque le bouton suivant
        btn_submit.disabled = true; // on bloque le bouton valider
        btn_submit.innerText = "Mission Réussie !";
        btn_submit.style.background = "#FFD43B";
        btn_submit.style.boxShadow = "4px 4px 0px #a98d24ff";
        btn_submit.style.cursor = "default";
    } else {
        btn_next.disabled = true; // bloque le bouton suivant
        btn_submit.disabled = false; // active le bouton valider
        btn_submit.innerText = "Valider la mission";
        btn_submit.style.background = "#2ecc71";
        btn_submit.style.boxShadow = "4px 4px 0px #1b7e43";
        btn_submit.style.cursor = "pointer";
    }

    recalculer_progression();
    btn_copy();
    sauvegarde_position();
    maj_sidebar_actif(); // met en surbrillance l'exo actuel dans la sidebar
    fermer_sidebar(); // referme la sidebar automatiquement quand on change d'exo
}

function valider_exercice() {
    const exo = cours_data[chapitre_name].exercices[exo_num];
    const chapitre = cours_data[chapitre_name];
    const sortie_python = pyo.runPython("sys.stdout.getvalue()").trim(); // récupère la sortie python --- .trim enleve les espaces
    const user_code = editor.getValue(); // récupère le code de l'utilisateur
    const sortie_correct = exo.solution === "" ? true : sortie_python === exo.solution.trim(); // compare la sortie avec la solution
    // si une fonction check_syntax existe on l'execute sinon tjrs vrai
    const syntax_correct = exo.check_syntax ? exo.check_syntax(user_code) : true; 

    if (sortie_correct && syntax_correct) {
        exo.reussi = true;
        sauvegarde_local(); // sauvegarde la progression
        recalculer_progression(); // met a jour la progression globale sur tous les chapitres
        generer_sidebar(); // regenere la sidebar pour mettre a jour les cadenas / checkmarks
        const est_dernier_exo = exo_num === chapitre.exercices.length - 1;
        if (est_dernier_exo && passer_au_chapitre_suivant()) {
            return;
        }

        document.querySelector(".next").disabled = false; // debloque le btn suivant
        const btn_submit = document.querySelector(".submit");
        btn_submit.disabled = true; // désactive le btn valider
        btn_submit.innerText = "Mission Réussie !";
        btn_submit.style.background = "#FFD43B";
        btn_submit.style.boxShadow = "4px 4px 0px #a98d24ff";
        btn_submit.style.cursor = "default";
        showModal({
            type: "success",
            message: "Excellent ! Mission <strong>accomplie</strong> ! Passe au suivant !",
            btnLabel: "Continuer !"
        });
    } else {
        showModal({
            type: "error",
            message: !syntax_correct
                ? "Presque ! Respecte bien les contraintes de code <strong>(virgules, pas de guillemets sur les nombres)</strong>."
                : "Le résultat ne correspond pas. Vérifie les <strong>majuscules</strong> et les <strong>espaces</strong> !",
            btnLabel: "Réessayer"
        });
    }
}

function etape_suivante() {
    const chapitre = cours_data[chapitre_name];

    if (exo_num < chapitre.exercices.length - 1) { // vérifie qu'on n'est pas au dernier
        exo_num++; // ajoute +1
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
    // On relit les variables globales fraîches (mises à jour même via la sidebar)
    const chap_actuel = chapitre_name;
    const exo_actuel  = exo_num;

    if (exo_actuel > 0) {
        charger_exercice(chap_actuel, exo_actuel - 1);
    } else {
        const chapitre_index = chapitres_ids.indexOf(chap_actuel);
        if (chapitre_index <= 0) return;
        const chap_precedent = chapitres_ids[chapitre_index - 1];
        const dernier_exo = cours_data[chap_precedent].exercices.length - 1;
        charger_exercice(chap_precedent, dernier_exo);
    }
}

// sauvegarder dans le navigateur
function sauvegarde_local() {
    localStorage.setItem('learnit_progression', JSON.stringify(cours_data)); // JSON.stringify => transforme un objet JS en texte
    sauvegarde_position();
}

function sauvegarde_position() {
    localStorage.setItem('learnit_position', JSON.stringify({ chapitre_name, exo_num }));
}

// charger au démarrage
function charger_progression() {
    const saved = localStorage.getItem('learnit_progression'); // recupère les données sauvegardé
    if (saved) {
        const save_data = JSON.parse(saved); // JSON.parse => transforme un texte en un objet JS en texte
        // parcourt chaque chapitre dans la sauvegarde
        for (let chap in save_data) {
            if (!save_data[chap] || !Array.isArray(save_data[chap].exercices)) continue;
            // pour chaque exo sauvegardé on le met en reussi
            save_data[chap].exercices.forEach((exo_saved, index) => {
                if (cours_data[chap] && cours_data[chap].exercices[index]) {
                    cours_data[chap].exercices[index].reussi = exo_saved.reussi;
                }
            });
        }
    }
}

function charger_position() {
    const saved_position = localStorage.getItem('learnit_position');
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
    document.querySelector(".progress_bar").style.width = pourcentage + "%"; // met le pourcentage en %
    document.querySelector(".progress_percent").innerText = pourcentage + "%"; // met à jour le texte 
}

function btn_copy() {
    // selectionne tout les éléments pre et pour chaque bloc de code trouvé on exécute block
    document.querySelectorAll(".cours pre").forEach((block) => {
        // si un btn copy-btn existe déjà on arrete le return
        if (block.querySelector(".copy-btn")) return;

        // création du btn
        const button = document.createElement("button");
        button.innerText = "Copie";
        button.className = "copy-btn";
        button.onclick = () => {
            navigator.clipboard.writeText(block.querySelector("code").innerText); // envoie le code de pre ds le presse papiers
            button.classList.add("active");
            button.innerText = "Copié !";
            setTimeout(() => { // on dit au navigateur d'attendre 2s puis on retire la class active
                button.innerText = "Copie";
                button.classList.remove("active");
            }, 2000);
        };
        block.appendChild(button); // permet de rendre le btn visible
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
    // enleve tous les anciens actifs
    document.querySelectorAll(".sidebar_exo_ligne").forEach(el => el.classList.remove("exo_actif"));

    // retrouve les bons index pour pointer sur la bonne ligne
    const chap_index = chapitres_ids.indexOf(chapitre_name);
    const blocs_chap = document.querySelectorAll(".sidebar_chapitre");
    if (!blocs_chap[chap_index]) return;

    const lignes = blocs_chap[chap_index].querySelectorAll(".sidebar_exo_ligne");
    if (lignes[exo_num]) lignes[exo_num].classList.add("exo_actif");
}

// ======================================================= COMPTE UTILISATEUR DANS LA NAVBAR =========================================================

/* affiche l'avatar pixel art dans la navbar avec la première lettre du pseudo
   chaque lettre a sa propre couleur pour que ça soit visuel et unique */
function afficher_pseudo_navbar() {
    const user = get_user_connecte();
    if (!user) return;

    const lien = document.getElementById("lien_compte");
    if (!lien) return;

    // pseudo si dispo sinon on prend ce qui est avant le @
    const nom = user.pseudo || user.email.split("@")[0];

    // on affiche uniquement la première lettre en majuscule
    lien.innerText = nom.charAt(0).toUpperCase();

    // palette de couleurs pixel art selon la lettre
    // chaque lettre de l'alphabet a sa couleur assignée
    const couleurs_avatar = {
        A: "#FF6B6B", B: "#FFD43B", C: "#00d4ff", D: "#2ecc71",
        E: "#e74c3c", F: "#9b59b6", G: "#f39c12", H: "#1abc9c",
        I: "#3776AB", J: "#e91e63", K: "#00bcd4", L: "#8bc34a",
        M: "#00d4ff", /* cyan comme le logo de référence */
        N: "#ff9800", O: "#607d8b", P: "#3776AB", Q: "#673ab7",
        R: "#f44336", S: "#4caf50", T: "#FFD43B", U: "#009688",
        V: "#8bc34a", W: "#ff5722", X: "#9c27b0", Y: "#ffc107",
        Z: "#03a9f4"
    };

    const lettre = nom.charAt(0).toUpperCase();
    const couleur = couleurs_avatar[lettre] || "#00d4ff"; /* cyan par défaut */

    // applique la couleur de fond de l'avatar
    lien.style.backgroundColor = couleur;

    /* ombre portée pixel art dans la même teinte mais plus foncée
       on assombrit en multipliant chaque composante par 0.5 */
    const ombre = assombrir_couleur(couleur, 0.5);
    lien.style.boxShadow = `4px 0px 0px ${ombre}, 0px 4px 0px ${ombre}, 4px 4px 0px ${ombre}`;

    // title natif au survol : affiche le pseudo complet
    lien.title = nom;
}

/* assombrit une couleur hex en multipliant chaque composante RGB par le facteur donné
   ex: assombrir_couleur("#00d4ff", 0.5) => "#006a80" */
function assombrir_couleur(hex, facteur) {
    // enleve le # et sépare en R G B
    const r = Math.round(parseInt(hex.slice(1, 3), 16) * facteur);
    const g = Math.round(parseInt(hex.slice(3, 5), 16) * facteur);
    const b = Math.round(parseInt(hex.slice(5, 7), 16) * facteur);
    // remet en hex sur 2 caractères minimum
    return "#" + [r, g, b].map(v => v.toString(16).padStart(2, "0")).join("");
}

// ======================================================= Responsive ============================================================

// refresh au resize
let resize_timer;
window.addEventListener('resize', () => { // quand l'utilisateur modifie la taille de la fenetre
    clearTimeout(resize_timer); // annule le chrono 
    resize_timer = setTimeout(() => { // nouveau chrono de 0,3ms
        if (window.innerWidth > 899) { location.reload(); } // refresh seulement si on repasse en desktop
        if (editor) editor.layout(); // adapte l'editeur a la nouvel fenetre
    }, 300);
});

// Onglets Mobile
function showTab(tabName, btn) {
    document.querySelectorAll('.tab_btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const views = {
        'cours': ['.div_left'],
        'code': ['.interpreteur', '.btn_run'],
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
            if(el) el.style.display = (s==='.terminal' || s==='.interpreteur') ? 'flex' : 'block';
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
    // Petit délai pour laisser le temps au navigateur de pivoter
    setTimeout(function() {
        location.reload();
    }, 200);
});