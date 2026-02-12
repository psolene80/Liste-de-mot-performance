let elements = [
  { texte: "détendus", son: null },
  { texte: "stresse", son: null },
  { texte: "jeter", son: null },
  { texte: "experience", son: null },
  { texte: "toucher", son: null },
  { texte: "observer", son: null },
  { texte: "parler", son: null },
  { texte: "expressif", son: null },
  { texte: "emotion", son: null },    
  { texte: "explorer", son: null },
  { texte: "interdire", son: null },
  { texte: "n'importe quoi", son: null },
  { texte: "mettre en mouvement", son: null },
  { texte: "reflexion", son: null },
  { texte: "regard", son: null },
  { texte: "contacte", son: null },
  { texte: "liens", son: null },
  { texte: "partager", son: null },
  
];

let pioche = []; // copie mélangée les [] contienne tous les mots et leurs son , on attribus a pioche cette ensemble.
let motActuel = "";

function preload() {
  // PLUS TARD :
  // elements[0].son = loadSound("bonjour.mp3");
  // elements[1].son = loadSound("nuit.mp3");
  // etc...
}

function setup() {
  createCanvas(windowWidth, windowHeight); //taille de l'ecran 
//              largeur   , hauteur
  textAlign(CENTER, CENTER);
  fill(255); // Lettres blanches

  melangerPioche(); // fonction pour mélanger la pioche ( soit l'ensmemble des mot )
}

function draw() {
  background(0); // noir
  textSize(80); //taille de la police
  textStyle(BOLD); // texte en gras
  text(motActuel, width/2, height/2); // emplacement du mot
}

function keyPressed() {

  // si plus de mots → ne rien faire
  if (pioche.length === 0) {
    motActuel = ""; // écran noir
    return; // stop la fonction
  }

  if (key === ' ') {

    let element = pioche.pop();

    motActuel = element.texte;

    if (element.son) {
      element.son.play();
    }
  }
}


    let element = pioche.pop(); // retire un élément unique

    motActuel = element.texte;

    // jouer son si présent
    if (element.son) {
      element.son.play();
}

function melangerPioche() {
  pioche = shuffle([...elements]); // copie + mélange
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
