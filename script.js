let MesCitations = [
  "« Un petit pas aujourd’hui vaut mieux qu’un grand projet pour demain. »",
  "« La discipline te porte quand la motivation s’en va. »",
  "« Ce que tu apprends aujourd’hui t’ouvrira les portes de demain. »",
  "« Avance à ton rythme, l’essentiel est de ne pas t’arrêter. »",
  "« Un bug corrigé est une leçon gagnée. »",
  "« Ose commencer, la confiance viendra en chemin. »",
  "« Les grandes réussites naissent souvent de débuts modestes. »",
  "« Sois fière de tes progrès, même les plus discrets. »"
];
let resultat = document.getElementById("resultat");
let bouton = document.getElementById("btn");

let fonds = [
  "linear-gradient(135deg, #0f172a, #1e3a8a)",
  "linear-gradient(135deg, #134e4a, #0f766e)",
  "linear-gradient(135deg, #3b0764, #7e22ce)",
  "linear-gradient(135deg, #4c0519, #9f1239)",
  "linear-gradient(135deg, #111827, #374151)"
];
let indexFond = 0;

bouton.addEventListener("click", function () {
  
  indexFond = (indexFond + 1) % fonds.length;
  document.body.style.background = fonds[indexFond];

  let indexAleatoire = Math.floor(Math.random() * MesCitations.length);
  resultat.textContent = MesCitations[indexAleatoire];

  resultat.classList.remove("apparaitre");
  void resultat.offsetWidth;
  resultat.classList.add("apparaitre");
});