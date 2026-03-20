 
const bonnesReponses = [0, 0, 0, 1, 1, 1, 0, 0, 1, 0];


let reponsesUtilisateur = [];
/* Tableau pour stocker les réponses de l'utilisateur */

const listes = document.querySelectorAll("#quiz ul");
const boutonValider = document.querySelector("#submitQuiz");
const scoreZone = document.querySelector("#score");

/* ============================= */
/*     GESTION DES CLICS         */
/* ============================= */

for (let i = 0; i < listes.length; i++) {

  const choix = listes[i].querySelectorAll("li");

  for (let j = 0; j < choix.length; j++) {

    choix[j].addEventListener("click", function () {

      /* Retirer ancienne sélection */
      for (const li of choix) {
        li.classList.remove("selected");
      }

      /* Ajouter sélection */
      this.classList.add("selected");

      /* Sauvegarder réponse */
      reponsesUtilisateur[i] = j;
    });
  }
}

/* ============================= */
/*     VALIDATION DU QUIZ        */
/* ============================= */

boutonValider.addEventListener("click", validerQuiz);

function validerQuiz() {

  let score = 0;

  for (let i = 0; i < listes.length; i++) {

    const choix = listes[i].querySelectorAll("li");

    for (let j = 0; j < choix.length; j++) {

      /* Bonne réponse */
      if (j === bonnesReponses[i]) {
        choix[j].classList.add("correct");
      }

      /* Mauvaise réponse */
      if (reponsesUtilisateur[i] === j && j !== bonnesReponses[i]) {
        choix[j].classList.add("wrong");
      }
    }

    if (reponsesUtilisateur[i] === bonnesReponses[i]) {
      score++;
    }
  }

  scoreZone.textContent = "Votre score : " + score + " / " + bonnesReponses.length;
}