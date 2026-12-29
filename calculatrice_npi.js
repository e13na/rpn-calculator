//IMPLEMENTATION DES PILES 

// Fonction qui renvoie une pile vide.
function pile() {

    //coeur de la fonction 
    return [];
}

// Jeu d'autotests
console.assert(JSON.stringify(pile()) === JSON.stringify([]), "Erreur test 1");


//Fonction qui renvoie la longeur (autrement dit le nombre d'éléments) d'une pile P donnée.
function Taille(P) {

    //pré-conditions
    if (!Array.isArray(P)) {
        throw new Error("La variable P doit être de type Array (tableau)");
    }

    //coeur de la fonction
    return P.length;
}

// Jeu d'autotests
console.assert(Taille(pile()) === 0, "Erreur test 2");
console.assert(Taille([5]) === 1, "Erreur test 3");
console.assert(Taille([3, 1, 18, 26, 13]) === 5, "Erreur test 4");

 
//Fonction qui teste si la pile P donnée est vide (elle renvoie True si vraie et False sinon).
function Est_Vide(P) {

    //Pré-conditions
    if (!Array.isArray(P)) {
        throw new Error("La variable P doit être de type Array (tableau)");
    }

    //coeur de la fonction
    return Taille(P) === 0;
}

// Jeu d'autotests
console.assert(Est_Vide(pile()) === true, "Erreur test 5");
console.assert(Est_Vide([1]) === false, "Erreur test 6");
console.assert(Est_Vide([1, 4, 8, 9]) === false, "Erreur test 7");


// Fonction qui empile un nouvel élément x sur la pile P donnée.
function Empiler(P, x) {

    //pré-conditions
    if (!Array.isArray(P)) {
        throw new Error("La variable P doit être de type Array (tableau)");
    }

    if (typeof x !== "number") {
        throw new Error("La variable x doit être de type number (entier ou flottant)");
    }

    //coeur de la fonction
    P.push(x);
    return P;
}

// Jeu d'autotests
console.assert(JSON.stringify(Empiler(pile(), 5)) === JSON.stringify([5]), "Erreur test 8");
console.assert(JSON.stringify(Empiler([3, 5, 6, 3], 5)) === JSON.stringify([3, 5, 6, 3, 5]), "Erreur test 9");
console.assert(JSON.stringify(Empiler([3, 1, 18, 26, 13], 42)) === JSON.stringify([3, 1, 18, 26, 13, 42]),"Erreur test 10");

//Fonction qui Dépile un élément de la pile P donnée. 
function Depiler(P) {

    //pré-conditions
    if (!Array.isArray(P)) {
        throw new Error("La variable P doit être de type Array");
    }
    if (Est_Vide(P)) {
        throw new Error("Impossible de dépiler : la pile est vide.");
    }

    //coeur de la fonction 
    P.pop();
    return P;
}

// Jeu d'autotests
console.assert(JSON.stringify(Depiler([4])) === JSON.stringify([]), "Erreur test 11");
console.assert(JSON.stringify(Depiler([3, 5, 6, 3])) === JSON.stringify([3, 5, 6]),"Erreur test 12");
console.assert(JSON.stringify(Depiler([3, 1, 18, 26, 13])) === JSON.stringify([3, 1, 18, 26]),"Erreur test 13");


// Fonction qui renvoie l'élément au sommet de la pile donnée sans modification. 
function Lire_Sommet(P) {

    //pré-conditions
    if (!Array.isArray(P)) {
        throw new Error("La variable P doit être de type Array");
    }
    if (Est_Vide(P)) {
        throw new Error("Impossible de lire le sommet : la pile est vide.");
    }

    //coeur de la fonction
    return P[Taille(P)- 1];
}

// Jeu d'autotests
console.assert(Lire_Sommet([3]) === 3, "Erreur test 14");
console.assert(Lire_Sommet([5, 7, 0, 12]) === 12, "Erreur test 15");
console.assert(Lire_Sommet([3, 1, 18, 26, 13]) === 13, "Erreur test 16");

//FONCTIONS QUI FORMENT L'ALGORITHME PERMMETTANT D'ÉVALUER UNE EXPRESSION EN NPI.

// Fonction qui renvoie un tableau à partir d'une chaine de caractères donnée, séparée par un caractère donné.
function separer(chaine, sep) {

    //pré-conditions
    if (typeof chaine !== "string") throw new Error("Attention chaine doit être une chaîne de caractères (type string).");
    if (chaine === "") throw new Error("Attention chaine ne doit pas être vide.");
    if (typeof sep !== "string") throw new Error("Attention sep doit être une chaîne de caractères (type string).");
    if (sep === "") throw new Error("Attention sep ne doit pas être vide.");

    //coeur de la fonction 
    let tab = [];
    let ajout = "";
    for (let lettre of chaine) {
        if (lettre === sep) {
            tab.push(ajout);
            ajout = "";
        } else {
            ajout += lettre;
        }
    }
    tab.push(ajout);
    return tab;
}

// Jeu d'auto-tests
console.assert(JSON.stringify(separer("57_242_3_-_+", "_")) === JSON.stringify(["57", "242", "3", "-", "+"]), "Erreur test 16");
console.assert(JSON.stringify(separer("_", "_")) === JSON.stringify(["", ""]), "Erreur test 17");
console.assert(JSON.stringify(separer("a_a", "a")) === JSON.stringify(["", "_", ""]), "Erreur test 18");
console.assert(JSON.stringify(separer("9_2_11_-_+", "_")) === JSON.stringify(["9", "2", "11", "-", "+"]), "Erreur test 19");


// Fonction qui vérifie si une chaine contient uniquement des chiffres (si la chaine correspond a un nombre enfait).
function est_un_nombre(chaine) {

    //pré-conditions
    if (typeof chaine !== "string") throw new Error("Attention chaine doit être une chaîne de caractères (type string).");
    if (chaine === "") throw new Error("Attention chaine ne doit pas être vide.");

    //coeur de la fonction
    return !isNaN(chaine) && chaine.trim() !== "";
}

//Jeu d'auto-tests
console.assert(est_un_nombre("742") === true, "Erreur test 20");
console.assert(est_un_nombre("1.87") === true, "Erreur test 21");
console.assert(est_un_nombre("Youssef") === false, "Erreur test 22");
console.assert(est_un_nombre("56AB23") === false, "Erreur test 23");
console.assert(est_un_nombre("E") === false, "Erreur test 24");
console.assert(est_un_nombre("0123456789.") === true, "Erreur test 25");


// Fonction qui applique une opération donnée sur deux nombres et renvoie le résultat.
function appliquer_operation(nb1, nb2, op) {

    //pré-conditions
    if (typeof nb1 !== "number" || typeof nb2 !== "number") {
        throw new Error("nb1 et nb2 doivent être des nombres.");
    }
    if (typeof op !== "string" || op === "") {
        throw new Error("op doit être une chaîne de caractères non vide.");
    }

    //coeur de la fonction
    if (op === "+") return nb1 + nb2;
    if (op === "-") return nb1 - nb2;
    if (op === "x") return nb1 * nb2;
    if (op === "÷") return nb1 / nb2;
    if (op === "^") return nb1 ** nb2;
    if (op === "%") return nb1 % nb2;
}

// Jeu d'auto-tests
console.assert(appliquer_operation(12, 30, "+") === 42, "Erreur test 26");
console.assert(appliquer_operation(30, 18, "-") === 12, "Erreur test 27");
console.assert(appliquer_operation(5, 10, "x") === 50, "Erreur test 28");
console.assert(appliquer_operation(2, 3, "^") === 8, "Erreur test 29");
console.assert(appliquer_operation(35, 5, "÷") === 7, "Erreur test 30");
console.assert(appliquer_operation(46, 3, "%") === 1, "Erreur test 31");
console.assert(appliquer_operation(50, 2, "%") === 0, "Erreur test 32");


//Fonction qui évalue une expression en notation polonaise inversée (NPI) et renvoie le résultat.
function evaluation_npi(entree) {

    //pré-condition
    if (typeof entree !== "string" || entree === "") {
        throw new Error("entree doit être une chaîne de caractères non vide.");
    }

    //coeur de la fonction 
    entree = separer(entree, "_");
    let pile_nb = pile();

    for (let elt of entree) {
        if (est_un_nombre(elt)) {
            Empiler(pile_nb, parseFloat(elt));
        } 
        else {
            let operande2 = Lire_Sommet(pile_nb);
            Depiler(pile_nb);
            let operande1 = Lire_Sommet(pile_nb);
            Depiler(pile_nb);
            Empiler(pile_nb, appliquer_operation(operande1, operande2, elt));
        }
    }

    if (Taille(pile_nb) === 1) {
        return String(pile_nb[0]);
    } else {
        return "Erreur: Plus de nombres que d'opérations.";
    }
}

//Jeu d'auto-tests
console.assert(evaluation_npi("1_2_+_3_x") === "9", "Erreur Test 33");
console.assert(evaluation_npi("1_2_3_+_x") === "5", "Erreur Test 34");
console.assert(evaluation_npi("9_2_11_-_+") === "0", "Erreur Test 35");
console.assert(evaluation_npi("1_2_3_+") === "Erreur: Plus de nombres que d'opérations.", "Erreur Test 36");
console.assert(evaluation_npi("10_2_4_3_6_÷_-_x_+") === "17", "Erreur Test 37");
console.assert(evaluation_npi("42") === "42", "Erreur Test 38");


//FONCTIONS QUI ASSURENT L'INTERACTION ENTRE L'UTILISATEUR ET LE PROGRAMME
// Fonctions principales

const ecran = document.getElementById('ecran');

//Fonction qui ajuste dynamiquement la taille de la police en fonction de la longueur du texte.
function ajusterTaillePolice() {

    //coeur de la fonction 
    const longueur = ecran.value.length;
    if (longueur < 10) {
        ecran.style.fontSize = "5rem";
    } else if (longueur < 20) {
        ecran.style.fontSize = "3rem";
    } else {
        ecran.style.fontSize = "2rem";
    }
}

//Fonction qui affiche l'élément saisi dans l'écran de la calculatrice.
function afficher(input) {

    //coeur de la fonction
    ecran.value += input;
    ajusterTaillePolice();
}

//Fonction qui efface l'expression NPI saisie dans l'écran de la calculatrice.
function effacer() {

    //coeur de la fonction 
    ecran.value = "";
    ajusterTaillePolice();
}

//Fonction qui affiche le résultat de ce qui a été saisi par l'utilisateur.
function calculer() {

    //coeur de la fonction
    try {
        ecran.value = evaluation_npi(ecran.value);
        ajusterTaillePolice();
    } 
    
     catch (error) {
        ecran.value = "Erreur";
        ajusterTaillePolice();
    }
}
