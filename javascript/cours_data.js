const cours_data = {
    "chapitre_1": {
        "titre": "01. Afficher du texte",
        "exercices": [
            {
                "id": 1,
                "sous_titre": "# Python",
                "titre_exo": "01. Afficher du texte",
                "contenu": 
                `
                    <p class="texte">
                        Dans ce premier exercice, tu vas découvrir comment Python communique avec le terminal.
                        Un programme ne fait rien s'il ne produit aucun résultat visible.
                        C'est ici qu'intervient la fonction <strong>print()</strong>.
                    </p>
                    <h2 class="sous_titre"># Comprendre print()</h2>
                    <p class="texte">
                        La fonction <strong>print()</strong> permet d'envoyer un message vers le terminal.
                        C'est une instruction qui dit à l'ordinateur : <em>"Affiche ceci à l'écran."</em>
                    </p>
                    <p class="texte">
                        Tout ce que tu veux afficher doit être placé entre parenthèses.
                        Si tu veux afficher du texte, celui-ci doit être placé entre guillemets.
                    </p>
                    <pre><code>print("Bonjour")</code></pre>
                    <p class="texte">Quand ce code s'exécute, Python affiche : <code>Bonjour</code></p>
                    <hr>
                    <h2 class="sous_titre"># Pourquoi les guillemets sont importants ?</h2>
                    <p class="texte">
                        Les guillemets indiquent à Python qu'il s'agit de texte.
                        Sans guillemets, Python cherchera une variable.
                    </p>
                    <p class="texte"><strong>Correct :</strong> <code>print("Python est puissant")</code></p>
                    <p class="texte"><strong>Incorrect :</strong> <code>print(Python est puissant)</code> (Ceci provoquera une erreur)</p>
                    <hr>
                    <h2 class="sous_titre"># Plusieurs affichages</h2>
                    <p class="texte">Chaque appel à <strong>print()</strong> affiche sur une nouvelle ligne.</p>
                    <pre><code>print("Ligne 1")\nprint("Ligne 2")\nprint("Ligne 3")</code></pre>
                    <h2 class="sous_titre"># Ta Mission</h2>
                    <p class="texte">Tu dois écrire un programme qui affiche exactement le message suivant :</p>
                    <pre><code>Bienvenue sur LearnIT\nJe commence Python\nObjectif : devenir fort</code></pre>
                    <p class="texte">
                        <strong>Contraintes :</strong> Chaque phrase doit avoir son propre
                        <code>print()</code> et tu ne dois rien ajouter d'autre.
                    </p>
                `,
                "code_depart": "# Écris ton code ici\n",
                "solution": "Bienvenue sur LearnIT\nJe commence Python\nObjectif : devenir fort",
                "progression": 20,
                "reussi": false
            },
            {
                "id": 2,
                "sous_titre": "# Nombres et Virgules",
                "titre_exo": "01. Afficher du texte",
                "contenu": `
                    <h2 class="sous_titre"># Afficher du texte ET des nombres</h2>
                    <p class="texte">
                        Python peut afficher du texte, mais aussi des nombres.
                        Contrairement au texte, les nombres ne nécessitent pas de guillemets.
                    </p>
                    <p class="texte">Exemple :</p>
                    <pre><code>print(25)\nprint(3.14)</code></pre>
                    <p class="texte">
                        Si tu mets des guillemets autour d'un nombre, il sera considéré comme du texte : <code>print("25")</code>.
                        Visuellement le résultat est similaire, mais pour Python ce n'est pas la même chose.
                    </p>
                    <hr>
                    <h2 class="sous_titre"># Afficher plusieurs éléments</h2>
                    <p class="texte">
                        Tu peux afficher plusieurs éléments dans un seul print en les séparant par une virgule.
                    </p>
                    <pre><code>print("Age :", 15)</code></pre>
                    <p class="texte">Résultat : <code>Age : 15</code></p>
                    <hr>
                    <h2 class="sous_titre"># Ta mission</h2>
                    <p class="texte">Crée un programme qui affiche :</p>
                    <pre><code>Nom : Alex\nAge : 16\nTaille : 1.75</code></pre>
                    <p class="texte">
                    <strong>Contraintes :</strong> Tu dois utiliser au moins un <code>print</code> avec plusieurs éléments séparés par une virgule et les nombres ne doivent pas être entre guillemets.
                    </p>
                `,
                "code_depart": "# Utilise des virgules pour séparer texte et nombres\n",
                "solution": "Nom : Alex\nAge : 16\nTaille : 1.75",
                "progression": 40,
                "reussi": false,
                "check_syntax": (code) => {
                    const hasComma = code.includes(",");
                    const hasQuotesOnNumbers = /"16"|'16'|"1.75"|'1.75'/.test(code);
                    return hasComma && !hasQuotesOnNumbers;
                }
            },
            {
                "id": 3,
                "sous_titre": "# Symboles et formatage",
                "titre_exo": "01. Afficher du texte",
                "contenu": `
                    <h2 class="sous_titre"># Afficher des symboles</h2>
                    <p class="texte">
                        Python peut afficher absolument n'importe quel texte : des mots,
                        des symboles, des flèches ou même des emojis.
                    </p>

                    <pre><code>print(">>> Lancement du programme...")\nprint("✓ Terminé")</code></pre>

                    <p class="texte">
                        Les symboles sont simplement considérés comme du texte.
                        Il suffit donc de les placer entre guillemets.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Bien respecter le texte</h2>
                    <p class="texte">
                        En programmation, parfois le texte doit être reproduit
                        <strong>exactement</strong>.
                    </p>

                    <p class="texte">
                        Cela signifie :
                    </p>

                    <ul class="texte">
                        <li>Respecter les majuscules</li>
                        <li>Respecter les espaces</li>
                        <li>Respecter les symboles</li>
                    </ul>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Écris un programme qui affiche exactement :
                    </p>

                    <pre><code>>>> Initialisation...\nConnexion établie\n✓ Système prêt</code></pre>

                    <p class="texte">
                        <strong>Contraintes :</strong>
                        Utilise exactement <code>3 print()</code>.
                    </p>
                `,
                "code_depart": "# Affiche les 3 lignes demandées\n",
                "solution": ">>> Initialisation...\nConnexion établie\n✓ Système prêt",
                "progression": 60,
                "reussi": false
            },
            {
                "id": 4,
                "sous_titre": "# Messages structurés",
                "titre_exo": "01. Afficher du texte",
                "contenu": `
                    <h2 class="sous_titre"># Construire un affichage clair</h2>

                    <p class="texte">
                        Les développeurs utilisent souvent plusieurs lignes pour rendre
                        les informations plus lisibles dans un terminal.
                    </p>

                    <pre><code>print("=== MENU ===")\nprint("1 - Jouer")\nprint("2 - Réglages")\nprint("3 - Quitter")</code></pre>

                    <p class="texte">
                        Cette technique est très utilisée dans les programmes en ligne
                        de commande.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Importance de la lisibilité</h2>

                    <p class="texte">
                        Un bon programme doit être facile à lire pour l'utilisateur.
                        Pour cela on peut :
                    </p>

                    <ul class="texte">
                        <li>séparer les informations</li>
                        <li>utiliser des symboles</li>
                        <li>organiser le texte</li>
                    </ul>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Reproduis exactement cet affichage :
                    </p>

                    <pre><code>=== MENU ===\n1 - Start\n2 - Options\n3 - Quitter</code></pre>

                    <p class="texte">
                        <strong>Contraintes :</strong>
                        Chaque ligne doit être affichée avec un <code>print()</code>.
                    </p>
                `,
                "code_depart": "# Affiche le menu\n",
                "solution": "=== MENU ===\n1 - Start\n2 - Options\n3 - Quitter",
                "progression": 80,
                "reussi": false
            },
            {
                "id": 5,
                "sous_titre": "# Défi final",
                "titre_exo": "01. Afficher du texte",
                "contenu": `
                    <h2 class="sous_titre"># Combiner tout ce que tu as appris</h2>

                    <p class="texte">
                        Dans cet exercice, tu vas utiliser tout ce que tu as vu
                        dans ce chapitre :
                    </p>

                    <ul class="texte">
                        <li>la fonction <code>print()</code></li>
                        <li>le texte entre guillemets</li>
                        <li>plusieurs lignes</li>
                        <li>les symboles</li>
                    </ul>

                    <hr>

                    <h2 class="sous_titre"># Exemple</h2>

                    <pre><code>print("=== PROGRAMME ===")\nprint("Chargement...")\nprint("✓ OK")</code></pre>

                    <hr>

                    <h2 class="sous_titre"># Défi</h2>

                    <p class="texte">
                        Affiche exactement ce message :
                    </p>

                    <pre><code>=== LearnIT ===\nPython en cours de démarrage...\nChargement des modules\n✓ Prêt à apprendre</code></pre>

                    <p class="texte">
                        <strong>Contraintes :</strong>
                    </p>

                    <ul class="texte">
                        <li>Utilise exactement 4 <code>print()</code></li>
                        <li>Respecte parfaitement les symboles</li>
                        <li>Aucun espace supplémentaire</li>
                    </ul>
                `,
                "code_depart": "# Défi final du chapitre\n",
                "solution": "=== LearnIT ===\nPython en cours de démarrage...\nChargement des modules\n✓ Prêt à apprendre",
                "progression": 100,
                "reussi": false
            }
        ]
    },
    "chapitre_2": {
        "titre": "02. Variables et données",
        "exercices": [
            {
                "id": 1,
                "sous_titre": "# Les variables",
                "titre_exo": "02. Créer une variable",
                "contenu":
                `
                    <p class="texte">
                        Jusqu'ici, tu as appris à afficher du texte avec <code>print()</code>.
                        Mais un vrai programme doit aussi pouvoir <strong>stocker des informations</strong>.
                    </p>

                    <p class="texte">
                        Pour cela, on utilise ce qu'on appelle une <strong>variable</strong>.
                        Une variable est comme une petite boîte dans laquelle on peut ranger une valeur.
                    </p>

                    <h2 class="sous_titre"># Créer une variable</h2>

                    <p class="texte">
                        En Python, créer une variable est très simple :
                    </p>

                    <pre><code>nom = "Alex"</code></pre>

                    <p class="texte">
                        Ici :
                    </p>

                    <ul class="texte">
                        <li><code>nom</code> est le nom de la variable</li>
                        <li><code>"Alex"</code> est la valeur stockée</li>
                    </ul>

                    <p class="texte">
                        On peut ensuite afficher cette variable :
                    </p>

                    <pre><code>nom = "Alex"\nprint(nom)</code></pre>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Crée une variable appelée <code>prenom</code> qui contient ton prénom,
                        puis affiche cette variable avec <code>print()</code>.
                    </p>

                    <p class="texte">
                        <strong>Contraintes :</strong>
                    </p>

                    <ul class="texte">
                        <li>Tu dois créer une variable</li>
                        <li>Tu dois afficher cette variable</li>
                    </ul>
                `,
                "code_depart": "# crée une variable prenom puis affiche-la\n",
                "solution": "",
                "check_syntax": (code) => {
                    const has_variable = /prenom\s*=/.test(code);
                    const has_print = /print\s*\(/.test(code);
                    return has_variable && has_print;
                },
                "progression": 20,
                "reussi": false
            },
            {
                "id": 2,
                "sous_titre": "# Variables et texte",
                "titre_exo": "02. Afficher texte + variable",
                "contenu":
                `
                    <h2 class="sous_titre"># Combiner texte et variable</h2>

                    <p class="texte">
                        Une variable devient vraiment utile lorsqu'on l'utilise dans un affichage.
                    </p>

                    <pre><code>prenom = "Emma"\nprint("Bonjour", prenom)</code></pre>

                    <p class="texte">
                        Python affiche alors le texte suivi de la variable.
                    </p>

                    <pre><code>Bonjour Emma</code></pre>

                    <hr>

                    <h2 class="sous_titre"># Utiliser plusieurs variables</h2>

                    <p class="texte">
                        On peut créer plusieurs variables :
                    </p>

                    <pre><code>nom = "Lucas"\nage = 16</code></pre>

                    <p class="texte">
                        Et les afficher dans un même <code>print()</code>.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Crée deux variables :
                    </p>

                    <ul class="texte">
                        <li><code>nom</code></li>
                        <li><code>age</code></li>
                    </ul>

                    <p class="texte">
                        Puis affiche exactement :
                    </p>

                    <pre><code>Nom : Alex\nAge : 16</code></pre>

                    <p class="texte">
                        <strong>Contraintes :</strong>
                    </p>

                    <ul class="texte">
                        <li>Tu dois utiliser les variables dans le print</li>
                        <li>Les nombres ne doivent pas être entre guillemets</li>
                    </ul>
                `,
                "code_depart": "# crée les variables nom et age\n",
                "solution": "",
                "check_syntax": (code) => {
                    const has_nom = /nom\s*=/.test(code);
                    const has_age = /age\s*=/.test(code);
                    const has_print = /print\s*\(/.test(code);
                    const has_quotes_on_age = /"16"|'16'/.test(code);
                    return has_nom && has_age && has_print && !has_quotes_on_age;
                },
                "progression": 40,
                "reussi": false
            },
            {
                "id": 3,
                "sous_titre": "# Calculs",
                "titre_exo": "02. Calcul avec variables",
                "contenu":
                `
                    <h2 class="sous_titre"># Les variables peuvent contenir des nombres</h2>

                    <p class="texte">
                        Les variables ne servent pas uniquement à stocker du texte.
                        Elles peuvent aussi stocker des nombres.
                    </p>

                    <pre><code>a = 10\nb = 5</code></pre>

                    <p class="texte">
                        Une fois stockés dans des variables, les nombres peuvent être utilisés
                        pour faire des calculs.
                    </p>

                    <pre><code>resultat = a + b</code></pre>

                    <p class="texte">
                        Ici, Python additionne les deux variables.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Opérations possibles</h2>

                    <ul class="texte">
                        <li><code>+</code> addition</li>
                        <li><code>-</code> soustraction</li>
                        <li><code>*</code> multiplication</li>
                        <li><code>/</code> division</li>
                    </ul>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Crée deux variables :
                    </p>

                    <pre><code>nombre1\nnombre2</code></pre>

                    <p class="texte">
                        Puis affiche leur addition.
                    </p>

                    <p class="texte">
                        Le programme doit afficher :
                    </p>

                    <pre><code>Résultat : 15</code></pre>
                `,
                "code_depart": "# crée deux nombres et affiche leur somme\n",
                "solution": "Résultat : 15",
                "progression": 60,
                "reussi": false
            },
            {
                "id": 4,
                "sous_titre": "# Interaction utilisateur",
                "titre_exo": "02. input()",
                "contenu":
                `
                    <h2 class="sous_titre"># Demander une information</h2>

                    <p class="texte">
                        Un programme peut aussi poser des questions à l'utilisateur.
                    </p>

                    <p class="texte">
                        Pour cela, Python utilise la fonction <code>input()</code>.
                    </p>

                    <pre><code>nom = input("Quel est ton nom ?")</code></pre>

                    <p class="texte">
                        La réponse de l'utilisateur est alors stockée dans une variable.
                    </p>

                    <pre><code>print("Bonjour", nom)</code></pre>

                    <hr>

                    <h2 class="sous_titre"># Attention</h2>

                    <p class="texte">
                        La fonction <code>input()</code> renvoie toujours du texte.
                    </p>

                    <p class="texte">
                        Même si l'utilisateur tape un nombre.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Demande à l'utilisateur :
                    </p>

                    <ul class="texte">
                        <li>son prénom</li>
                    </ul>

                    <p class="texte">
                        Puis affiche :
                    </p>

                    <pre><code>Bonjour Alex</code></pre>
                `,
                "code_depart": "# demande le prenom avec input\n",
                "solution": "",
                "check_syntax": (code) => {
                    const has_input = /input\s*\(/.test(code);
                    const has_print = /print\s*\(/.test(code);
                    const has_variable = /\w+\s*=\s*input/.test(code);
                    return has_input && has_print && has_variable;
                },
                "progression": 80,
                "reussi": false
            },
            {
                "id": 5,
                "sous_titre": "# Mission finale",
                "titre_exo": "02. Mini calculateur",
                "contenu": `
                    <h2 class="sous_titre"># Défi final</h2>
                    <p class="texte">Dans ce défi tu vas utiliser tout ce que tu as appris :</p>
                    <ul class="texte">
                        <li>les variables</li>
                        <li>les nombres</li>
                        <li>input()</li>
                        <li>les calculs</li>
                    </ul>
                    <hr>
                    <h2 class="sous_titre"># Objectif</h2>
                    <p class="texte">Crée un programme qui :</p>
                    <ul class="texte">
                        <li>demande un premier nombre</li>
                        <li>demande un deuxième nombre</li>
                        <li>affiche leur addition</li>
                    </ul>
                    <p class="texte">Exemple d'affichage :</p>
                    <pre><code>Résultat : 12</code></pre>
                    <p class="texte">
                        <strong>Attention :</strong>
                        les nombres entrés avec <code>input()</code> doivent être convertis
                        pour pouvoir faire un calcul.
                    </p>

                    <div class="indice_exo">
                        <div class="indice_header">
                            <span>BESOIN D'UN INDICE ? (SURVOLE-MOI)</span>
                        </div>
                        <div class="indice_conteneur">
                            <p>
                                Par défaut, <code>input()</code> reçoit du <strong>texte</strong>. 
                                On ne peut pas additionner du texte (ex: "10" + "5" donnerait "105").
                            </p>
                            <p>
                                La fonction <code>int()</code> transforme ce texte en <strong>vrai nombre entier</strong> pour permettre les calculs.
                            </p>
                            <hr style="border: 0.8px solid #3776AB; margin: 15px 0;">
                            <strong>Exemple :</strong><br>
                            <code>nombre = int(input("Entre un chiffre : "))</code>
                        </div>
                    </div>
                `,
                "code_depart": "# mini calculateur\n",
                "solution": "",
                "check_syntax": (code) => {
                    const has_input = (code.match(/input\s*\(/g) || []).length >= 2;
                    const has_int = /int\s*\(/.test(code);
                    const has_print = /print\s*\(/.test(code);
                    const has_addition = /\+/.test(code);
                    return has_input && has_int && has_print && has_addition;
                },
                "progression": 100,
                "reussi": false
            }
        ]
    },
    "chapitre_3": {
        "titre": "03. Les Conditions",
        "exercices": [
            {
                "id": 1,
                "sous_titre": "# Découvrir if",
                "titre_exo": "03. Les Conditions",
                "contenu":
                `
                    <p class="texte">
                        Dans un programme, il est souvent nécessaire de prendre des décisions.
                        Par exemple :
                    </p>

                    <ul class="texte">
                        <li>si un utilisateur a plus de 18 ans</li>
                        <li>si un mot de passe est correct</li>
                        <li>si un score dépasse une limite</li>
                    </ul>

                    <p class="texte">
                        Pour cela, Python utilise les <strong>conditions</strong>.
                    </p>

                    <h2 class="sous_titre"># La structure if</h2>

                    <pre><code>age = 20\nif age > 18:\n    print("Majeur")</code></pre>

                    <p class="texte">
                        Ici Python vérifie la condition :
                    </p>

                    <pre><code>age > 18</code></pre>

                    <p class="texte">
                        Si la condition est vraie, le code indenté s'exécute.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># L'indentation</h2>

                    <p class="texte">
                        En Python, l'indentation est obligatoire.
                        Le code à l'intérieur du <code>if</code> doit être décalé.
                    </p>

                    <pre><code>if condition:\n    instruction</code></pre>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Une variable <code>score</code> est donnée avec la valeur <code>15</code>.
                    </p>

                    <p class="texte">
                        Si le score est supérieur à <code>10</code>, affiche :
                    </p>

                    <pre><code>Score validé</code></pre>
                `,
                "code_depart": "score = 15\n\n# écris ta condition ici\n",
                "solution": "Score validé",
                "progression": 20,
                "reussi": false
            },
            {
                "id": 2,
                "sous_titre": "# if et comparaison",
                "titre_exo": "03. Les Conditions",
                "contenu": `
                    <h2 class="sous_titre"># Les opérateurs de comparaison</h2>

                    <p class="texte">
                        Les conditions utilisent des opérateurs pour comparer des valeurs.
                    </p>

                    <ul class="texte">
                        <li><code>></code> plus grand que</li>
                        <li><code><</code> plus petit que</li>
                        <li><code>==</code> égal à</li>
                        <li><code>!=</code> différent de</li>
                    </ul>

                    <hr>

                    <h2 class="sous_titre"># Exemple</h2>

                    <pre><code>temperature = 30\nif temperature > 25:\n    print("Il fait chaud")</code></pre>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Une variable <code>age</code> contient la valeur <code>16</code>.
                    </p>

                    <p class="texte">
                        Si l'âge est inférieur à <code>18</code>, affiche :
                    </p>

                    <pre><code>Mineur</code></pre>
                `,
                "code_depart": "age = 16\n\n# écris la condition\n",
                "solution": "Mineur",
                "progression": 40,
                "reussi": false
            },
            {
                "id": 3,
                "sous_titre": "# if else",
                "titre_exo": "03. Les Conditions",
                "contenu": `
                    <h2 class="sous_titre"># Le mot clé else</h2>

                    <p class="texte">
                        Parfois, on veut exécuter un code si la condition est vraie
                        et un autre si elle est fausse.
                    </p>

                    <p class="texte">
                        Pour cela on utilise <code>else</code>.
                    </p>

                    <pre><code>age = 20\nif age >= 18:\n    print("Majeur")\nelse:\n    print("Mineur")</code></pre>

                    <p class="texte">
                        Si la condition est fausse, Python exécute le bloc <code>else</code>.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Une variable <code>score</code> contient la valeur <code>8</code>.
                    </p>

                    <p class="texte">
                        Si le score est supérieur ou égal à 10 affiche :
                    </p>

                    <pre><code>Réussi</code></pre>

                    <p class="texte">
                        Sinon affiche :
                    </p>

                    <pre><code>Échec</code></pre>
                `,
                "code_depart": "score = 8\n\n# écris ta condition complète\n",
                "solution": "Échec",
                "progression": 60,
                "reussi": false
            },
            {
                "id": 4,
                "sous_titre": "# Conditions avec texte",
                "titre_exo": "03. Les Conditions",
                "contenu": `
                    <h2 class="sous_titre"># Comparer du texte</h2>

                    <p class="texte">
                        Les conditions peuvent aussi comparer des chaînes de caractères.
                    </p>

                    <pre><code>mot = "python"\nif mot == "python":\n    print("Langage reconnu")</code></pre>

                    <p class="texte">
                        Le symbole <code>==</code> permet de vérifier l'égalité.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Attention</h2>

                    <p class="texte">
                        <code>=</code> sert à créer une variable.
                    </p>

                    <p class="texte">
                        <code>==</code> sert à comparer.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Une variable <code>langage</code> contient :
                    </p>

                    <pre><code>"Python"</code></pre>

                    <p class="texte">
                        Si la variable est égale à <code>"Python"</code>, affiche :
                    </p>

                    <pre><code>Bon choix</code></pre>

                    <p class="texte">
                        Sinon affiche :
                    </p>

                    <pre><code>Autre langage</code></pre>
                `,
                "code_depart": 'langage = "Python"\n\n# écris la condition\n',
                "solution": "Bon choix",
                "progression": 80,
                "reussi": false
            },
            {
                "id": 5,
                "sous_titre": "# Défi logique",
                "titre_exo": "03. Les Conditions",
                "contenu": `
                    <h2 class="sous_titre"># Combiner variables et conditions</h2>

                    <p class="texte">
                        Dans les vrais programmes, les conditions permettent
                        de contrôler le comportement du programme.
                    </p>

                    <p class="texte">
                        Par exemple :
                    </p>

                    <ul class="texte">
                        <li>autoriser un accès</li>
                        <li>valider un score</li>
                        <li>vérifier une réponse</li>
                    </ul>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Une variable <code>points</code> contient <code>12</code>.
                    </p>

                    <p class="texte">
                        Si le nombre de points est supérieur ou égal à <code>10</code>,
                        affiche :
                    </p>

                    <pre><code>Mission réussie</code></pre>

                    <p class="texte">
                        Sinon affiche :
                    </p>

                    <pre><code>Mission échouée</code></pre>

                    <p class="texte">
                        <strong>Contraintes :</strong>
                    </p>

                    <ul class="texte">
                        <li>utiliser <code>if</code></li>
                        <li>utiliser <code>else</code></li>
                        <li>respecter exactement le texte</li>
                    </ul>
                `,
                "code_depart": "points = 12\n\n# écris ton programme\n",
                "solution": "Mission réussie",
                "progression": 100,
                "reussi": false
            }
        ]
    },
    "chapitre_4": {
        "titre": "04. Listes et Tuples",
        "exercices": [
            {
                "id": 1,
                "sous_titre": "# Découvrir les listes",
                "titre_exo": "04. Listes et Tuples",
                "contenu":
                `
                    <p class="texte">
                        Jusqu'ici, nous avons stocké une seule valeur dans une variable.
                    </p>

                    <pre><code>age = 16</code></pre>

                    <p class="texte">
                        Mais parfois un programme doit stocker plusieurs valeurs.
                    </p>

                    <p class="texte">
                        Pour cela Python utilise les <strong>listes</strong>.
                    </p>

                    <h2 class="sous_titre"># Créer une liste</h2>

                    <pre><code>notes = [12, 15, 18]</code></pre>

                    <p class="texte">
                        Une liste est entourée de <code>[]</code> et les éléments
                        sont séparés par des virgules.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Accéder à un élément</h2>

                    <p class="texte">
                        Chaque élément possède une position appelée <strong>index</strong>.
                    </p>

                    <pre><code>notes = [12, 15, 18]\nprint(notes[0])</code></pre>

                    <p class="texte">
                        Attention : les index commencent à <strong>0</strong>.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Une liste <code>scores</code> contient :
                    </p>

                    <pre><code>[10, 20, 30]</code></pre>

                    <p class="texte">
                        Affiche le premier élément de la liste.
                    </p>
                `,
                "code_depart": "scores = [10, 20, 30]\n\n# affiche le premier élément\n",
                "solution": "10",
                "progression": 20,
                "reussi": false
            },
            {
                "id": 2,
                "sous_titre": "# Longueur d'une liste",
                "titre_exo": "04. Listes et Tuples",
                "contenu": `
                    <h2 class="sous_titre"># La fonction len()</h2>

                    <p class="texte">
                        Python permet de connaître la taille d'une liste
                        grâce à la fonction <code>len()</code>.
                    </p>

                    <pre><code>notes = [12, 15, 18]\nprint(len(notes))</code></pre>

                    <p class="texte">
                        Résultat :
                    </p>

                    <pre><code>3</code></pre>

                    <hr>

                    <h2 class="sous_titre"># Utilité</h2>

                    <p class="texte">
                        Cette fonction est très utilisée pour savoir
                        combien d'éléments contient une liste.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Une liste <code>joueurs</code> contient :
                    </p>

                    <pre><code>["Alex", "Sam", "Lina", "Noah"]</code></pre>

                    <p class="texte">
                        Affiche combien de joueurs sont dans la liste.
                    </p>
                `,
                "code_depart": 'joueurs = ["Alex", "Sam", "Lina", "Noah"]\n\n# affiche le nombre de joueurs\n',
                "solution": "4",
                "progression": 40,
                "reussi": false
            },
            {
                "id": 3,
                "sous_titre": "# Ajouter un élément",
                "titre_exo": "04. Listes et Tuples",
                "contenu": `
                    <h2 class="sous_titre"># Ajouter dans une liste</h2>

                    <p class="texte">
                        Les listes sont <strong>modifiables</strong>.
                    </p>

                    <p class="texte">
                        On peut ajouter un élément avec <code>append()</code>.
                    </p>

                    <pre><code>fruits = ["pomme", "banane"]\nfruits.append("orange")\nprint(fruits)</code></pre>

                    <p class="texte">
                        Résultat :
                    </p>

                    <pre><code>["pomme", "banane", "orange"]</code></pre>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Une liste <code>missions</code> contient :
                    </p>

                    <pre><code>["scanner", "analyser"]</code></pre>

                    <p class="texte">
                        Ajoute l'élément :
                    </p>

                    <pre><code>"exploiter"</code></pre>

                    <p class="texte">
                        Puis affiche la liste.
                    </p>
                `,
                "code_depart": 'missions = ["scanner", "analyser"]\n\n# ajoute exploiter puis affiche\n',
                "solution": "['scanner', 'analyser', 'exploiter']",
                "progression": 60,
                "reussi": false
            },
            {
                "id": 4,
                "sous_titre": "# Découvrir les tuples",
                "titre_exo": "04. Listes et Tuples",
                "contenu": `
                    <h2 class="sous_titre"># Les tuples</h2>

                    <p class="texte">
                        Les <strong>tuples</strong> ressemblent aux listes
                        mais ils ne peuvent pas être modifiés.
                    </p>

                    <pre><code>coord = (10, 20)</code></pre>

                    <p class="texte">
                        Les tuples utilisent des parenthèses <code>()</code>.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Pourquoi utiliser un tuple ?</h2>

                    <p class="texte">
                        Ils servent souvent à stocker des données fixes
                        comme des coordonnées ou des configurations.
                    </p>

                    <pre><code>position = (5, 8)\nprint(position[0])</code></pre>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Un tuple <code>coordonnees</code> contient :
                    </p>

                    <pre><code>(45, 78)</code></pre>

                    <p class="texte">
                        Affiche la deuxième valeur du tuple.
                    </p>
                `,
                "code_depart": "coordonnees = (45, 78)\n\n# affiche la deuxième valeur\n",
                "solution": "78",
                "progression": 80,
                "reussi": false
            },
            {
                "id": 5,
                "sous_titre": "# Défi final",
                "titre_exo": "04. Listes et Tuples",
                "contenu": `
                    <h2 class="sous_titre"># Combiner listes et conditions</h2>

                    <p class="texte">
                        Dans les vrais programmes, on combine souvent
                        les listes avec des conditions.
                    </p>

                    <p class="texte">
                        Exemple :
                    </p>

                    <pre><code>notes = [12, 8, 15]\nif notes[0] >= 10:\n    print("Validé")</code></pre>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Une liste <code>scores</code> contient :
                    </p>

                    <pre><code>[14, 9, 11]</code></pre>

                    <p class="texte">
                        Vérifie le premier score.
                    </p>

                    <p class="texte">
                        Si il est supérieur ou égal à 10 affiche :
                    </p>

                    <pre><code>Mission validée</code></pre>

                    <p class="texte">
                        Sinon affiche :
                    </p>

                    <pre><code>Mission échouée</code></pre>
                `,
                "code_depart": "scores = [14, 9, 11]\n\n# écris la condition\n",
                "solution": "Mission validée",
                "progression": 100,
                "reussi": false
            }
        ]
    },
    "chapitre_5": {
        "titre": "05. Les Boucles",
        "exercices": [
            {
                "id": 1,
                "sous_titre": "# Répéter une action",
                "titre_exo": "05. Les Boucles",
                "contenu": `
                    <h2 class="sous_titre"># Pourquoi utiliser une boucle ?</h2>

                    <p class="texte">
                        En programmation, il est très fréquent de devoir répéter
                        une action plusieurs fois.
                    </p>

                    <p class="texte">
                        Par exemple, afficher plusieurs lignes :
                    </p>

                    <pre><code>print("Bonjour")\nprint("Bonjour")\nprint("Bonjour")\nprint("Bonjour")\nprint("Bonjour")</code></pre>

                    <p class="texte">
                        Ce code fonctionne, mais il n'est pas très efficace.
                        Si nous voulons afficher ce message 100 fois, cela
                        deviendrait très long à écrire.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># La boucle for</h2>

                    <p class="texte">
                        La boucle <code>for</code> permet de répéter une action
                        un certain nombre de fois.
                    </p>

                    <pre><code>for i in range(5):\n    print("Bonjour")</code></pre>

                    <p class="texte">
                        Ici :
                    </p>

                    <ul class="texte">
                        <li><code>range(5)</code> signifie : répéter 5 fois</li>
                        <li><code>i</code> est une variable qui change à chaque tour</li>
                    </ul>

                    <hr>

                    <h2 class="sous_titre"># Comprendre range()</h2>

                    <p class="texte">
                        La fonction <code>range()</code> génère une suite de nombres.
                    </p>

                    <pre><code>for i in range(3):\n    print(i)</code></pre>

                    <p class="texte">
                        Ce code affichera :
                    </p>

                    <pre><code>0\n1\n2</code></pre>

                    <p class="texte">
                        La boucle commence toujours à 0.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Utilise une boucle <code>for</code> pour afficher exactement :
                    </p>

                    <pre><code>Apprentissage Python\nApprentissage Python\nApprentissage Python\nApprentissage Python\nApprentissage Python</code></pre>

                    <p class="texte">
                        <strong>Contraintes :</strong>
                    </p>

                    <ul class="texte">
                        <li>Utiliser une boucle <code>for</code></li>
                        <li>Ne pas écrire plusieurs <code>print()</code></li>
                    </ul>
                `,
                "code_depart": "# Utilise une boucle for\n",
                "solution": "Apprentissage Python\nApprentissage Python\nApprentissage Python\nApprentissage Python\nApprentissage Python",
                "check_syntax": (code) => {
                    const has_for = /for\s+\w+\s+in\s+/.test(code);
                    const has_print = /print\s*\(/.test(code);
                    return has_for && has_print;
                },
                "progression": 20,
                "reussi": false
            },
            {
                "id": 2,
                "sous_titre": "# Compter avec une boucle",
                "titre_exo": "05. Les Boucles",
                "contenu": `
                    <h2 class="sous_titre"># Utiliser la variable de boucle</h2>

                    <p class="texte">
                        Dans une boucle <code>for</code>, la variable de boucle
                        peut être utilisée dans le programme.
                    </p>

                    <pre><code>for i in range(5):\n    print(i)</code></pre>

                    <p class="texte">
                        À chaque tour de boucle, <code>i</code> change de valeur.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Construire un affichage dynamique</h2>

                    <p class="texte">
                        Nous pouvons combiner du texte et une variable :
                    </p>

                    <pre><code>for i in range(3):\n    print("Tour :", i)</code></pre>

                    <p class="texte">
                        Résultat possible :
                    </p>

                    <pre><code>Tour : 0\nTour : 1\nTour : 2</code></pre>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Crée un programme qui affiche :
                    </p>

                    <pre><code>Niveau 1\nNiveau 2\nNiveau 3\nNiveau 4\nNiveau 5</code></pre>

                    <p class="texte">
                        <strong>Contraintes :</strong>
                    </p>

                    <ul class="texte">
                        <li>Utiliser une boucle</li>
                        <li>Utiliser une variable pour le numéro</li>
                    </ul>

                    <div class="indice_exo">
                        <div class="indice_header">
                            <span>BESOIN D'UN INDICE ? (SURVOLE-MOI)</span>
                        </div>
                        <div class="indice_conteneur">
                            <p>
                                Pour ne pas commencer à 0, utilise <code>range(début, fin)</code>.
                            </p>
                            <p>
                                Si tu veux afficher les nombres de <strong>1 à 5</strong>, tu dois écrire :
                            </p>
                            <code>range(1, 6)</code>
                            <p style="margin-top:10px; font-size: 0.9rem;">
                                <em>Note : On met 6 car le dernier nombre est toujours exclu !</em>
                            </p>
                        </div>
                    </div>
                `,
                "code_depart": "# Utilise une boucle et une variable\n",
                "solution": "Niveau 1\nNiveau 2\nNiveau 3\nNiveau 4\nNiveau 5",
                "check_syntax": (code) => {
                    const has_for = /for\s+\w+\s+in\s+range\s*\(/.test(code);
                    const has_print = /print\s*\(/.test(code);
                    return has_for && has_print;
                },
                "progression": 40,
                "reussi": false
            },
            {
                "id": 3,
                "sous_titre": "# Parcourir une liste",
                "titre_exo": "05. Les Boucles",
                "contenu": `
                    <h2 class="sous_titre"># Boucle sur une liste</h2>

                    <p class="texte">
                        Une boucle <code>for</code> peut aussi parcourir une liste.
                    </p>

                    <pre><code>nombres = [3, 7, 12]\n\nfor n in nombres:\n    print(n)</code></pre>

                    <p class="texte">
                        La variable prend chaque élément de la liste
                        un par un.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Exemple concret</h2>

                    <pre><code>joueurs = ["Alice", "Bob", "Charlie"]\n\nfor j in joueurs:\n    print("Joueur :", j)</code></pre>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Une liste est déjà créée :
                    </p>

                    <pre><code>scores = [12, 18, 7, 20]</code></pre>

                    <p class="texte">
                        Utilise une boucle pour afficher :
                    </p>

                    <pre><code>Score : 12\nScore : 18\nScore : 7\nScore : 20</code></pre>

                    <p class="texte">
                        <strong>Contraintes :</strong>
                    </p>

                    <ul class="texte">
                        <li>Utiliser une boucle</li>
                        <li>Ne pas écrire les nombres manuellement</li>
                    </ul>
                `,
                "code_depart": "scores = [12, 18, 7, 20]\n\n# Parcours la liste\n",
                "solution": "Score : 12\nScore : 18\nScore : 7\nScore : 20",
                "check_syntax": (code) => {
                    const has_for = /for\s+\w+\s+in\s+scores/.test(code);
                    const has_print = /print\s*\(/.test(code);
                    return has_for && has_print;
                },
                "progression": 60,
                "reussi": false
            },
            {
                "id": 4,
                "sous_titre": "# La boucle while",
                "titre_exo": "05. Les Boucles",
                "contenu": `
                    <h2 class="sous_titre"># Une autre boucle : while</h2>

                    <p class="texte">
                        Contrairement à <code>for</code>, la boucle
                        <code>while</code> répète une action tant
                        qu'une condition est vraie.
                    </p>

                    <pre><code>x = 0\n\nwhile x < 3:\n    print(x)\n    x = x + 1</code></pre>

                    <p class="texte">
                        La boucle continue tant que la condition
                        est vraie.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Attention aux boucles infinies</h2>

                    <p class="texte">
                        Si la condition ne change jamais,
                        la boucle ne s'arrêtera jamais.
                    </p>

                    <pre><code>x = 0\n\nwhile x < 3:\n    print(x)</code></pre>

                    <p class="texte">
                        Ici la valeur de <code>x</code> ne change jamais.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Utilise une boucle <code>while</code> pour afficher :
                    </p>

                    <pre><code>Chargement 1\nChargement 2\nChargement 3\nChargement 4\nChargement 5</code></pre>

                    <p class="texte">
                        <strong>Contraintes :</strong>
                    </p>

                    <ul class="texte">
                        <li>Utiliser une variable compteur</li>
                        <li>Utiliser une boucle <code>while</code></li>
                    </ul>

                    <div class="indice_exo">
                        <div class="indice_header">
                            <span>BESOIN D'UN INDICE ? (SURVOLE-MOI)</span>
                        </div>
                        <div class="indice_conteneur">
                            <p>
                                Pour que l'affichage commence par <strong>"Chargement 1"</strong>, initialise ta variable à 1 avant la boucle.
                            </p>
                            <p>
                                <code>compteur = 1</code>
                            </p>
                            <p>
                                Ensuite, utilise la condition <code>< 6 ou <= 5</code> pour que la boucle s'arrête bien après le chiffre 5.
                            </p>
                            <p>
                                N'oublie pas d'augmenter ton compteur à chaque tour :<br>
                                <code>compteur = compteur + 1</code>
                            </p>
                        </div>
                    </div>
                `,
                "code_depart": "# Utilise une boucle while\n",
                "solution": "Chargement 1\nChargement 2\nChargement 3\nChargement 4\nChargement 5",
                "check_syntax": (code) => {
                    const has_while = /while\s+/.test(code);
                    const has_print = /print\s*\(/.test(code);
                    return has_while && has_print;
                },
                "progression": 80,
                "reussi": false
            },
            {
                "id": 5,
                "sous_titre": "# Défi avancé",
                "titre_exo": "05. Les Boucles",
                "contenu": `
                    <h2 class="sous_titre"># Combiner plusieurs notions</h2>

                    <p class="texte">
                        Dans cet exercice final, tu vas combiner plusieurs
                        notions vues dans les chapitres précédents :
                    </p>

                    <ul class="texte">
                        <li>les boucles</li>
                        <li>les conditions</li>
                        <li>les listes</li>
                    </ul>

                    <hr>

                    <h2 class="sous_titre"># Exemple de logique</h2>

                    <pre><code>nombres = [3, 8, 12]\n\nfor n in nombres:\n    if n > 5:\n        print(n)</code></pre>

                    <p class="texte">
                        Ce programme parcourt une liste et applique
                        une condition.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Défi</h2>

                    <p class="texte">
                        Une liste est donnée :
                    </p>

                    <pre><code>notes = [8, 12, 17, 5, 19]</code></pre>

                    <p class="texte">
                        Affiche uniquement les notes supérieures
                        ou égales à 10 sous cette forme :
                    </p>

                    <pre><code>Note validée : 12\nNote validée : 17\nNote validée : 19</code></pre>

                    <p class="texte">
                        <strong>Contraintes :</strong>
                    </p>

                    <ul class="texte">
                        <li>Utiliser une boucle</li>
                        <li>Utiliser une condition</li>
                        <li>Ne pas modifier la liste</li>
                    </ul>
                `,
                "code_depart": "notes = [8, 12, 17, 5, 19]\n\n# Parcours la liste et filtre les notes\n",
                "solution": "Note validée : 12\nNote validée : 17\nNote validée : 19",
                "check_syntax": (code) => {
                    const has_for = /for\s+\w+\s+in\s+notes/.test(code);
                    const has_if = /if\s+/.test(code);
                    const has_print = /print\s*\(/.test(code);
                    return has_for && has_if && has_print;
                },
                "progression": 100,
                "reussi": false
            }
        ]
    },
    "chapitre_6": {
        "titre": "06. Les dictionnaires",
        "exercices": [
            {
                "id": 1,
                "sous_titre": "# Comprendre les dictionnaires",
                "titre_exo": "06. Créer un dictionnaire",
                "contenu": `
                    <p class="texte">
                        Les dictionnaires sont une structure de données très utilisée en Python.
                        Ils permettent de stocker des informations sous forme de <strong>clé → valeur</strong>.
                    </p>

                    <p class="texte">
                        Contrairement aux listes qui utilisent des <strong>index numériques</strong>,
                        les dictionnaires utilisent des <strong>clés personnalisées</strong>.
                    </p>

                    <h2 class="sous_titre"># Exemple simple</h2>

                    <pre><code>personne = {\n    "nom": "Alex",\n    "age": 16,\n    "ville": "Paris"\n}</code></pre>

                    <p class="texte">
                        Dans cet exemple :
                    </p>

                    <ul class="texte">
                        <li><code>"nom"</code> est une clé</li>
                        <li><code>"Alex"</code> est la valeur associée</li>
                    </ul>

                    <p class="texte">
                        Chaque information possède sa propre clé.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Accéder à une valeur</h2>

                    <p class="texte">
                        Pour récupérer une information dans un dictionnaire,
                        on utilise la clé entre crochets.
                    </p>

                    <pre><code>print(personne["nom"])</code></pre>

                    <p class="texte">
                        Python affichera alors :
                    </p>

                    <pre><code>Alex</code></pre>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Crée un dictionnaire appelé <code>joueur</code> avec les clés suivantes :
                    </p>

                    <ul class="texte">
                        <li><code>"nom"</code> avec la valeur <code>"Alex"</code></li>
                        <li><code>"niveau"</code> avec la valeur <code>10</code></li>
                        <li><code>"score"</code> avec la valeur <code>500</code></li>
                    </ul>

                    <p class="texte">
                        Puis affiche uniquement le <strong>nom</strong> du joueur.
                    </p>
                `,
                "code_depart": "# crée le dictionnaire joueur\n",
                "solution": "Alex",
                "progression": 20,
                "reussi": false
            },
            {
                "id": 2,
                "sous_titre": "# Modifier un dictionnaire",
                "titre_exo": "06. Ajouter et modifier",
                "contenu": `
                    <h2 class="sous_titre"># Modifier une valeur</h2>

                    <p class="texte">
                        Les dictionnaires ne sont pas fixes.
                        On peut modifier leurs valeurs à tout moment.
                    </p>

                    <pre><code>personne["age"] = 18</code></pre>

                    <p class="texte">
                        La valeur associée à la clé <code>age</code> est remplacée.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Ajouter une nouvelle clé</h2>

                    <p class="texte">
                        Si la clé n'existe pas encore, Python la crée automatiquement.
                    </p>

                    <pre><code>personne["profession"] = "Etudiant"</code></pre>

                    <p class="texte">
                        Le dictionnaire contient maintenant une nouvelle information.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Crée un dictionnaire appelé <code>voiture</code> contenant :
                    </p>

                    <ul class="texte">
                        <li>marque</li>
                        <li>vitesse</li>
                    </ul>

                    <p class="texte">
                        Puis ajoute une nouvelle clé :
                    </p>

                    <ul class="texte">
                        <li><code>couleur</code></li>
                    </ul>

                    <p class="texte">
                        Et affiche ensuite :
                    </p>

                    <pre><code>Voiture : Ferrari Rouge</code></pre>

                    <p class="texte">
                        <strong>Contraintes :</strong>
                    </p>

                    <ul class="texte">
                        <li>tu dois modifier ou ajouter une clé après la création du dictionnaire</li>
                        <li>tu dois utiliser les valeurs du dictionnaire dans le print</li>
                    </ul>
                    <div class="indice_exo">
                        <div class="indice_header">
                            <span>BESOIN D'UN INDICE ?</span>
                        </div>
                        <div class="indice_conteneur">
                            <p>
                                Pour afficher plusieurs informations qui se suivent, tu peux utiliser des <strong>virgules</strong> dans ton <code>print()</code>.
                            </p>
                            <p>
                                Exemple pour afficher le nom et l'âge :
                            </p>
                            <pre><code>print("Infos :", perso["nom"], perso["age"])</code></pre>
                            <p>
                                <em>Note : Python ajoute automatiquement un espace entre chaque élément séparé par une virgule !</em>
                            </p>
                        </div>
                    </div>
                `,
                "code_depart": "# dictionnaire voiture\n",
                "solution": "Voiture : Ferrari Rouge",
                "progression": 40,
                "reussi": false
            },
            {
                "id": 3,
                "sous_titre": "# Dictionnaire + conditions",
                "titre_exo": "06. Vérifier une valeur",
                "contenu": `
                    <h2 class="sous_titre"># Utiliser les dictionnaires dans des conditions</h2>

                    <p class="texte">
                        Les valeurs d'un dictionnaire peuvent être utilisées dans des conditions
                        avec <code>if</code>.
                    </p>

                    <pre><code>joueur = {\n    "nom": "Alex",\n    "score": 120\n}\n\nif joueur["score"] > 100:\n    print("Niveau suivant")</code></pre>

                    <p class="texte">
                        Le programme vérifie ici la valeur associée à la clé <code>score</code>.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Crée un dictionnaire appelé <code>compte</code> contenant :
                    </p>

                    <ul class="texte">
                        <li><code>"nom"</code> avec la valeur <code>"Matteo"</code></li>
                        <li><code>"argent"</code> avec la valeur <code>1200</code></li>
                    </ul>

                    <p class="texte">
                        Si l'utilisateur possède plus de <strong>1000</strong>,
                        affiche :
                    </p>

                    <pre><code>Compte premium</code></pre>

                    <p class="texte">
                        Sinon affiche :
                    </p>

                    <pre><code>Compte standard</code></pre>
                `,
                "code_depart": "# dictionnaire compte\n",
                "solution": "Compte premium",
                "progression": 60,
                "reussi": false
            },
            {
                "id": 4,
                "sous_titre": "# Dictionnaire + liste",
                "titre_exo": "06. Inventaire",
                "contenu": `
                    <h2 class="sous_titre"># Dictionnaires complexes</h2>

                    <p class="texte">
                        Un dictionnaire peut contenir d'autres structures de données,
                        comme des listes.
                    </p>

                    <pre><code>joueur = {\n    "nom": "Alex",\n    "inventaire": ["épée", "potion", "bouclier"]\n}</code></pre>

                    <p class="texte">
                        Ici, la clé <code>inventaire</code> contient une liste.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Accéder aux éléments</h2>

                    <p class="texte">
                        On peut accéder à un élément de la liste à l'intérieur du dictionnaire.
                    </p>

                    <pre><code>print(joueur["inventaire"][0])</code></pre>

                    <p class="texte">
                        Python affiche le premier objet de l'inventaire.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Crée un dictionnaire appelé <code>joueur</code> contenant :
                    </p>

                    <ul class="texte">
                        <li>nom</li>
                        <li>niveau</li>
                        <li>inventaire (une liste de 3 objets)</li>
                    </ul>

                    <p class="texte">
                        Puis affiche :
                    </p>

                    <pre><code>Objet principal : épée</code></pre>

                    <p class="texte">
                        <strong>Contraintes :</strong>
                    </p>

                    <ul class="texte">
                        <li>l'inventaire doit être une liste</li>
                        <li>tu dois accéder à un élément de cette liste depuis le dictionnaire</li>
                    </ul>
                `,
                "code_depart": "# inventaire du joueur\n",
                "solution": "Objet principal : épée",
                "progression": 80,
                "reussi": false
            },
            {
                "id": 5,
                "sous_titre": "# Mission finale : Le Pare-feu",
                "titre_exo": "06. Base de données",
                "contenu": `
                    <h2 class="sous_titre"># Pourquoi les listes de dictionnaires ?</h2>

                    <p class="texte">
                        Dans le monde réel, les données sont structurées comme une <strong>base de données</strong>. 
                        Imagine un tableau : chaque ligne est un <strong>dictionnaire</strong> (un utilisateur) et le tableau entier est une <strong>liste</strong>.
                    </p>

                    <p class="texte">
                        C'est la structure la plus puissante car elle permet de stocker des milliers d'objets complexes et de les traiter en une seule boucle.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Ta mission : Sécuriser l'accès</h2>

                    <p class="texte">
                        Tu gères le système de sécurité d'un serveur. Tu as une liste <code>utilisateurs</code>.
                    </p>

                    <p class="texte">
                        Parcours cette liste et applique ces règles strictes :
                    </p>

                    <ul class="texte">
                        <li><strong>Condition :</strong> L'utilisateur doit avoir la clé <code>"admin"</code> à <code>True</code> <strong>ET</strong> un <code>"age"</code> supérieur ou égal à <code>18</code>.</li>
                        <li><strong>Si OUI :</strong> affiche <code>Accès total : [nom]</code></li>
                        <li><strong>Si NON :</strong> affiche <code>Accès refusé : [nom]</code></li>
                    </ul>

                    <div class="indice_exo">
                        <div class="indice_header">
                            <span>BESOIN D'UN INDICE ?</span>
                        </div>
                        <div class="indice_conteneur">
                            <p><strong>Étape 1 : La Boucle</strong><br>
                            Utilise <code>for user in utilisateurs:</code> pour extraire chaque dictionnaire un par un.</p><br>
                            
                            <p><strong>Étape 2 : La Double Vérification</strong><br>
                            Pour vérifier deux choses en même temps, on utilise l'opérateur <code>and</code> :<br>
                            <code>if user["admin"] == True and user["age"] >= 18:</code></p>
                            Le <code>else</code> doit être aligné sur le <code>if</code>. Il s'exécute si l'une des deux conditions n'est pas remplie :<br>

                            <code>print("Accès refusé :", user["nom"])</code></p><br>
                            
                            <p><strong>Étape 3 : L'affichage dynamique</strong><br>
                            N'oublie pas d'afficher le nom stocké dans le dictionnaire actuel :<br>
                            <code>print("Accès total :", user["nom"])</code></p>
                            
                            <p><em>Astuce : Fais bien attention à l'indentation après le <code>for</code> et après le <code>if</code> !</em></p>
                        </div>
                    </div>
                `,
                "code_depart": "# Base de données des utilisateurs\nutilisateurs = [\n    {\"nom\": \"Alex\", \"age\": 25, \"admin\": True},\n    {\"nom\": \"Sam\", \"age\": 16, \"admin\": True},\n    {\"nom\": \"Lina\", \"age\": 19, \"admin\": False}\n]\n\n# Code le pare-feu ici\n",
                "solution": "Accès total : Alex\nAccès refusé : Sam\nAccès refusé : Lina",
                "check_syntax": (code) => {
                    const has_for = /for\s+\w+\s+in\s+utilisateurs/.test(code);
                    const has_if = /if\s+/.test(code);
                    const has_and = /\band\b/.test(code);
                    const has_print = /print\s*\(/.test(code);
                    return has_for && has_if && has_and && has_print;
                },
                "progression": 100,
                "reussi": false
            }
        ]
    },
    "chapitre_7": {
        "titre": "07. Les fonctions",
        "exercices": [
            {
                "id": 1,
                "sous_titre": "# Découvrir les fonctions",
                "titre_exo": "07. Créer une fonction",
                "contenu": `
                    <p class="texte">
                        Les fonctions permettent d'organiser un programme en blocs réutilisables.
                        Au lieu de répéter du code plusieurs fois, on peut créer une fonction
                        et l'appeler quand on en a besoin.
                    </p>

                    <h2 class="sous_titre"># Définir une fonction</h2>

                    <p class="texte">
                        En Python on utilise le mot clé <code>def</code>.
                    </p>

                    <pre><code>def bonjour():\n    print("Bonjour")</code></pre>

                    <p class="texte">
                        Après avoir défini une fonction, elle ne s'exécute pas automatiquement.
                        Il faut l'appeler.
                    </p>

                    <pre><code>bonjour()</code></pre>

                    <p class="texte">
                        Python exécutera alors le code contenu dans la fonction.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># L'indentation</h2>

                    <p class="texte">
                        En Python, l'indentation est très importante.
                        Le code à l'intérieur d'une fonction doit être décalé de <strong>4 espaces</strong>.
                    </p>

                    <pre><code>def test():\n    print("ligne 1")\n    print("ligne 2")</code></pre>

                    <p class="texte">
                        Tout ce qui est indenté appartient à la fonction.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Crée une fonction appelée <code>saluer</code> qui affiche :
                    </p>

                    <pre><code>Bonjour joueur</code></pre>

                    <p class="texte">
                        Puis appelle cette fonction.
                    </p>
                `,
                "code_depart": "# crée la fonction saluer\n",
                "solution": "Bonjour joueur",
                "check_syntax": (code) => {
                    const has_def = /def\s+saluer\s*\(/.test(code);
                    const has_call = /saluer\s*\(\s*\)/.test(code);
                    const has_print = /print\s*\(/.test(code);
                    return has_def && has_call && has_print;
                },
                "progression": 20,
                "reussi": false
            },
            {
                "id": 2,
                "sous_titre": "# Paramètres",
                "titre_exo": "07. Fonction avec paramètre",
                "contenu": `
                    <h2 class="sous_titre"># Les paramètres</h2>

                    <p class="texte">
                        Une fonction peut recevoir des informations appelées
                        <strong>paramètres</strong>.
                    </p>

                    <pre><code>def bonjour(nom):\n    print("Bonjour", nom)</code></pre>

                    <p class="texte">
                        Quand on appelle la fonction, on fournit une valeur :
                    </p>

                    <pre><code>bonjour("Alex")</code></pre>

                    <p class="texte">
                        La variable <code>nom</code> prendra la valeur <strong>Alex</strong>.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Crée une fonction appelée <code>presentation</code>
                        avec un paramètre <code>nom</code>.
                    </p>

                    <p class="texte">
                        La fonction doit afficher :
                    </p>

                    <pre><code>Bienvenue Alex</code></pre>

                    <p class="texte">
                        Puis appelle la fonction avec la valeur <strong>Alex</strong>.
                    </p>
                `,
                "code_depart": "# fonction presentation\n",
                "solution": "Bienvenue Alex",
                "check_syntax": (code) => {
                    const has_def = /def\s+presentation\s*\(\s*nom\s*\)/.test(code);
                    const has_call = /presentation\s*\(/.test(code);
                    const has_print = /print\s*\(/.test(code);
                    return has_def && has_call && has_print;
                },
                "progression": 40,
                "reussi": false
            },
            {
                "id": 3,
                "sous_titre": "# Fonctions et calculs",
                "titre_exo": "07. Fonction calcul",
                "contenu": `
                    <h2 class="sous_titre"># Utiliser des variables</h2>

                    <p class="texte">
                        Les fonctions peuvent effectuer des calculs.
                        Les paramètres servent alors de valeurs d'entrée.
                    </p>

                    <pre><code>def addition(a, b):\n    resultat = a + b\n    print(resultat)</code></pre>

                    <p class="texte">
                        Quand la fonction est appelée, Python remplace les paramètres
                        par les valeurs envoyées.
                    </p>

                    <pre><code>addition(10, 5)</code></pre>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Crée une fonction <code>calcul</code> qui reçoit deux nombres :
                    </p>

                    <ul class="texte">
                        <li>a</li>
                        <li>b</li>
                    </ul>

                    <p class="texte">
                        La fonction doit afficher :
                    </p>

                    <pre><code>Résultat : 15</code></pre>

                    <p class="texte">
                        Appelle la fonction avec deux nombres dont la somme fait 15.
                    </p>
                `,
                "code_depart": "# fonction calcul\n",
                "solution": "Résultat : 15",
                "check_syntax": (code) => {
                    const has_def = /def\s+calcul\s*\(/.test(code);
                    const has_call = /calcul\s*\(/.test(code);
                    const has_print = /print\s*\(/.test(code);
                    const has_addition = /\+/.test(code);
                    return has_def && has_call && has_print && has_addition;
                },
                "progression": 60,
                "reussi": false
            },
            {
                "id": 4,
                "sous_titre": "# Fonctions et conditions",
                "titre_exo": "07. Vérifier un score",
                "contenu": `
                    <h2 class="sous_titre"># Combiner avec les conditions</h2>

                    <p class="texte">
                        Les fonctions peuvent contenir des conditions.
                        Cela permet de créer des comportements différents selon
                        les valeurs reçues.
                    </p>

                    <pre><code>def verifier(score):\n    if score >= 50:\n        print("Niveau validé")\n    else:\n        print("Essaye encore")</code></pre>

                    <p class="texte">
                        Le programme prend une décision selon la valeur du score.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Crée une fonction appelée <code>niveau</code>
                        qui reçoit un paramètre <code>score</code>.
                    </p>

                    <p class="texte">
                        Si le score est supérieur ou égal à <strong>50</strong>,
                        affiche :
                    </p>

                    <pre><code>Niveau validé</code></pre>

                    <p class="texte">
                        Sinon affiche :
                    </p>

                    <pre><code>Essaye encore</code></pre>

                    <p class="texte">
                        Appelle ensuite la fonction avec un score de <strong>80</strong>.
                    </p>
                `,
                "code_depart": "# fonction niveau\n",
                "solution": "Niveau validé",
                "check_syntax": (code) => {
                    const has_def = /def\s+niveau\s*\(\s*score\s*\)/.test(code);
                    const has_if = /if\s+/.test(code);
                    const has_else = /else\s*:/.test(code);
                    const has_call = /niveau\s*\(/.test(code);
                    return has_def && has_if && has_else && has_call;
                },
                "progression": 80,
                "reussi": false
            },
            {
                "id": 5,
                "sous_titre": "# Mission finale : Traitement de données",
                "titre_exo": "07. Fonctions et Objets Complexes",
                "contenu": `
                    <h2 class="sous_titre"># Communiquer avec les structures de données</h2>

                    <p class="texte">
                        Dans un vrai logiciel, une fonction ne se contente pas d'afficher du texte. Elle sert souvent de <strong>"processeur"</strong> : elle reçoit une structure complexe (comme un dictionnaire), analyse les données à l'intérieur, et prend une décision.
                    </p>

                    <h2 class="sous_titre"># Le passage par référence</h2>

                    <p class="texte">
                        Quand tu passes un dictionnaire à une fonction, Python ne crée pas une copie. La fonction regarde directement l'original. C'est très efficace pour la mémoire ! 
                    </p>

                    <pre><code>def verifier_admin(user):\n    if user["statut"] == "admin":\n        print("Accès autorisé")</code></pre>

                    <p class="texte">
                        Ici, <code>user</code> est un paramètre "local". Il représente le dictionnaire que tu donneras au moment de l'appel.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Ta mission : Le gestionnaire de profil</h2>

                    <p class="texte">
                        Tu dois créer un système qui analyse un profil utilisateur et affiche un résumé formaté.
                    </p>

                    <p class="texte"><strong>Étape 1 :</strong> Crée un dictionnaire <code>utilisateur</code> avec :</p>
                    <ul class="texte">
                        <li><code>"pseudo"</code> : "CyberAlex"</li>
                        <li><code>"age"</code> : 19</li>
                        <li><code>"grade"</code> : "Capitaine"</li>
                    </ul>

                    <p class="texte"><strong>Étape 2 :</strong> Crée une fonction <code>analyser_profil</code> qui prend un paramètre <code>data</code>.</p>
                    
                    <p class="texte"><strong>Étape 3 :</strong> À l'intérieur de la fonction, fais ceci :</p>
                    <ul class="texte">
                        <li>Affiche : <code>Membre : CyberAlex</code></li>
                        <li>Si l'âge est supérieur ou égal à 18, affiche : <code>Statut : Majeur</code></li>
                        <li>Affiche le grade : <code>Rang : Capitaine</code></li>
                    </ul>

                    <p class="texte"><strong>Étape 4 :</strong> Appelle ta fonction en lui passant ton dictionnaire.</p>

                    <div class="indice_exo">
                        <div class="indice_header">
                            <span>BESOIN D'AIDE ?</span>
                        </div>
                        <div class="indice_conteneur">
                            <p><strong>1. Accès aux données :</strong> Pour afficher le pseudo à l'intérieur de la fonction, utilise <code>data["pseudo"]</code>.</p>
                            <p><strong>2. La structure du print :</strong> Pour coller au résultat attendu, sépare bien le texte et la variable : <br>
                            <code>print("Membre :", data["pseudo"])</code></p>
                            <p><strong>3. L'appel :</strong> N'oublie pas d'appeler ta fonction tout en bas du code : <br>
                            <code>analyser_profil(utilisateur)</code></p>
                        </div>
                    </div>
                `,
                "code_depart": "# 1. Prépare le dictionnaire\n\n# 2. Définis la fonction d'analyse\n\n# 3. Appelle la fonction\n",
                "solution": "Membre : CyberAlex\nStatut : Majeur\nRang : Capitaine",
                "check_syntax": (code) => {
                    const has_def = /def\s+analyser_profil\s*\(/.test(code);
                    const has_dict = /utilisateur\s*=\s*\{/.test(code);
                    const has_call = /analyser_profil\s*\(\s*utilisateur\s*\)/.test(code);
                    const has_if = /if\s+/.test(code);
                    return has_def && has_dict && has_call && has_if;
                },
                "progression": 100,
                "reussi": false
            }
        ]
    },
    "chapitre_8": {
        "titre": "08. Les bibliothèques",
        "exercices": [
            {
                "id": 1,
                "sous_titre": "# Importer une bibliothèque",
                "titre_exo": "08. Utiliser le module math",
                "contenu": `
                    <p class="texte">
                        Python possède de nombreuses <strong>bibliothèques</strong> appelées aussi
                        <strong>modules</strong>.
                    </p>

                    <p class="texte">
                        Une bibliothèque est un ensemble de fonctions déjà créées
                        par d'autres développeurs.
                    </p>

                    <p class="texte">
                        Elles permettent d'ajouter rapidement de nouvelles capacités à un programme.
                    </p>

                    <h2 class="sous_titre"># Importer une bibliothèque</h2>

                    <p class="texte">
                        Pour utiliser une bibliothèque on doit l'importer :
                    </p>

                    <pre><code>import math</code></pre>

                    <p class="texte">
                        Le module <code>math</code> contient de nombreuses fonctions mathématiques.
                    </p>

                    <p class="texte">
                        Par exemple pour calculer une racine carrée :
                    </p>

                    <pre><code>import math\n\nprint(math.sqrt(16))</code></pre>

                    <p class="texte">
                        Le résultat affiché sera :
                    </p>

                    <pre><code>4.0</code></pre>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Importe le module <code>math</code> puis affiche
                        la racine carrée de <strong>81</strong>.
                    </p>
                `,
                "code_depart": "# importe la bibliothèque math\n",
                "solution": "9.0",
                "progression": 20,
                "reussi": false
            },
            {
                "id": 2,
                "sous_titre": "# Le module random",
                "titre_exo": "08. Générer un nombre aléatoire",
                "contenu": `
                    <h2 class="sous_titre"># La bibliothèque random</h2>

                    <p class="texte">
                        La bibliothèque <code>random</code> permet de générer
                        des valeurs aléatoires.
                    </p>

                    <p class="texte">
                        Elle est souvent utilisée dans les jeux ou les simulations.
                    </p>

                    <pre><code>import random</code></pre>

                    <p class="texte">
                        Pour générer un nombre aléatoire entre deux valeurs :
                    </p>

                    <pre><code>random.randint(1, 10)</code></pre>

                    <p class="texte">
                        Cette fonction retourne un nombre entier entre 1 et 10 inclus.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Importe la bibliothèque <code>random</code>.
                    </p>

                    <p class="texte">
                        Crée une variable appelée <code>nombre</code>
                        qui contient un nombre aléatoire entre
                        <strong>1 et 10</strong>.
                    </p>

                    <p class="texte">
                        Affiche ensuite ce nombre.
                    </p>
                `,
                "code_depart": "# nombre aléatoire\n",
                "solution": "",
                "check_syntax": (code) => {
                    const has_import = /import\s+random/.test(code);
                    const has_randint = /random\.randint\s*\(\s*1\s*,\s*10\s*\)/.test(code);
                    const has_var = /nombre\s*=/.test(code);
                    const has_print = /print\s*\(/.test(code);
                    return has_import && has_randint && has_var && has_print;
                },
                "progression": 40,
                "reussi": false
            },
            {
                "id": 3,
                "sous_titre": "# Import spécifique",
                "titre_exo": "08. Importer une fonction seulement",
                "contenu": `
                    <h2 class="sous_titre"># Importer une seule fonction</h2>

                    <p class="texte">
                        Au lieu d'importer toute une bibliothèque,
                        on peut importer seulement une fonction.
                    </p>

                    <pre><code>from math import sqrt</code></pre>

                    <p class="texte">
                        Ensuite on peut utiliser directement la fonction
                        sans préfixe :
                    </p>

                    <pre><code>print(sqrt(25))</code></pre>

                    <p class="texte">
                        Cela rend parfois le code plus simple à lire.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Importe uniquement la fonction
                        <code>sqrt</code> depuis la bibliothèque <code>math</code>.
                    </p>

                    <p class="texte">
                        Affiche ensuite la racine carrée de
                        <strong>144</strong>.
                    </p>
                `,
                "code_depart": "# import spécifique\n",
                "solution": "12.0",
                "check_syntax": (code) => {
                    const has_import = /from\s+math\s+import\s+sqrt/.test(code);
                    const has_call = /sqrt\s*\(\s*144\s*\)/.test(code);
                    const has_print = /print\s*\(/.test(code);
                    return has_import && has_call && has_print;
                },
                "progression": 60,
                "reussi": false
            },
            {
                "id": 4,
                "sous_titre": "# Bibliothèque + conditions",
                "titre_exo": "08. Jeu du nombre mystère",
                "contenu": `
                    <h2 class="sous_titre"># Combiner bibliothèques et conditions</h2>

                    <p class="texte">
                        Les bibliothèques sont souvent utilisées
                        avec d'autres concepts comme les conditions
                        ou les fonctions.
                    </p>

                    <p class="texte">
                        Par exemple on peut créer un petit jeu
                        avec un nombre aléatoire.
                    </p>

                    <pre><code>import random\n\nnombre = random.randint(1, 5)</code></pre>

                    <p class="texte">
                        Le programme peut ensuite vérifier une valeur.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Importe <code>random</code>.
                    </p>

                    <p class="texte">
                        Génère un nombre entre <strong>1 et 5</strong> dans une variable
                        appelée <code>secret</code>.
                    </p>

                    <p class="texte">
                        Si le nombre est égal à <strong>3</strong>,
                        affiche :
                    </p>

                    <pre><code>Jackpot</code></pre>

                    <p class="texte">
                        Sinon affiche :
                    </p>

                    <pre><code>Perdu</code></pre>
                `,
                "code_depart": "# nombre mystère\n",
                "solution": "",
                "check_syntax": (code) => {
                    const has_import = /import\s+random/.test(code);
                    const has_randint = /random\.randint\s*\(\s*1\s*,\s*5\s*\)/.test(code);
                    const has_var = /secret\s*=/.test(code);
                    const has_if = /if\s+secret\s*==\s*3/.test(code);
                    const has_jackpot = /['"]Jackpot['"]/.test(code);
                    const has_perdu = /['"]Perdu['"]/.test(code);
                    return has_import && has_randint && has_var && has_if && has_jackpot && has_perdu;
                },
                "progression": 80,
                "reussi": false
            },
            {
                "id": 5,
                "sous_titre": "# Mission finale",
                "titre_exo": "08. Générateur de pseudo",
                "contenu": `
                    <h2 class="sous_titre"># Utiliser une bibliothèque avec une liste</h2>

                    <p class="texte">
                        La bibliothèque <code>random</code> peut aussi choisir
                        un élément dans une liste.
                    </p>

                    <pre><code>random.choice(liste)</code></pre>

                    <p class="texte">
                        Python sélectionnera un élément au hasard dans la liste.
                    </p>

                    <hr>

                    <h2 class="sous_titre"># Ta mission</h2>

                    <p class="texte">
                        Crée une liste appelée <code>noms</code>
                        contenant :
                    </p>

                    <ul class="texte">
                        <li>Alex</li>
                        <li>Lina</li>
                        <li>Tom</li>
                        <li>Maya</li>
                    </ul>

                    <p class="texte">
                        Utilise la bibliothèque <code>random</code>
                        pour choisir un nom aléatoire dans cette liste.
                    </p>

                    <p class="texte">
                        Affiche ensuite le résultat sous la forme :
                    </p>

                    <pre><code>Joueur : Alex</code></pre>

                    <div class="indice_exo">
                        <div class="indice_header">
                            <span>BESOIN D'UN INDICE ?</span>
                        </div>
                        <div class="indice_conteneur">
                            <p>Pour afficher le résultat correctement, utilise :</p>
                            <code>choix = random.choice(noms)</code><br>
                            <code>print("Joueur :", choix)</code>
                        </div>
                    </div>
                `,
                "code_depart": "# générateur de pseudo\n",
                "solution": "",
                "check_syntax": (code) => {
                    const has_import = /import\s+random/.test(code);
                    const has_list = /noms\s*=\s*\[/.test(code);
                    const has_names = /['"]Alex['"]/.test(code) && /['"]Lina['"]/.test(code);
                    const has_choice = /random\.choice\s*\(\s*noms\s*\)/.test(code);
                    const has_print = /print\s*\(/.test(code);
                    const has_joueur = /['"]Joueur/.test(code);
                    return has_import && has_list && has_names && has_choice && has_print && has_joueur;
                },
                "progression": 100,
                "reussi": false
            }
        ]
    }
}