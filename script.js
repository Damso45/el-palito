let modeInscription = false;

function ouvrirConnexion() {
    modeInscription = false;
    afficherFormulaire();
}

function ouvrirInscription() {
    modeInscription = true;
    afficherFormulaire();
}

function afficherFormulaire() {
    document.getElementById("fenetre").style.display = "flex";

    document.getElementById("titre-formulaire").textContent =
        modeInscription ? "Créer un compte" : "Connexion";

    document.getElementById("nom").style.display =
        modeInscription ? "block" : "none";

    document.getElementById("message").textContent = "";
}

function fermerFenetre() {
    document.getElementById("fenetre").style.display = "none";
}

function changerFormulaire() {
    modeInscription = !modeInscription;
    afficherFormulaire();
}

function seConnecter(event) {
    event.preventDefault();

    document.getElementById("message").textContent =
        "Interface de démonstration : le système de comptes sera installé ultérieurement.";
}