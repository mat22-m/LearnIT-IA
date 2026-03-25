// ===================================================== DONNÉES DES COURS HTML / CSS =====================================================
// Même structure que cours_data.js pour Python
// La validation se fait via check_syntax() : on vérifie que le code contient les bonnes balises
// La "solution" est une chaîne vide "" car on ne compare pas une sortie console mais un rendu visuel

const cours_data = {

    // ============================================================ CHAPITRE 1 ============================================================
    "chapitre_1": {
        "titre": "01. Les bases du HTML",
        "exercices": [
            {
                "id": 1,
                "sous_titre": "# HTML",
                "titre_exo": "01. Ta première page",
                "contenu": `
                    <p class="texte">
                        Le <strong>HTML</strong> (HyperText Markup Language) est le langage qui structure toutes les pages web.
                        Sans HTML, un navigateur ne sait pas quoi afficher.
                    </p>
                    <h2 class="sous_titre"># Comprendre les balises</h2>
                    <p class="texte">
                        Le HTML fonctionne avec des <strong>balises</strong>. Une balise s'ouvre et se ferme :
                    </p>
                    <pre><code>&lt;h1&gt;Mon titre&lt;/h1&gt;</code></pre>
                    <p class="texte">
                        La balise <strong>&lt;h1&gt;</strong> est la plus importante : c'est le titre principal de la page.
                        Il existe <strong>&lt;h1&gt;</strong> jusqu'à <strong>&lt;h6&gt;</strong>, du plus grand au plus petit.
                    </p>
                    <pre><code>&lt;h1&gt;Titre principal&lt;/h1&gt;
&lt;h2&gt;Sous-titre&lt;/h2&gt;
&lt;h3&gt;Encore plus petit&lt;/h3&gt;</code></pre>
                    <hr>
                    <h2 class="sous_titre"># Ta mission</h2>
                    <p class="texte">Écris un titre <strong>h1</strong> qui affiche : <strong>Bonjour le monde</strong></p>
                `,
                "code_depart": "<!-- Écris ton code ici -->\n",
                "solution": "",
                "check_syntax": (code) => {
                    // vérifie que le code contient bien une balise h1 avec le bon texte
                    const norm = code.toLowerCase().replace(/\s+/g, " ");
                    return norm.includes("<h1>") && norm.includes("bonjour le monde") && norm.includes("</h1>");
                },
                "reussi": false
            },
            {
                "id": 2,
                "sous_titre": "# Les paragraphes",
                "titre_exo": "01. Les bases du HTML",
                "contenu": `
                    <h2 class="sous_titre"># La balise &lt;p&gt;</h2>
                    <p class="texte">
                        Pour écrire du texte normal sur une page, on utilise la balise <strong>&lt;p&gt;</strong> (paragraph).
                        Chaque balise <strong>&lt;p&gt;</strong> crée un nouveau bloc de texte séparé.
                    </p>
                    <pre><code>&lt;p&gt;Voici mon premier paragraphe.&lt;/p&gt;
&lt;p&gt;Et voici le second.&lt;/p&gt;</code></pre>
                    <p class="texte">
                        La différence avec <strong>&lt;h1&gt;</strong> : <code>&lt;p&gt;</code> est du texte normal, pas un titre.
                        Le navigateur ne le met pas en gras automatiquement.
                    </p>
                    <hr>
                    <h2 class="sous_titre"># Ta mission</h2>
                    <p class="texte">Écris <strong>deux paragraphes</strong> &lt;p&gt; avec le texte de ton choix.</p>
                `,
                "code_depart": "<!-- Écris tes paragraphes ici -->\n",
                "solution": "",
                "check_syntax": (code) => {
                    // compte le nombre de balises <p> ouvrantes et fermantes
                    const ouvrantes = (code.match(/<p>/gi) || []).length;
                    const fermantes = (code.match(/<\/p>/gi) || []).length;
                    return ouvrantes >= 2 && fermantes >= 2;
                },
                "reussi": false
            },
            {
                "id": 3,
                "sous_titre": "# Structure complète",
                "titre_exo": "01. Les bases du HTML",
                "contenu": `
                    <h2 class="sous_titre"># La structure d'une vraie page</h2>
                    <p class="texte">
                        Une vraie page HTML a toujours la même structure de base.
                        Elle commence par une déclaration <strong>&lt;!DOCTYPE html&gt;</strong> qui dit au navigateur : "ce fichier est du HTML5".
                    </p>
                    <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="fr"&gt;
  &lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;title&gt;Ma page&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;h1&gt;Contenu visible&lt;/h1&gt;
  &lt;/body&gt;
&lt;/html&gt;</code></pre>
                    <p class="texte">
                        <strong>&lt;head&gt;</strong> contient les informations invisibles (titre de l'onglet, encodage...).
                        <strong>&lt;body&gt;</strong> contient tout ce que l'utilisateur voit.
                    </p>
                    <hr>
                    <h2 class="sous_titre"># Ta mission</h2>
                    <p class="texte">
                        Écris une page HTML complète avec <strong>&lt;!DOCTYPE html&gt;</strong>, <strong>&lt;html&gt;</strong>,
                        <strong>&lt;head&gt;</strong> avec un <strong>&lt;title&gt;</strong>, et <strong>&lt;body&gt;</strong>
                        avec un <strong>&lt;h1&gt;</strong>.
                    </p>
                `,
                "code_depart": "<!-- Écris la structure complète ici -->\n",
                "solution": "",
                "check_syntax": (code) => {
                    const norm = code.toLowerCase();
                    return norm.includes("<!doctype html>") &&
                           norm.includes("<html") &&
                           norm.includes("<head>") &&
                           norm.includes("<title>") &&
                           norm.includes("<body>") &&
                           norm.includes("<h1>") &&
                           norm.includes("</html>");
                },
                "reussi": false
            }
        ]
    },

    // ============================================================ CHAPITRE 2 ============================================================
    "chapitre_2": {
        "titre": "02. Liens et images",
        "exercices": [
            {
                "id": 1,
                "sous_titre": "# Les liens",
                "titre_exo": "02. Liens et images",
                "contenu": `
                    <h2 class="sous_titre"># La balise &lt;a&gt;</h2>
                    <p class="texte">
                        Les liens sont la base du web. La balise <strong>&lt;a&gt;</strong> (anchor = ancre) crée un lien cliquable.
                        L'attribut <strong>href</strong> définit la destination.
                    </p>
                    <pre><code>&lt;a href="https://www.google.com"&gt;Aller sur Google&lt;/a&gt;</code></pre>
                    <p class="texte">
                        Pour ouvrir le lien dans un <strong>nouvel onglet</strong>, on ajoute <code>target="_blank"</code> :
                    </p>
                    <pre><code>&lt;a href="https://learnit.fr" target="_blank"&gt;LearnIT&lt;/a&gt;</code></pre>
                    <hr>
                    <h2 class="sous_titre"># Ta mission</h2>
                    <p class="texte">Crée un lien vers <strong>https://www.google.com</strong> qui s'ouvre dans un nouvel onglet.</p>
                `,
                "code_depart": "<!-- Crée ton lien ici -->\n",
                "solution": "",
                "check_syntax": (code) => {
                    const norm = code.toLowerCase();
                    return norm.includes("<a") &&
                           norm.includes("href") &&
                           norm.includes("google.com") &&
                           norm.includes('target="_blank"') &&
                           norm.includes("</a>");
                },
                "reussi": false
            },
            {
                "id": 2,
                "sous_titre": "# Les images",
                "titre_exo": "02. Liens et images",
                "contenu": `
                    <h2 class="sous_titre"># La balise &lt;img&gt;</h2>
                    <p class="texte">
                        La balise <strong>&lt;img&gt;</strong> affiche une image. Elle est <strong>auto-fermante</strong> : pas besoin de &lt;/img&gt;.
                        Elle a deux attributs essentiels :
                    </p>
                    <ul>
                        <li><strong>src</strong> : l'adresse de l'image (URL ou chemin local)</li>
                        <li><strong>alt</strong> : une description texte si l'image ne charge pas</li>
                    </ul>
                    <pre><code>&lt;img src="https://picsum.photos/200" alt="Une photo aléatoire" /&gt;</code></pre>
                    <p class="texte">
                        L'attribut <strong>alt</strong> est important pour l'accessibilité et le référencement.
                        Ne jamais le laisser vide.
                    </p>
                    <hr>
                    <h2 class="sous_titre"># Ta mission</h2>
                    <p class="texte">
                        Affiche l'image située à <strong>https://picsum.photos/300/200</strong>
                        avec un attribut <strong>alt</strong> de ton choix.
                    </p>
                `,
                "code_depart": "<!-- Affiche ton image ici -->\n",
                "solution": "",
                "check_syntax": (code) => {
                    const norm = code.toLowerCase();
                    return norm.includes("<img") &&
                           norm.includes("src") &&
                           norm.includes("picsum.photos") &&
                           norm.includes("alt");
                },
                "reussi": false
            },
            {
                "id": 3,
                "sous_titre": "# Image cliquable",
                "titre_exo": "02. Liens et images",
                "contenu": `
                    <h2 class="sous_titre"># Combiner &lt;a&gt; et &lt;img&gt;</h2>
                    <p class="texte">
                        On peut mettre une image <strong>à l'intérieur d'un lien</strong> pour la rendre cliquable.
                        Il suffit d'imbriquer la balise &lt;img&gt; dans la balise &lt;a&gt; :
                    </p>
                    <pre><code>&lt;a href="https://www.google.com" target="_blank"&gt;
  &lt;img src="https://picsum.photos/200" alt="Clique sur moi" /&gt;
&lt;/a&gt;</code></pre>
                    <p class="texte">
                        C'est le principe d'<strong>imbrication</strong> : une balise peut en contenir d'autres.
                        C'est fondamental en HTML.
                    </p>
                    <hr>
                    <h2 class="sous_titre"># Ta mission</h2>
                    <p class="texte">
                        Crée une image cliquable : une <strong>&lt;img&gt;</strong> à l'intérieur d'un <strong>&lt;a&gt;</strong>.
                    </p>
                `,
                "code_depart": "<!-- Crée ton image cliquable ici -->\n",
                "solution": "",
                "check_syntax": (code) => {
                    // vérifie que img est imbriquée dans a
                    const norm = code.toLowerCase().replace(/\s+/g, " ");
                    const idx_a = norm.indexOf("<a ");
                    const idx_img = norm.indexOf("<img");
                    const idx_close_a = norm.indexOf("</a>");
                    return idx_a !== -1 && idx_img !== -1 && idx_close_a !== -1 &&
                           idx_a < idx_img && idx_img < idx_close_a;
                },
                "reussi": false
            }
        ]
    },

    // ============================================================ CHAPITRE 3 ============================================================
    "chapitre_3": {
        "titre": "03. Listes et tableaux",
        "exercices": [
            {
                "id": 1,
                "sous_titre": "# Les listes",
                "titre_exo": "03. Listes et tableaux",
                "contenu": `
                    <h2 class="sous_titre"># Liste non ordonnée &lt;ul&gt;</h2>
                    <p class="texte">
                        Une liste <strong>non ordonnée</strong> affiche des puces (•).
                        On utilise <strong>&lt;ul&gt;</strong> (unordered list) et chaque élément est un <strong>&lt;li&gt;</strong> (list item).
                    </p>
                    <pre><code>&lt;ul&gt;
  &lt;li&gt;HTML&lt;/li&gt;
  &lt;li&gt;CSS&lt;/li&gt;
  &lt;li&gt;JavaScript&lt;/li&gt;
&lt;/ul&gt;</code></pre>
                    <h2 class="sous_titre"># Liste ordonnée &lt;ol&gt;</h2>
                    <p class="texte">
                        Une liste <strong>ordonnée</strong> numérote automatiquement les éléments.
                        On utilise <strong>&lt;ol&gt;</strong> (ordered list) :
                    </p>
                    <pre><code>&lt;ol&gt;
  &lt;li&gt;Premier&lt;/li&gt;
  &lt;li&gt;Deuxième&lt;/li&gt;
  &lt;li&gt;Troisième&lt;/li&gt;
&lt;/ol&gt;</code></pre>
                    <hr>
                    <h2 class="sous_titre"># Ta mission</h2>
                    <p class="texte">
                        Crée une liste <strong>non ordonnée</strong> avec <strong>au moins 3 éléments</strong> &lt;li&gt;.
                    </p>
                `,
                "code_depart": "<!-- Crée ta liste ici -->\n",
                "solution": "",
                "check_syntax": (code) => {
                    const norm = code.toLowerCase();
                    const li_count = (norm.match(/<li>/g) || []).length;
                    return norm.includes("<ul>") && norm.includes("</ul>") && li_count >= 3;
                },
                "reussi": false
            },
            {
                "id": 2,
                "sous_titre": "# Les tableaux",
                "titre_exo": "03. Listes et tableaux",
                "contenu": `
                    <h2 class="sous_titre"># Structure d'un tableau</h2>
                    <p class="texte">Un tableau HTML se construit avec 3 balises principales :</p>
                    <ul>
                        <li><strong>&lt;table&gt;</strong> : le conteneur du tableau</li>
                        <li><strong>&lt;tr&gt;</strong> : une ligne (table row)</li>
                        <li><strong>&lt;td&gt;</strong> : une cellule (table data)</li>
                        <li><strong>&lt;th&gt;</strong> : une cellule d'en-tête (table header) — met le texte en gras</li>
                    </ul>
                    <pre><code>&lt;table&gt;
  &lt;tr&gt;
    &lt;th&gt;Prénom&lt;/th&gt;
    &lt;th&gt;Âge&lt;/th&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Alice&lt;/td&gt;
    &lt;td&gt;25&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</code></pre>
                    <hr>
                    <h2 class="sous_titre"># Ta mission</h2>
                    <p class="texte">
                        Crée un tableau avec <strong>une ligne d'en-tête</strong> (&lt;th&gt;) et <strong>au moins une ligne de données</strong> (&lt;td&gt;).
                    </p>
                `,
                "code_depart": "<!-- Crée ton tableau ici -->\n",
                "solution": "",
                "check_syntax": (code) => {
                    const norm = code.toLowerCase();
                    return norm.includes("<table>") &&
                           norm.includes("<tr>") &&
                           norm.includes("<th>") &&
                           norm.includes("<td>") &&
                           norm.includes("</table>");
                },
                "reussi": false
            }
        ]
    },

    // ============================================================ CHAPITRE 4 ============================================================
    "chapitre_4": {
        "titre": "04. Introduction au CSS",
        "exercices": [
            {
                "id": 1,
                "sous_titre": "# CSS",
                "titre_exo": "04. Introduction au CSS",
                "contenu": `
                    <p class="texte">
                        Le <strong>CSS</strong> (Cascading Style Sheets) s'occupe du style visuel :
                        couleurs, tailles, marges, polices...
                        Sans CSS, une page HTML ressemble à du texte brut.
                    </p>
                    <h2 class="sous_titre"># Écrire du CSS dans le HTML</h2>
                    <p class="texte">
                        Le plus simple est d'écrire le CSS dans une balise <strong>&lt;style&gt;</strong> dans le &lt;head&gt;.
                        La syntaxe : <code>sélecteur { propriété: valeur; }</code>
                    </p>
                    <pre><code>&lt;style&gt;
  h1 {
    color: red;
    font-size: 40px;
  }
&lt;/style&gt;

&lt;h1&gt;Je suis rouge !&lt;/h1&gt;</code></pre>
                    <hr>
                    <h2 class="sous_titre"># Ta mission</h2>
                    <p class="texte">
                        Écris une balise <strong>&lt;style&gt;</strong> qui change la <strong>couleur</strong> d'un &lt;h1&gt;,
                        et affiche ce &lt;h1&gt; dans le body.
                    </p>
                `,
                "code_depart": "<!-- Écris ton CSS et ton HTML ici -->\n",
                "solution": "",
                "check_syntax": (code) => {
                    const norm = code.toLowerCase();
                    return norm.includes("<style>") &&
                           norm.includes("color") &&
                           norm.includes("<h1>") &&
                           norm.includes("</style>");
                },
                "reussi": false
            },
            {
                "id": 2,
                "sous_titre": "# Classes et IDs",
                "titre_exo": "04. Introduction au CSS",
                "contenu": `
                    <h2 class="sous_titre"># Cibler avec des classes</h2>
                    <p class="texte">
                        Au lieu de cibler toutes les balises d'un type, on peut cibler une <strong>classe</strong> spécifique.
                        On ajoute <code>class="nom"</code> sur la balise HTML, et en CSS on utilise <strong>.nom</strong> :
                    </p>
                    <pre><code>&lt;style&gt;
  .titre_rouge {
    color: red;
  }
  .titre_bleu {
    color: blue;
  }
&lt;/style&gt;

&lt;h1 class="titre_rouge"&gt;Je suis rouge&lt;/h1&gt;
&lt;h1 class="titre_bleu"&gt;Je suis bleu&lt;/h1&gt;</code></pre>
                    <h2 class="sous_titre"># Cibler avec un ID</h2>
                    <p class="texte">
                        Un <strong>ID</strong> est unique sur la page. On l'ajoute avec <code>id="nom"</code>
                        et en CSS on utilise <strong>#nom</strong> :
                    </p>
                    <pre><code>&lt;style&gt;
  #mon_titre { color: green; }
&lt;/style&gt;
&lt;h1 id="mon_titre"&gt;Titre unique&lt;/h1&gt;</code></pre>
                    <hr>
                    <h2 class="sous_titre"># Ta mission</h2>
                    <p class="texte">
                        Crée <strong>deux paragraphes</strong> avec des classes différentes, et stylise chaque classe
                        avec une couleur différente dans une balise &lt;style&gt;.
                    </p>
                `,
                "code_depart": "<!-- Crée tes classes CSS ici -->\n",
                "solution": "",
                "check_syntax": (code) => {
                    const norm = code.toLowerCase();
                    // vérifie qu'il y a un style, au moins 2 classes et 2 paragraphes
                    const classes_html = (norm.match(/class="/g) || []).length;
                    const classes_css = (norm.match(/\./g) || []).length;
                    return norm.includes("<style>") &&
                           norm.includes("color") &&
                           classes_html >= 2 &&
                           classes_css >= 2;
                },
                "reussi": false
            },
            {
                "id": 3,
                "sous_titre": "# Box model",
                "titre_exo": "04. Introduction au CSS",
                "contenu": `
                    <h2 class="sous_titre"># Le modèle de boîte</h2>
                    <p class="texte">
                        Chaque élément HTML est une <strong>boîte rectangulaire</strong>.
                        Le <strong>box model</strong> CSS définit les espaces autour du contenu :
                    </p>
                    <ul>
                        <li><strong>padding</strong> : espace à l'intérieur de la bordure (entre le contenu et la bordure)</li>
                        <li><strong>border</strong> : la bordure elle-même</li>
                        <li><strong>margin</strong> : espace à l'extérieur (entre la boîte et les autres éléments)</li>
                    </ul>
                    <pre><code>&lt;style&gt;
  .boite {
    background-color: #3776AB;
    color: white;
    padding: 20px;
    margin: 10px;
    border: 3px solid #FFD43B;
  }
&lt;/style&gt;

&lt;div class="boite"&gt;Je suis une boîte !&lt;/div&gt;</code></pre>
                    <hr>
                    <h2 class="sous_titre"># Ta mission</h2>
                    <p class="texte">
                        Crée un <strong>&lt;div&gt;</strong> avec une classe, et donne-lui :
                        une <strong>couleur de fond</strong>, un <strong>padding</strong>, et une <strong>border</strong>.
                    </p>
                `,
                "code_depart": "<!-- Crée ta boîte ici -->\n",
                "solution": "",
                "check_syntax": (code) => {
                    const norm = code.toLowerCase();
                    return norm.includes("<div") &&
                           norm.includes("background") &&
                           norm.includes("padding") &&
                           norm.includes("border");
                },
                "reussi": false
            }
        ]
    },

    // ============================================================ CHAPITRE 5 ============================================================
    "chapitre_5": {
        "titre": "05. Mise en page Flexbox",
        "exercices": [
            {
                "id": 1,
                "sous_titre": "# Flexbox",
                "titre_exo": "05. Mise en page Flexbox",
                "contenu": `
                    <p class="texte">
                        <strong>Flexbox</strong> est le système CSS le plus utilisé pour créer des mises en page modernes.
                        Il permet d'aligner des éléments horizontalement ou verticalement très facilement.
                    </p>
                    <h2 class="sous_titre"># Activer Flexbox</h2>
                    <p class="texte">
                        On active Flexbox sur le <strong>conteneur parent</strong> avec <code>display: flex</code>.
                        Les enfants directs deviennent automatiquement des <strong>flex items</strong>.
                    </p>
                    <pre><code>&lt;style&gt;
  .conteneur {
    display: flex;
    gap: 20px; /* espace entre les enfants */
  }
  .item {
    background: #3776AB;
    padding: 20px;
    color: white;
  }
&lt;/style&gt;

&lt;div class="conteneur"&gt;
  &lt;div class="item"&gt;Un&lt;/div&gt;
  &lt;div class="item"&gt;Deux&lt;/div&gt;
  &lt;div class="item"&gt;Trois&lt;/div&gt;
&lt;/div&gt;</code></pre>
                    <hr>
                    <h2 class="sous_titre"># Ta mission</h2>
                    <p class="texte">
                        Crée un conteneur avec <strong>display: flex</strong> contenant
                        <strong>3 éléments</strong> colorés côte à côte.
                    </p>
                `,
                "code_depart": "<!-- Crée ton layout flexbox ici -->\n",
                "solution": "",
                "check_syntax": (code) => {
                    const norm = code.toLowerCase().replace(/\s+/g, " ");
                    const div_count = (norm.match(/<div/g) || []).length;
                    return norm.includes("display: flex") &&
                           div_count >= 4; // 1 parent + 3 enfants
                },
                "reussi": false
            },
            {
                "id": 2,
                "sous_titre": "# Centrer avec Flexbox",
                "titre_exo": "05. Mise en page Flexbox",
                "contenu": `
                    <h2 class="sous_titre"># Centrage parfait</h2>
                    <p class="texte">
                        La question la plus classique en CSS : <strong>centrer un élément</strong>.
                        Avec Flexbox c'est simple : deux propriétés sur le conteneur.
                    </p>
                    <pre><code>&lt;style&gt;
  .centrage {
    display: flex;
    justify-content: center; /* centre horizontalement */
    align-items: center;     /* centre verticalement */
    height: 200px;
    background: #010b17;
  }
  .boite {
    background: #00d4ff;
    padding: 20px;
    color: #010b17;
    font-weight: bold;
  }
&lt;/style&gt;

&lt;div class="centrage"&gt;
  &lt;div class="boite"&gt;Je suis centré !&lt;/div&gt;
&lt;/div&gt;</code></pre>
                    <p class="texte">
                        <strong>justify-content</strong> gère l'axe horizontal.
                        <strong>align-items</strong> gère l'axe vertical.
                    </p>
                    <hr>
                    <h2 class="sous_titre"># Ta mission</h2>
                    <p class="texte">
                        Crée un conteneur avec <strong>justify-content: center</strong> et
                        <strong>align-items: center</strong> contenant un élément centré.
                    </p>
                `,
                "code_depart": "<!-- Centre ton élément ici -->\n",
                "solution": "",
                "check_syntax": (code) => {
                    const norm = code.toLowerCase().replace(/\s+/g, " ");
                    return norm.includes("display: flex") &&
                           norm.includes("justify-content: center") &&
                           norm.includes("align-items: center");
                },
                "reussi": false
            },
            {
                "id": 3,
                "sous_titre": "# Mini page complète",
                "titre_exo": "05. Mise en page Flexbox",
                "contenu": `
                    <h2 class="sous_titre"># Crée une mini page</h2>
                    <p class="texte">
                        Maintenant que tu connais HTML et CSS, tu peux créer une vraie petite page.
                        Voici les éléments classiques d'une page :
                    </p>
                    <ul>
                        <li><strong>header</strong> : en-tête de la page (logo, nav)</li>
                        <li><strong>main</strong> : contenu principal</li>
                        <li><strong>footer</strong> : pied de page</li>
                    </ul>
                    <pre><code>&lt;style&gt;
  header {
    background: #010b17;
    color: #00d4ff;
    padding: 20px;
    text-align: center;
  }
  main {
    padding: 30px;
  }
  footer {
    background: #010b17;
    color: #aaa;
    padding: 15px;
    text-align: center;
  }
&lt;/style&gt;

&lt;header&gt;&lt;h1&gt;Mon Site&lt;/h1&gt;&lt;/header&gt;
&lt;main&gt;&lt;p&gt;Contenu principal&lt;/p&gt;&lt;/main&gt;
&lt;footer&gt;&lt;p&gt;© 2026&lt;/p&gt;&lt;/footer&gt;</code></pre>
                    <hr>
                    <h2 class="sous_titre"># Ta mission</h2>
                    <p class="texte">
                        Crée une mini page avec un <strong>&lt;header&gt;</strong> stylisé,
                        un <strong>&lt;main&gt;</strong> avec du contenu,
                        et un <strong>&lt;footer&gt;</strong>.
                    </p>
                `,
                "code_depart": "<!-- Crée ta mini page ici -->\n",
                "solution": "",
                "check_syntax": (code) => {
                    const norm = code.toLowerCase();
                    return norm.includes("<header") &&
                           norm.includes("<main") &&
                           norm.includes("<footer") &&
                           norm.includes("<style>") &&
                           norm.includes("</header>") &&
                           norm.includes("</main>") &&
                           norm.includes("</footer>");
                },
                "reussi": false
            }
        ]
    }
};