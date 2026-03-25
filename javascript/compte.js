// ======================================================= CRÉATION / CONNEXION =======================================================

function creer_compte() {

    // recupere les id
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // erreur si un des champs sont vides (|| = ou)
    if (email === "" || password === "") {
        showModal({ type: "error", message: "Les <strong>champs sont vides</strong> !", btnLabel: "Réessayer" });
        return;
    }

    // verifier que l'email a un format valide
    if (!email.includes("@") || !email.includes(".")) {
        showModal({ type: "error", message: "L'<strong>email n'est pas valide</strong> !", btnLabel: "Réessayer" });
        return;
    }

    // le mot de passe doit faire au moins 6 caractères
    if (password.length < 6) {
        showModal({ type: "error", message: "Le mot de passe doit faire <strong>au moins 6 caractères</strong> !", btnLabel: "Réessayer" });
        return;
    }

    // recuperer les utilisateur existant
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // verifier si l'email existe deja
    const user_existe = users.find(user => user.email === email);

    if (user_existe) {
        showModal({ type: "error", message: "Cet <strong>email existe déjà</strong> !", btnLabel: "Réessayer" });
        return;
    }

    // ajouter le nouvel utilisateur avec sa date d'inscription
    users.push({
        email: email,
        password: password,
        date_inscription: new Date().toLocaleDateString("fr-FR"), // date du jour en français
        progression_python: 0, // progression python au départ
        langages_choisis: [] // les langages que l'utilisateur a sélectionné
    });

    // sauvegarder le tableau
    localStorage.setItem("users", JSON.stringify(users));

    showModal({ type: "cyan", message: "Compte créé avec <strong>succès</strong> ! Redirection...", btnLabel: "C'est parti !", onClose: () => window.location.href = "/html/choisir_langage.html" });

}

function connexion() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // recupere les utilisateur existant
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // verifie si l'email et le mot de passe existe deja 
    const user = users.find(user => user.email === email && user.password === password);

    if (user) {
        // on sauvegarde l'email de l'utilisateur connecté pour le retrouver partout
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("user_connecte", email);
        showModal({ type: "cyan", message: "<strong>Connexion réussie</strong> ! Redirection...", btnLabel: "C'est parti !", onClose: () => window.location.href = "/html/choisir_langage.html" });
    } else {
        showModal({ type: "error", message: "<strong>Email ou mot de passe</strong> incorrect.", btnLabel: "Réessayer" });
    }
}

// ======================================================= BOUTON OEIL MOT DE PASSE =======================================================

/* toggle entre voir et cacher le mot de passe
   id_input = l'id de l'input password
   id_btn = l'id du bouton oeil pour changer son style */
function toggle_password(id_input, id_btn) {
    const input = document.getElementById(id_input);
    const btn = document.getElementById(id_btn);

    if (input.type === "password") {
        // on montre le mot de passe
        input.type = "text";
        btn.classList.add("actif"); /* change la couleur de l'oeil */
        // remplace le svg par un oeil barré
        btn.querySelector(".icone_oeil").innerHTML = `
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
            <line x1="1" y1="1" x2="23" y2="23"/>
        `;
    } else {
        // on cache le mot de passe
        input.type = "password";
        btn.classList.remove("actif"); /* remet la couleur de base */
        // remet l'oeil ouvert
        btn.querySelector(".icone_oeil").innerHTML = `
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
            <circle cx="12" cy="12" r="3"/>
        `;
    }
}

// ======================================================= GESTION DU COMPTE UTILISATEUR =======================================================

/* recupere l'utilisateur actuellement connecté depuis le localStorage */
function get_user_connecte() {
    const email = localStorage.getItem("user_connecte");
    if (!email) return null;

    const users = JSON.parse(localStorage.getItem("users")) || [];
    return users.find(user => user.email === email) || null;
}

/* met a jour les données d'un utilisateur dans le localStorage */
function update_user(email, nouvelles_donnees) {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    const index = users.findIndex(user => user.email === email);
    if (index === -1) return;

    // fusion des anciennes et nouvelles données
    users[index] = { ...users[index], ...nouvelles_donnees };
    localStorage.setItem("users", JSON.stringify(users));
}

/* deconnexion : efface la session et redirige vers l'accueil */
function deconnexion() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user_connecte");
    showModal({
        type: "cyan",
        message: "Tu as été <strong>déconnecté</strong> avec succès !",
        btnLabel: "Au revoir !",
        onClose: () => window.location.href = "/index.html"
    });
}