import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  X,
  Check,
  ArrowRight,
  RotateCcw,
  Sparkles,
  BookOpen,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Send,
  Loader2,
  HelpCircle,
  PenTool,
  Timer,
  RefreshCw,
  Key,
  Wifi,
  Share2,
  Download,
  Copy,
  ShieldCheck,
  Smartphone,
  Map,
  GraduationCap,
  Trash2,
  LayoutGrid
} from 'lucide-react';

// ============================================================================
// 1. RÉFÉRENTIEL RIGOREUX DES 10 NATURES (TERMINOLOGIE MODERNE)
// ============================================================================

// ============================================================================
// OrthoMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// OrthoMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// OrthoMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// OrthoMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// OrthoMaître — données : phonèmes et phonologie / système orthographique
// ============================================================================
// OrthoMaître — données : phonèmes et phonologie / système orthographique
// ============================================================================
// OrthoMaître — données : phonèmes et phonologie / système orthographique
// ============================================================================
// OrthoMaître — données : phonèmes et phonologie / système orthographique
// ============================================================================

const NATURES_SHEETS = [
  {
    "id": "phoneme",
    "name": "Phonème, son et lettre",
    "shortName": "Phonème",
    "category": "variable",
    "summary": "Le phonème est la plus petite unité sonore qui permet de différencier deux mots (sac / lac).",
    "pitfalls": "Ne confonds pas lettres et phonèmes : « chapeau » a 7 lettres mais 4 phonèmes /ʃapo/.",
    "items": [
      {
        "title": "Phonème",
        "desc": "Plus petite unité qui différencie deux mots",
        "words": "sac / lac : /s/ contre /l/",
        "example": "Un seul phonème change, le mot change."
      },
      {
        "title": "Son",
        "desc": "Produit par la voix ; avec les élèves, on dit « son » pour phonème",
        "words": "[a], [ʃ], [ɑ̃]",
        "example": "« Comment chante-t-il ? »"
      },
      {
        "title": "Lettre",
        "desc": "Unité de l’alphabet : 26 lettres, 6 voyelles et 20 consonnes",
        "words": "a, e, i, o, u, y",
        "example": "Les accents et la cédille aident à transcrire."
      },
      {
        "title": "36 phonèmes",
        "desc": "Codés en alphabet phonétique international (API)",
        "words": "/ʃapo/ = 4 phonèmes",
        "example": "Un signe unique par son, quelle que soit la graphie."
      },
      {
        "title": "Phonologie",
        "desc": "Étudie les sons dans le système d’une langue",
        "words": "oppositions entre phonèmes",
        "example": "Elle permet de différencier les mots."
      }
    ]
  },
  {
    "id": "voyelles",
    "name": "Les voyelles",
    "shortName": "Voyelles",
    "category": "variable",
    "summary": "16 phonèmes vocaliques : 12 oraux et 4 nasaux, à ne pas confondre avec les 6 voyelles écrites.",
    "pitfalls": "6 voyelles écrites (a, e, i, o, u, y) mais 16 phonèmes vocaliques : 12 oraux + 4 nasaux.",
    "items": [
      {
        "title": "Voyelle",
        "desc": "Sonore, l’air circule librement, cordes vocales qui vibrent",
        "words": "[a], [i], [o]",
        "example": "Toute syllabe contient au moins une voyelle."
      },
      {
        "title": "Voyelles orales",
        "desc": "L’air s’échappe par la bouche",
        "words": "12 sons oraux",
        "example": "[a] dans « sac »."
      },
      {
        "title": "Voyelles nasales",
        "desc": "L’air s’échappe aussi par le nez",
        "words": "4 sons nasaux : [ɑ̃], [ɛ̃], [ɔ̃], [œ̃]",
        "example": "[ɑ̃] dans « enfant »."
      },
      {
        "title": "Voisement",
        "desc": "Vibration des cordes vocales",
        "words": "les voyelles sont sonores",
        "example": "Main sur la gorge : ça vibre."
      }
    ]
  },
  {
    "id": "consonnes",
    "name": "Les consonnes",
    "shortName": "Consonnes",
    "category": "variable",
    "summary": "L’air est toujours entravé : occlusives si bloqué, constrictives si seulement gêné ; sourdes ou sonores.",
    "pitfalls": "Les confusions d’élèves viennent souvent des paires sourde/sonore : [p]/[b], [s]/[z], [t]/[d], [k]/[g].",
    "items": [
      {
        "title": "Consonne",
        "desc": "Ne forme pas une syllabe à elle seule, air entravé",
        "words": "[p], [s], [m]",
        "example": "Il faut une voyelle avec elle."
      },
      {
        "title": "Occlusive",
        "desc": "Air bloqué derrière un obstacle",
        "words": "[p], [b], [t], [d], [k], [g]",
        "example": "[p] dans « papa »."
      },
      {
        "title": "Constrictive",
        "desc": "Air seulement gêné, bruit de frottement",
        "words": "[f], [s], [z], [ʃ]",
        "example": "[s] dans « sac »."
      },
      {
        "title": "Sourde / sonore",
        "desc": "Sans / avec vibration des cordes vocales",
        "words": "[p] sourde, [b] sonore",
        "example": "Confusion fréquente chez les élèves."
      },
      {
        "title": "Lieu d’articulation",
        "desc": "Où l’air est entravé : lèvres, dents, palais…",
        "words": "bilabiale, dentale, vélaire",
        "example": "[k] vélaire, [t] dentale."
      }
    ]
  },
  {
    "id": "semi_consonnes",
    "name": "Les semi-consonnes",
    "shortName": "Semi-consonnes",
    "category": "invariable",
    "summary": "Trois sons de transition, toujours accompagnés d’une voyelle : [j] paille, [w] poire, [ɥ] huile.",
    "pitfalls": "Après deux consonnes de la même syllabe, ce n’est plus une semi-consonne mais une voyelle : plier [plije], cruelle [kʁyɛl].",
    "items": [
      {
        "title": "Yod [j]",
        "desc": "Graphies i, y, il, ill",
        "words": "paille, pied, yeux, oreille",
        "example": "[j] dans « paille »."
      },
      {
        "title": "Oué [w]",
        "desc": "S’écrit ou, oi devant [a], oin devant [ɛ̃]",
        "words": "poire, trois, moins, groin",
        "example": "[w] dans « poire »."
      },
      {
        "title": "Ué [ɥ]",
        "desc": "S’écrit toujours u, jamais en finale",
        "words": "huile, lui, fuite, nuée",
        "example": "[ɥ] dans « huile »."
      },
      {
        "title": "Son de transition",
        "desc": "Sonore comme une voyelle, frottement comme une consonne",
        "words": "devant une voyelle",
        "example": "Toujours accompagnée d’une voyelle."
      }
    ]
  },
  {
    "id": "syllabe",
    "name": "La syllabe",
    "shortName": "Syllabe",
    "category": "invariable",
    "summary": "Groupe de sons prononcé en une seule émission de voix, avec une seule voyelle : attaque + rime (noyau + coda).",
    "pitfalls": "Syllabes graphiques ≠ phoniques : « écriture » = 4 graphiques (é-cri-tu-re) mais 3 phoniques [e-kʁi-tyʁ].",
    "items": [
      {
        "title": "Syllabe",
        "desc": "Une seule émission de voix, une seule voyelle",
        "words": "[kʁab] : une syllabe",
        "example": "Obligatoirement une voyelle."
      },
      {
        "title": "Attaque",
        "desc": "Consonne(s) initiale(s) de la syllabe",
        "words": "[kʁ] dans [kʁab]",
        "example": "Avant la voyelle."
      },
      {
        "title": "Rime",
        "desc": "Noyau (voyelle) + coda (consonne(s) après)",
        "words": "[ab] dans [kʁab]",
        "example": "Après l’attaque."
      },
      {
        "title": "Ouverte / fermée",
        "desc": "Terminée par une voyelle / une consonne prononcée",
        "words": "[ʒi] ouverte, [fɔʁ] fermée",
        "example": "[go] ouverte dans « gigot »."
      },
      {
        "title": "Graphique / phonique",
        "desc": "Découpage à l’écrit / à l’oral",
        "words": "père : 2 graphiques, 1 phonique [pɛʁ]",
        "example": "Le e final ne se prononce pas."
      }
    ]
  },
  {
    "id": "e_caduc",
    "name": "Le e caduc et les graphies",
    "shortName": "E caduc",
    "category": "invariable",
    "summary": "Le e caduc, voyelle la plus écrite et la moins prononcée, illustre le décalage entre oral et écrit.",
    "pitfalls": "Finale de mot : le e caduc chute (robe [ʁɔb]), sauf « le » et « ce ». Après une seule consonne prononcée, il peut tomber : sam(e)di.",
    "items": [
      {
        "title": "E caduc",
        "desc": "E instable, sourd ou muet, jamais accentué",
        "words": "robe [ʁɔb], samedi",
        "example": "Peut se prononcer ou non."
      },
      {
        "title": "Finale de mot",
        "desc": "Chute du e caduc",
        "words": "robe [ʁɔb]",
        "example": "Exceptions : le, ce."
      },
      {
        "title": "Milieu de mot",
        "desc": "Prononcé après plus d’une consonne prononcée",
        "words": "justement, de belles crevettes",
        "example": "Superflu après une seule consonne : sam(e)di."
      },
      {
        "title": "Graphies d’un phonème",
        "desc": "Un phonème, plusieurs écritures possibles",
        "words": "[k] : qu, c, k, ch, q",
        "example": "qui, cacher, koala, chorale, cinq."
      },
      {
        "title": "Erreurs d’élèves",
        "desc": "L’élève transcrit ce qu’il entend",
        "words": "« vorêt » pour forêt",
        "example": "Confusion [f]/[v] : sourde/sonore."
      }
    ]
  }
];

const CLASSIC_PITFALLS_MEMO = [
  {
    "word": "lettre / phonème",
    "caseA": "Lettres : ce qui s’écrit (chapeau = 7 lettres)",
    "caseB": "Phonèmes : ce qui s’entend (/ʃapo/ = 4 phonèmes)"
  },
  {
    "word": "voyelles écrites / vocaliques",
    "caseA": "6 voyelles écrites : a, e, i, o, u, y",
    "caseB": "16 phonèmes vocaliques : 12 oraux + 4 nasaux"
  },
  {
    "word": "sourde / sonore",
    "caseA": "Sourde : cordes vocales immobiles ([p], [s], [t], [k])",
    "caseB": "Sonore : cordes vocales qui vibrent ([b], [z], [d], [g])"
  },
  {
    "word": "occlusive / constrictive",
    "caseA": "Occlusive : air bloqué ([p], [b])",
    "caseB": "Constrictive : air gêné, frottement ([f], [s])"
  },
  {
    "word": "semi-consonne / voyelle",
    "caseA": "Semi-consonne devant voyelle : paille [j], poire [w]",
    "caseB": "Voyelle après deux consonnes : plier [plije], cruelle [kʁyɛl]"
  },
  {
    "word": "syllabe graphique / phonique",
    "caseA": "Graphique, à l’écrit : é-cri-tu-re = 4",
    "caseB": "Phonique, à l’oral : [e-kʁi-tyʁ] = 3"
  },
  {
    "word": "syllabe ouverte / fermée",
    "caseA": "Ouverte : finit par une voyelle prononcée ([ʒi], [go])",
    "caseB": "Fermée : finit par une consonne prononcée ([fɔʁ], [tyn])"
  },
  {
    "word": "attaque / rime / coda",
    "caseA": "Attaque : consonnes avant la voyelle ([kʁ] dans [kʁab])",
    "caseB": "Rime = noyau + coda : [ab], coda [b]"
  }
];

const STEPS_DATA = [
  {
    "id": 1,
    "title": "Phonème, son, lettre",
    "subtitle": "La plus petite unité qui différencie deux mots, et l’API",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 1",
        "title": "Phonème, son et lettre : ce qui s’entend, ce qui s’écrit",
        "body": "L’essentiel : une lettre s’écrit, un phonème s’entend.\n\n• PHONÈME : plus petite unité sonore qui différencie deux mots.\n→ « sac » / « lac » : un seul phonème change, le mot change.\n• SON : ce que produit la voix.\n→ Avec les élèves, on dit « son » plutôt que « phonème ».\n• LETTRE : unité de l’alphabet.\n→ 26 lettres : 6 voyelles et 20 consonnes.\n→ Accents, tréma et cédille aident aussi à noter les phonèmes.\n• PHONOLOGIE : étude des sons dans le système d’une langue.\n→ Elle s’intéresse à leurs oppositions, qui différencient les mots.\n• API (alphabet phonétique international) : un signe unique pour chaque son, quelle que soit son écriture.\n→ 36 phonèmes en français.\n→ « chapeau » : 7 lettres, mais seulement 4 phonèmes.\n→ Tu dois comprendre le principe, pas savoir écrire en API.\n\nÀ retenir : lettres = ce qui s’écrit ; phonèmes = ce qui s’entend.",
        "tip": "Lettres = ce qui s’écrit. Phonèmes = ce qui s’entend."
      },
      {
        "type": "qcm",
        "natureId": "phoneme",
        "prompt": "Le phonème est...",
        "options": [
          "Une lettre de l’alphabet",
          "La plus petite unité qui différencie deux mots",
          "Une syllabe entière"
        ],
        "answer": 1,
        "hint": "Pense à sac / lac.",
        "explanationRight": "Exact ! Un seul phonème change, le mot change : sac / lac.",
        "explanationWrong": "Une lettre s’écrit, une syllabe est plus grande. Le phonème est la plus petite unité qui différencie deux mots.",
        "testTip": "sac / lac : un phonème d’écart."
      },
      {
        "type": "qcm",
        "natureId": "phoneme",
        "prompt": "Combien de phonèmes dans « chapeau » /ʃapo/ ?",
        "options": [
          "7",
          "4",
          "3"
        ],
        "answer": 1,
        "hint": "Compte les sons : ʃ-a-p-o.",
        "explanationRight": "Exact ! 7 lettres mais 4 phonèmes : /ʃ/ /a/ /p/ /o/.",
        "explanationWrong": "7, c’est le nombre de lettres. À l’oral, on entend 4 phonèmes.",
        "testTip": "Lettres ≠ phonèmes."
      },
      {
        "type": "clickword",
        "natureId": "phoneme",
        "prompt": "Clique sur le mot qui ne diffère de « sac » que par un phonème :",
        "tokens": [
          "lac",
          "sacoche",
          "sable",
          "sac"
        ],
        "correctIndex": 0,
        "hint": "Un seul son change au début.",
        "explanationRight": "Bien vu ! Sac / lac : seul le premier phonème change.",
        "explanationWrong": "Sacoche et sable ajoutent des sons. Lac ne change qu’un phonème par rapport à sac.",
        "testTip": "Un phonème d’écart = mot différent."
      },
      {
        "type": "qcm",
        "natureId": "phoneme",
        "prompt": "L’API sert à...",
        "options": [
          "Écrire plus vite",
          "Transcrire chaque son par un signe unique",
          "Compter les lettres"
        ],
        "answer": 1,
        "hint": "Un même signe peut renvoyer à plusieurs sons, comme s dans vase et sac.",
        "explanationRight": "Exact ! Un signe unique par son, quelle que soit la graphie.",
        "explanationWrong": "L’API transcrit les sons : un signe unique par son, peu importe l’orthographe.",
        "testTip": "API : un son = un signe."
      },
      {
        "type": "duel",
        "natureId": "phoneme",
        "word": "s",
        "sentenceA": "Le vase est sur la table.",
        "sentenceB": "Le sac est sur la table.",
        "prompt": "Dans quelle phrase la lettre s se prononce-t-elle [z] ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Entre deux voyelles, s se prononce [z].",
        "explanationRight": "Exact ! Dans « vase », s entre deux voyelles se prononce [z]. Dans « sac », [s].",
        "explanationWrong": "Dans « sac », s se prononce [s]. C’est dans « vase », entre deux voyelles, qu’il vaut [z], phrase A.",
        "testTip": "s entre voyelles = [z]."
      },
      {
        "type": "qcm",
        "natureId": "phoneme",
        "prompt": "Combien de phonèmes en français ?",
        "options": [
          "26",
          "36",
          "16"
        ],
        "answer": 1,
        "hint": "26, ce sont les lettres.",
        "explanationRight": "Exact ! 36 phonèmes, codés en API.",
        "explanationWrong": "26 lettres, 16 phonèmes vocaliques, mais 36 phonèmes au total.",
        "testTip": "36 phonèmes, 26 lettres."
      },
      {
        "type": "ardoise",
        "natureId": "phoneme",
        "title": "Exercice sur ardoise — Phonème ou lettre ?",
        "prompt": "Écris de mémoire, en 3 points : 1) la définition du phonème, avec l’exemple sac / lac ; 2) le nombre de lettres et le nombre de phonèmes de « chapeau » (les nombres seulement) ; 3) ce que permet l’API et le nombre de phonèmes en français.",
        "checklist": [
          "Phonème : plus petite unité qui différencie deux mots (sac / lac)",
          "« chapeau » : 7 lettres, 4 phonèmes",
          "API : un signe unique par son ; 36 phonèmes en français"
        ],
        "tip": "Définitions et nombres seulement : aucune transcription en API à écrire."
      }
    ]
  },
  {
    "id": 2,
    "title": "Les voyelles",
    "subtitle": "12 orales, 4 nasales, air libre et voisement",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 2",
        "title": "Les voyelles : 12 orales, 4 nasales",
        "body": "L’essentiel : une voyelle laisse passer l’air librement et fait vibrer les cordes vocales.\n\n• VOYELLE : son sonore, sans obstacle pour l’air.\n→ Le voisement, c’est cette vibration des cordes vocales.\n→ Toute syllabe contient au moins une voyelle.\n• À ne pas confondre :\n→ 6 voyelles ÉCRITES : a, e, i, o, u, y.\n→ 16 PHONÈMES vocaliques, c’est-à-dire 16 sons de voyelles.\n• 12 voyelles ORALES : l’air s’échappe par la bouche.\n→ Exemple : le son « a » de « sac ».\n• 4 voyelles NASALES : l’air s’échappe aussi par le nez.\n→ Exemples : « enfant », « vin », « bon », « brun ».\n\nÀ retenir : 6 voyelles écrites, mais 16 phonèmes vocaliques = 12 oraux + 4 nasaux.",
        "tip": "6 voyelles écrites, 16 phonèmes vocaliques : 12 oraux + 4 nasaux."
      },
      {
        "type": "qcm",
        "natureId": "voyelles",
        "prompt": "Combien de phonèmes vocaliques en français ?",
        "options": [
          "6",
          "12",
          "16"
        ],
        "answer": 2,
        "hint": "6, ce sont les voyelles écrites.",
        "explanationRight": "Exact ! 16 phonèmes vocaliques : 12 oraux + 4 nasaux.",
        "explanationWrong": "6 voyelles écrites, mais 16 phonèmes vocaliques.",
        "testTip": "6 écrites, 16 phonèmes."
      },
      {
        "type": "qcm",
        "natureId": "voyelles",
        "prompt": "Une voyelle nasale, c’est quand l’air s’échappe...",
        "options": [
          "Seulement par la bouche",
          "Aussi par le nez",
          "Sans faire vibrer les cordes vocales"
        ],
        "answer": 1,
        "hint": "Nasale, comme nez.",
        "explanationRight": "Exact ! L’air passe aussi par le nez : [ɑ̃] dans « enfant ».",
        "explanationWrong": "Orale = bouche seule. Nasale = bouche et nez.",
        "testTip": "Nasale = air par le nez aussi."
      },
      {
        "type": "clickword",
        "natureId": "voyelles",
        "prompt": "Clique sur le mot qui contient une voyelle nasale :",
        "tokens": [
          "banane",
          "enfant",
          "amie",
          "année"
        ],
        "correctIndex": 1,
        "hint": "Cherche le son [ɑ̃].",
        "explanationRight": "Bien vu ! « Enfant » commence par [ɑ̃], voyelle nasale.",
        "explanationWrong": "Banane, amie et année n’ont que des voyelles orales. « Enfant » contient [ɑ̃].",
        "testTip": "[ɑ̃] = nasale."
      },
      {
        "type": "qcm",
        "natureId": "voyelles",
        "prompt": "Pendant une voyelle, l’air...",
        "options": [
          "Est bloqué",
          "Circule librement",
          "Est seulement gêné"
        ],
        "answer": 1,
        "hint": "Aucun obstacle pour les voyelles.",
        "explanationRight": "Exact ! Air libre et cordes vocales qui vibrent.",
        "explanationWrong": "Bloqué ou gêné, c’est pour les consonnes. La voyelle laisse l’air circuler librement.",
        "testTip": "Voyelle = air libre."
      },
      {
        "type": "axes",
        "natureId": "voyelles",
        "sentence": "Un enfant et un bon vin.",
        "prompt": "Pour chaque mot, la voyelle visée est-elle orale ou nasale ?",
        "axes": [
          {
            "label": "Enfant : [ɑ̃]",
            "options": [
              "Orale",
              "Nasale"
            ],
            "answer": 1
          },
          {
            "label": "Vin : [ɛ̃]",
            "options": [
              "Orale",
              "Nasale"
            ],
            "answer": 1
          }
        ],
        "hint": "Air par le nez = nasale.",
        "explanationRight": "Parfait ! [ɑ̃] et [ɛ̃] sont deux des 4 voyelles nasales.",
        "explanationWrong": "Les deux sont nasales : l’air s’échappe aussi par le nez.",
        "testTip": "[ɑ̃], [ɛ̃], [ɔ̃], [œ̃] : les 4 nasales."
      },
      {
        "type": "qcm",
        "natureId": "voyelles",
        "prompt": "Le voisement, c’est...",
        "options": [
          "L’air qui passe par le nez",
          "La vibration des cordes vocales",
          "Un bruit de frottement"
        ],
        "answer": 1,
        "hint": "Voisement, comme voix.",
        "explanationRight": "Exact ! Les voyelles sont sonores : les cordes vocales vibrent.",
        "explanationWrong": "Le frottement concerne les consonnes constrictives. Le voisement, c’est la vibration des cordes vocales.",
        "testTip": "Voisement = cordes vocales."
      },
      {
        "type": "ardoise",
        "natureId": "voyelles",
        "title": "Exercice sur ardoise — Voyelles",
        "prompt": "Écris de mémoire, en 3 points : 1) les 6 voyelles écrites ; 2) le nombre de phonèmes vocaliques oraux, nasaux et au total ; 3) un mot contenant une voyelle nasale, en précisant par où passe l’air.",
        "checklist": [
          "6 voyelles écrites : a, e, i, o, u, y",
          "16 phonèmes vocaliques : 12 oraux + 4 nasaux",
          "Voyelle nasale : « enfant » (l’air passe aussi par le nez)"
        ],
        "tip": "Écrites d’un côté, phonèmes de l’autre : 12 + 4 = 16."
      }
    ]
  },
  {
    "id": 3,
    "title": "Les consonnes",
    "subtitle": "Occlusives, constrictives, sourdes et sonores",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 3",
        "title": "Les consonnes : l’air est toujours entravé",
        "body": "L’essentiel : une consonne ne forme pas une syllabe à elle seule, car l’air y est toujours entravé.\n\nPremière distinction : comment l’air est entravé.\n• OCCLUSIVE : l’air est bloqué derrière un obstacle.\n→ Exemples : le « p » de « papa », mais aussi b, t, d, k, g.\n• CONSTRICTIVE : l’air est seulement gêné, avec un bruit de frottement.\n→ Exemples : le « s » de « sac », mais aussi f, z et le « ch » de « chaussure ».\n\nDeuxième distinction : les cordes vocales vibrent-elles ?\n• SOURDE : elles ne vibrent pas (p, s, t, k).\n• SONORE, ou voisée : elles vibrent (b, z, d, g).\n\n• Chez les élèves, les erreurs viennent souvent d’une confusion sourde / sonore, ou du lieu d’articulation (lèvres, dents, palais) : « saussure » pour chaussure, « bouzer » pour pousser.\n\nÀ retenir : air bloqué = occlusive ; air gêné = constrictive ; vibration = sonore.",
        "tip": "Paires à retenir : [p]/[b], [t]/[d], [k]/[g], [s]/[z], [f]/[v]."
      },
      {
        "type": "qcm",
        "natureId": "consonnes",
        "prompt": "Une consonne occlusive, c’est quand l’air est...",
        "options": [
          "Libre",
          "Bloqué",
          "Seulement gêné"
        ],
        "answer": 1,
        "hint": "Occlusive, comme fermer.",
        "explanationRight": "Exact ! Air bloqué : [p], [b], [t], [d], [k], [g].",
        "explanationWrong": "Libre = voyelle, gêné = constrictive. Occlusive = air bloqué.",
        "testTip": "Occlusive = bloqué."
      },
      {
        "type": "qcm",
        "natureId": "consonnes",
        "prompt": "[s] dans « sac » est une consonne...",
        "options": [
          "Occlusive sourde",
          "Constrictive sourde",
          "Constrictive sonore"
        ],
        "answer": 1,
        "hint": "Frottement, sans vibration.",
        "explanationRight": "Exact ! [s] : air gêné (constrictive) et cordes vocales immobiles (sourde).",
        "explanationWrong": "[s] frotte sans vibrer : constrictive sourde. Sa sonore est [z].",
        "testTip": "[s] sourde, [z] sonore."
      },
      {
        "type": "clickword",
        "natureId": "consonnes",
        "prompt": "Clique sur la consonne sonore :",
        "tokens": [
          "[p]",
          "[t]",
          "[b]",
          "[k]"
        ],
        "correctIndex": 2,
        "hint": "Celle qui fait vibrer les cordes vocales.",
        "explanationRight": "Bien vu ! [b] est sonore, les autres sont sourdes.",
        "explanationWrong": "[p], [t] et [k] sont sourdes. [b], paire sonore de [p], fait vibrer les cordes vocales.",
        "testTip": "[b] vibre, [p] non."
      },
      {
        "type": "duel",
        "natureId": "consonnes",
        "word": "[z] / [s]",
        "sentenceA": "Il faut bouzer la valise.",
        "sentenceB": "Il faut pousser la valise.",
        "prompt": "Dans quelle phrase l’erreur est-elle une confusion sourde/sonore ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "[z] sonore à la place de [s] sourde.",
        "explanationRight": "Exact ! « Bouzer » : [b] pour [p] et [z] pour [s], confusions de voisement.",
        "explanationWrong": "La phrase B est correcte. L’erreur de voisement est dans « bouzer », phrase A.",
        "testTip": "Sourde/sonore = voisement."
      },
      {
        "type": "axes",
        "natureId": "consonnes",
        "sentence": "Papa et sa valise.",
        "prompt": "Pour chaque consonne, sourde ou sonore ?",
        "axes": [
          {
            "label": "Papa : [p]",
            "options": [
              "Sourde",
              "Sonore"
            ],
            "answer": 0
          },
          {
            "label": "Valise : [z]",
            "options": [
              "Sourde",
              "Sonore"
            ],
            "answer": 1
          }
        ],
        "hint": "Main sur la gorge : [z] vibre.",
        "explanationRight": "Parfait ! [p] sourde, [z] sonore.",
        "explanationWrong": "[p] ne fait pas vibrer les cordes vocales, [z] si.",
        "testTip": "[p] sourde, [z] sonore."
      },
      {
        "type": "qcm",
        "natureId": "consonnes",
        "prompt": "« Maicresse » pour maîtresse : l’erreur porte sur...",
        "options": [
          "Le voisement",
          "Le lieu d’articulation",
          "La voyelle nasale"
        ],
        "answer": 1,
        "hint": "[k] vélaire à la place de [t] dentale.",
        "explanationRight": "Exact ! [k] (arrière du palais) remplace [t] (dents) : lieu d’articulation.",
        "explanationWrong": "[k] et [t] sont toutes deux sourdes occlusives : ce qui change, c’est le lieu d’articulation.",
        "testTip": "[k] vélaire, [t] dentale."
      },
      {
        "type": "ardoise",
        "natureId": "consonnes",
        "title": "Exercice sur ardoise — Consonnes",
        "prompt": "Écris de mémoire, en 3 points : 1) la différence entre consonne sourde et consonne sonore ; 2) la définition d’une occlusive, avec un mot-exemple ; 3) la définition d’une constrictive, avec un mot-exemple.",
        "checklist": [
          "Sourde : cordes vocales immobiles ; sonore : elles vibrent",
          "Occlusive : air bloqué (ex. le « p » de « papa »)",
          "Constrictive : air seulement gêné, frottement (ex. le « s » de « sac »)"
        ],
        "tip": "Main sur la gorge : si ça vibre, c’est sonore. Aucun symbole à écrire."
      }
    ]
  },
  {
    "id": 4,
    "title": "Les semi-consonnes",
    "subtitle": "[j] paille, [w] poire, [ɥ] huile",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 4",
        "title": "Les trois semi-consonnes : paille, poire, huile",
        "body": "L’essentiel : une semi-consonne est entre la voyelle et la consonne, et elle accompagne toujours une voyelle.\n\n• SEMI-CONSONNE : son de transition.\n→ Sonore comme une voyelle, mais avec un frottement comme une consonne.\n→ Principalement devant une voyelle autre que le e caduc.\n• YOD [j], le son de « paille » : il s’écrit i (pied), y (yeux), il (œil) ou ill (oreille, fille).\n• OUÉ [w], le son de « poire » : il s’écrit ou.\n→ Aussi oi devant le son « a » (trois) et oin devant une voyelle nasale (moins, groin).\n• UÉ [ɥ], le son de « huile » : il s’écrit toujours u, jamais en position finale.\n→ Exemples : huile, lui, fuite.\n• PIÈGE : après deux consonnes de la même syllabe, ce n’est plus une semi-consonne, mais la voyelle.\n→ Exemples : plier, ébloui, cruelle.\n\nÀ retenir : paille, poire, huile — et le piège après deux consonnes.",
        "tip": "[j] paille, [w] poire, [ɥ] huile."
      },
      {
        "type": "qcm",
        "natureId": "semi_consonnes",
        "prompt": "Dans « paille », on entend la semi-consonne...",
        "options": [
          "[w]",
          "[j]",
          "[ɥ]"
        ],
        "answer": 1,
        "hint": "Paille, comme fille, oreille.",
        "explanationRight": "Exact ! [j], le yod, graphie ill ici.",
        "explanationWrong": "[w] c’est poire, [ɥ] c’est huile. Paille contient [j].",
        "testTip": "[j] paille."
      },
      {
        "type": "qcm",
        "natureId": "semi_consonnes",
        "prompt": "Dans « poire », on entend la semi-consonne...",
        "options": [
          "[j]",
          "[ɥ]",
          "[w]"
        ],
        "answer": 2,
        "hint": "Poire, trois, moins.",
        "explanationRight": "Exact ! [w], le oué, écrit oi devant [a].",
        "explanationWrong": "[j] c’est paille, [ɥ] c’est huile. Poire contient [w].",
        "testTip": "[w] poire."
      },
      {
        "type": "clickword",
        "natureId": "semi_consonnes",
        "prompt": "Clique sur le mot qui contient [ɥ] :",
        "tokens": [
          "huile",
          "paille",
          "poire",
          "fille"
        ],
        "correctIndex": 0,
        "hint": "Le ué, écrit u.",
        "explanationRight": "Bien vu ! « Huile » commence par [ɥ].",
        "explanationWrong": "Paille et fille contiennent [j], poire contient [w]. Huile contient [ɥ].",
        "testTip": "[ɥ] huile."
      },
      {
        "type": "duel",
        "natureId": "semi_consonnes",
        "word": "[j] / [i]",
        "sentenceA": "Il va plier le papier.",
        "sentenceB": "Le pied est sur la table.",
        "prompt": "Dans quelle phrase entend-on la semi-consonne [j] ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Après deux consonnes, i devient voyelle [i].",
        "explanationRight": "Exact ! « Pied » contient [j]. Dans « plier » [plije], après pl-, c’est la voyelle [i].",
        "explanationWrong": "Dans « plier », i après deux consonnes vaut [i]. La semi-consonne [j] est dans « pied », phrase B.",
        "testTip": "Après 2 consonnes : voyelle."
      },
      {
        "type": "axes",
        "natureId": "semi_consonnes",
        "sentence": "Trois huiles et une oreille.",
        "prompt": "Pour chaque mot, quelle semi-consonne ?",
        "axes": [
          {
            "label": "Trois",
            "options": [
              "[w]",
              "[j]"
            ],
            "answer": 0
          },
          {
            "label": "Huile",
            "options": [
              "[ɥ]",
              "[w]"
            ],
            "answer": 0
          },
          {
            "label": "Oreille",
            "options": [
              "[j]",
              "[ɥ]"
            ],
            "answer": 0
          }
        ],
        "hint": "[w] poire, [ɥ] huile, [j] paille.",
        "explanationRight": "Parfait ! Trois [w], huile [ɥ], oreille [j].",
        "explanationWrong": "Trois contient [w], huile [ɥ] et oreille [j].",
        "testTip": "[j] [w] [ɥ] : paille, poire, huile."
      },
      {
        "type": "qcm",
        "natureId": "semi_consonnes",
        "prompt": "La semi-consonne [ɥ] s’écrit...",
        "options": [
          "Toujours u",
          "ou ou oi",
          "ill"
        ],
        "answer": 0,
        "hint": "Huile, lui, fuite.",
        "explanationRight": "Exact ! Toujours u, et jamais en position finale.",
        "explanationWrong": "Ou/oi c’est [w], ill c’est [j]. [ɥ] s’écrit toujours u.",
        "testTip": "[ɥ] = toujours u."
      },
      {
        "type": "ardoise",
        "natureId": "semi_consonnes",
        "title": "Exercice sur ardoise — Semi-consonnes",
        "prompt": "Écris de mémoire, en 4 points : 1) le yod : un mot-exemple et ses graphies ; 2) le oué : un mot-exemple et ses graphies ; 3) le ué : un mot-exemple et sa graphie ; 4) le piège après deux consonnes, avec un exemple.",
        "checklist": [
          "Yod : « paille » (graphies i, y, il, ill)",
          "Oué : « poire » (graphie ou ; aussi oi, oin)",
          "Ué : « huile » (toujours u)",
          "Après 2 consonnes : ce n’est plus une semi-consonne, mais la voyelle (plier, cruelle)"
        ],
        "tip": "Pars des mots — paille, poire, huile — pas des symboles."
      }
    ]
  },
  {
    "id": 5,
    "title": "La syllabe",
    "subtitle": "Attaque, rime, coda ; ouverte ou fermée",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "La syllabe : attaque, noyau, coda",
        "body": "L’essentiel : chaque syllabe contient une seule voyelle ; on la repère, puis on regarde ce qui est avant et après.\n\n• SYLLABE : groupe de sons prononcé en une seule émission de voix.\n→ Obligatoirement une seule voyelle.\n• Exemple, « crabe » (une syllabe) :\n→ ATTAQUE : les consonnes avant la voyelle, ici « cr ».\n→ NOYAU : la voyelle, ici « a ».\n→ CODA : les consonnes après la voyelle, ici « b ».\n→ RIME = noyau + coda.\n• OUVERTE : elle finit par une voyelle prononcée.\n→ Exemples : « gi » et « go » dans gigot.\n• FERMÉE : elle finit par une consonne prononcée.\n→ Exemples : « for » et « tune » dans infortune.\n• À l’écrit et à l’oral, le compte peut différer :\n→ Syllabes GRAPHIQUES (à l’écrit) : « écriture » = 4 (é-cri-tu-re).\n→ Syllabes PHONIQUES (à l’oral) : « écriture » = 3.\n→ « père » = 2 graphiques, mais 1 phonique.\n\nÀ retenir : attaque avant la voyelle, noyau = la voyelle, coda après ; ouverte = finit par une voyelle.",
        "tip": "Attaque + noyau + coda. Ouverte = finit par une voyelle."
      },
      {
        "type": "qcm",
        "natureId": "syllabe",
        "prompt": "Dans [kʁab], l’attaque est...",
        "options": [
          "[kʁ]",
          "[a]",
          "[b]"
        ],
        "answer": 0,
        "hint": "Les consonnes avant la voyelle.",
        "explanationRight": "Exact ! Attaque [kʁ], noyau [a], coda [b].",
        "explanationWrong": "[a] est le noyau et [b] la coda. L’attaque, ce sont les consonnes initiales [kʁ].",
        "testTip": "Attaque = avant la voyelle."
      },
      {
        "type": "qcm",
        "natureId": "syllabe",
        "prompt": "Combien de syllabes phoniques dans « écriture » [e-kʁi-tyʁ] ?",
        "options": [
          "4",
          "3",
          "2"
        ],
        "answer": 1,
        "hint": "Le e final ne se prononce pas.",
        "explanationRight": "Exact ! 4 syllabes graphiques, 3 phoniques.",
        "explanationWrong": "À l’écrit é-cri-tu-re = 4, mais à l’oral [e-kʁi-tyʁ] = 3.",
        "testTip": "Graphique ≠ phonique."
      },
      {
        "type": "clickword",
        "natureId": "syllabe",
        "prompt": "Clique sur la syllabe fermée :",
        "tokens": [
          "[ʒi]",
          "[go]",
          "[fɔʁ]",
          "[e]"
        ],
        "correctIndex": 2,
        "hint": "Celle qui finit par une consonne prononcée.",
        "explanationRight": "Bien vu ! [fɔʁ] finit par [ʁ] : fermée.",
        "explanationWrong": "[ʒi], [go] et [e] finissent par une voyelle : ouvertes. [fɔʁ] est fermée.",
        "testTip": "Fermée = consonne finale."
      },
      {
        "type": "duel",
        "natureId": "syllabe",
        "word": "père / gigot",
        "sentenceA": "Le père arrive.",
        "sentenceB": "Le gigot est cuit.",
        "prompt": "Dans quelle phrase le mot visé a-t-il plus de syllabes graphiques que phoniques ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Père : 2 graphiques, 1 phonique.",
        "explanationRight": "Exact ! « Père » : pè-re à l’écrit, [pɛʁ] à l’oral. « Gigot » : 2 et 2.",
        "explanationWrong": "Gigot a 2 syllabes graphiques et 2 phoniques. C’est « père » qui en perd une à l’oral, phrase A.",
        "testTip": "E final muet = syllabe en moins."
      },
      {
        "type": "axes",
        "natureId": "syllabe",
        "sentence": "Infortune : [ɛ̃-fɔʁ-tyn].",
        "prompt": "Pour chaque syllabe, ouverte ou fermée ?",
        "axes": [
          {
            "label": "[ɛ̃]",
            "options": [
              "Ouverte",
              "Fermée"
            ],
            "answer": 0
          },
          {
            "label": "[fɔʁ]",
            "options": [
              "Ouverte",
              "Fermée"
            ],
            "answer": 1
          },
          {
            "label": "[tyn]",
            "options": [
              "Ouverte",
              "Fermée"
            ],
            "answer": 1
          }
        ],
        "hint": "Voyelle finale = ouverte.",
        "explanationRight": "Parfait ! [ɛ̃] ouverte, [fɔʁ] et [tyn] fermées.",
        "explanationWrong": "[ɛ̃] finit par une voyelle : ouverte. [fɔʁ] et [tyn] finissent par une consonne : fermées.",
        "testTip": "Ouverte = voyelle finale."
      },
      {
        "type": "qcm",
        "natureId": "syllabe",
        "prompt": "Dans [mɑ̃k] « manque », la coda est...",
        "options": [
          "[m]",
          "[ɑ̃]",
          "[k]"
        ],
        "answer": 2,
        "hint": "La consonne après la voyelle.",
        "explanationRight": "Exact ! Attaque [m], noyau [ɑ̃], coda [k].",
        "explanationWrong": "[m] est l’attaque, [ɑ̃] le noyau. La coda, après la voyelle, est [k].",
        "testTip": "Coda = après la voyelle."
      },
      {
        "type": "ardoise",
        "natureId": "syllabe",
        "title": "Exercice sur ardoise — Syllabes",
        "prompt": "Écris de mémoire, en 3 points : 1) dans « crabe », l’attaque, le noyau et la coda ; 2) pour « écriture », le nombre de syllabes graphiques (avec le découpage) et le nombre de syllabes phoniques ; 3) la différence entre syllabe ouverte et syllabe fermée.",
        "checklist": [
          "« crabe » : attaque « cr », noyau « a », coda « b » (rime = a + b)",
          "« écriture » : 4 syllabes graphiques (é-cri-tu-re), 3 phoniques",
          "Ouverte : finit par une voyelle prononcée ; fermée : par une consonne prononcée"
        ],
        "tip": "Repère d’abord la voyelle : attaque avant, coda après."
      }
    ]
  },
  {
    "id": 6,
    "title": "E caduc, graphies, erreurs",
    "subtitle": "Le décalage entre oral et écrit",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 6",
        "title": "E caduc et graphies d’un phonème",
        "body": "L’essentiel : le e caduc s’écrit souvent mais se prononce peu, et un même son peut s’écrire de plusieurs façons.\n\n• E CADUC (instable, sourd ou muet) : voyelle la plus écrite, la moins prononcée, jamais accentuée.\n→ Sa prononciation dépend du niveau de langue, de l’accent régional et de la diction.\n• En FINALE de mot : il chute (robe), sauf dans « le » et « ce ».\n• Au MILIEU de mot :\n→ Obligatoire après plus d’une consonne prononcée (justement).\n→ Superflu après une seule consonne : sam(e)di, un ch(e)val.\n• Au DÉBUT de mot : les deux sont possibles (demander).\n→ Mais obligatoire après 2 consonnes, et dans « que » et « dehors ».\n• Un même son, plusieurs graphies : le son « k » s’écrit qu (qui), c (cacher), k (koala), ch (chorale), q (cinq).\n• Inversement, une lettre peut valoir plusieurs sons : s vaut le son de « sac », mais celui de « vase » entre deux voyelles.\n• L’élève écrit ce qu’il entend : « vorêt » pour forêt révèle une confusion entre f et v.\n\nÀ retenir : e caduc final = il chute ; un phonème, plusieurs graphies.",
        "tip": "E caduc final : il chute. Un phonème, plusieurs graphies."
      },
      {
        "type": "qcm",
        "natureId": "e_caduc",
        "prompt": "Dans « robe » [ʁɔb], le e final...",
        "options": [
          "Se prononce",
          "Chute",
          "Devient [a]"
        ],
        "answer": 1,
        "hint": "Finale de mot.",
        "explanationRight": "Exact ! En finale, le e caduc chute : robe [ʁɔb].",
        "explanationWrong": "En finale de mot, le e caduc ne se prononce pas, sauf « le » et « ce ».",
        "testTip": "E final : chute."
      },
      {
        "type": "qcm",
        "natureId": "e_caduc",
        "prompt": "Lequel de ces mots écrit [k] avec « ch » ?",
        "options": [
          "Cacher",
          "Chorale",
          "Koala"
        ],
        "answer": 1,
        "hint": "Chorale se prononce [kɔʁal].",
        "explanationRight": "Exact ! Chorale : ch vaut [k], comme qu, c, k, q ailleurs.",
        "explanationWrong": "Cacher écrit [k] avec c, koala avec k. Chorale l’écrit avec ch.",
        "testTip": "[k] : qu, c, k, ch, q."
      },
      {
        "type": "clickword",
        "natureId": "e_caduc",
        "prompt": "Clique sur le mot où le e caduc peut tomber :",
        "tokens": [
          "justement",
          "samedi",
          "dehors",
          "que"
        ],
        "correctIndex": 1,
        "hint": "Après une seule consonne prononcée.",
        "explanationRight": "Bien vu ! Sam(e)di : après une seule consonne, le e peut tomber.",
        "explanationWrong": "Justement, dehors et que gardent leur e. Dans samedi, après une seule consonne, il peut chuter.",
        "testTip": "Une consonne : e superflu."
      },
      {
        "type": "duel",
        "natureId": "e_caduc",
        "word": "[f] / [v]",
        "sentenceA": "Il y a beaucoup d’arbres dans la vorêt.",
        "sentenceB": "Il y a beaucoup d’arbres dans la forêt.",
        "prompt": "Dans quelle phrase l’erreur révèle-t-elle une confusion sourde/sonore ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "[v] sonore à la place de [f] sourde.",
        "explanationRight": "Exact ! « Vorêt » : l’élève a transcrit [v] au lieu de [f], confusion de voisement.",
        "explanationWrong": "La phrase B est correcte. L’erreur [v] pour [f] est dans la phrase A.",
        "testTip": "L’élève écrit ce qu’il entend."
      },
      {
        "type": "axes",
        "natureId": "e_caduc",
        "sentence": "Champignon, château, veaux.",
        "prompt": "Pour chaque mot, combien de phonèmes ?",
        "axes": [
          {
            "label": "Champignon [ʃɑ̃piɲɔ̃]",
            "options": [
              "6",
              "10"
            ],
            "answer": 0
          },
          {
            "label": "Château [ʃɑto]",
            "options": [
              "4",
              "7"
            ],
            "answer": 0
          },
          {
            "label": "Veaux [vo]",
            "options": [
              "2",
              "5"
            ],
            "answer": 0
          }
        ],
        "hint": "Compte les sons, pas les lettres.",
        "explanationRight": "Parfait ! 6, 4 et 2 phonèmes, bien moins que les lettres.",
        "explanationWrong": "Champignon 10 lettres / 6 phonèmes, château 7 / 4, veaux 5 / 2.",
        "testTip": "Phonèmes < lettres, souvent."
      },
      {
        "type": "qcm",
        "natureId": "e_caduc",
        "prompt": "Dans « femme », le e se prononce comme...",
        "options": [
          "Le e de « père »",
          "Le a de « patte »",
          "Le e muet de « robe »"
        ],
        "answer": 1,
        "hint": "Piège classique du e caduc.",
        "explanationRight": "Exact ! Dans femme, le e se prononce comme un a.",
        "explanationWrong": "Piège classique : femme se prononce comme « fame ».",
        "testTip": "Femme se prononce comme fame."
      },
      {
        "type": "ardoise",
        "natureId": "e_caduc",
        "title": "Exercice sur ardoise — Bilan phonologie",
        "prompt": "Écris de mémoire, en 3 points : 1) la règle du e caduc en finale de mot, avec ses exceptions ; 2) les cinq graphies du son « k », avec un exemple de chacune ; 3) la différence de prononciation du s dans « sac » et dans « vase ».",
        "checklist": [
          "E caduc final : il chute (robe), sauf dans « le » et « ce »",
          "Son « k » : qu (qui), c (cacher), k (koala), ch (chorale), q (cinq)",
          "s : son de « sac » au début ; son de « vase » entre deux voyelles"
        ],
        "tip": "Finale d’abord, puis un son / plusieurs graphies, puis l’inverse."
      }
    ]
  }
];

const EXAM_BANK_L2 = [
  {
    "natureId": "phoneme",
    "sentence": "Le sac est là.",
    "target": "sac",
    "prompt": "« Sac » et « lac » diffèrent par...",
    "options": [
      "Une lettre seulement",
      "Un seul phonème",
      "Une syllabe",
      "Deux phonèmes"
    ],
    "answer": 1,
    "hint": "Plus petite unité qui différencie.",
    "expRight": "Un seul phonème : /s/ contre /l/.",
    "expWrong": "Ce qui différencie les deux mots, c’est un phonème.",
    "testTip": "sac / lac."
  },
  {
    "natureId": "phoneme",
    "sentence": "Un chapeau rouge.",
    "target": "chapeau",
    "prompt": "Combien de phonèmes dans « chapeau » ?",
    "options": [
      "7",
      "4",
      "5",
      "6"
    ],
    "answer": 1,
    "hint": "/ʃapo/.",
    "expRight": "4 phonèmes : /ʃ/ /a/ /p/ /o/, pour 7 lettres.",
    "expWrong": "7 lettres, mais 4 phonèmes.",
    "testTip": "Lettres ≠ phonèmes."
  },
  {
    "natureId": "phoneme",
    "sentence": "Elle lit un livre.",
    "target": "lit",
    "prompt": "L’API transcrit...",
    "options": [
      "Les lettres",
      "Chaque son par un signe unique",
      "Les syllabes graphiques",
      "Les rimes"
    ],
    "answer": 1,
    "hint": "Un son, un signe.",
    "expRight": "Chaque son par un signe unique, quelle que soit la graphie.",
    "expWrong": "L’API note les sons, pas les lettres.",
    "testTip": "API : un son = un signe."
  },
  {
    "natureId": "voyelles",
    "sentence": "Un enfant sage.",
    "target": "enfant",
    "prompt": "Dans « enfant », [ɑ̃] est une voyelle...",
    "options": [
      "Orale",
      "Nasale",
      "Écrite",
      "Semi-consonne"
    ],
    "answer": 1,
    "hint": "Air aussi par le nez.",
    "expRight": "[ɑ̃] est une des 4 voyelles nasales.",
    "expWrong": "Nasale : l’air passe aussi par le nez.",
    "testTip": "[ɑ̃] nasale."
  },
  {
    "natureId": "voyelles",
    "sentence": "Six voyelles écrites, mais combien de sons de voyelles ?",
    "target": "",
    "prompt": "Combien de phonèmes vocaliques ?",
    "options": [
      "6",
      "12",
      "16",
      "20"
    ],
    "answer": 2,
    "hint": "12 oraux + 4 nasaux.",
    "expRight": "16 phonèmes vocaliques : 12 oraux et 4 nasaux.",
    "expWrong": "6 voyelles écrites, 16 phonèmes vocaliques.",
    "testTip": "12 + 4 = 16."
  },
  {
    "natureId": "consonnes",
    "sentence": "Papa arrive.",
    "target": "Papa",
    "prompt": "[p] est une consonne...",
    "options": [
      "Occlusive sourde",
      "Constrictive sonore",
      "Semi-consonne",
      "Occlusive sonore"
    ],
    "answer": 0,
    "hint": "Air bloqué, sans vibration.",
    "expRight": "[p] : occlusive (air bloqué) et sourde.",
    "expWrong": "[p] bloque l’air sans faire vibrer les cordes vocales.",
    "testTip": "[p] occlusive sourde."
  },
  {
    "natureId": "consonnes",
    "sentence": "La valise est lourde.",
    "target": "valise",
    "prompt": "Dans « valise », s se prononce...",
    "options": [
      "[s]",
      "[z]",
      "[ʃ]",
      "[s] entre voyelles"
    ],
    "answer": 1,
    "hint": "Entre deux voyelles.",
    "expRight": "[valiz] : s entre voyelles vaut [z].",
    "expWrong": "Entre deux voyelles, s vaut [z].",
    "testTip": "s entre voyelles = [z]."
  },
  {
    "natureId": "consonnes",
    "sentence": "Il faut pousser.",
    "target": "pousser",
    "prompt": "[s] et [z] diffèrent par...",
    "options": [
      "Le lieu",
      "Le voisement",
      "Le mode",
      "La nasalité"
    ],
    "answer": 1,
    "hint": "Sourde contre sonore.",
    "expRight": "[s] sourde, [z] sonore : le voisement.",
    "expWrong": "Même lieu, même mode : seul le voisement change.",
    "testTip": "[s]/[z] : voisement."
  },
  {
    "natureId": "semi_consonnes",
    "sentence": "Une paille jaune.",
    "target": "paille",
    "prompt": "Dans « paille », on entend...",
    "options": [
      "[w]",
      "[j]",
      "[ɥ]",
      "[a]"
    ],
    "answer": 1,
    "hint": "Yod.",
    "expRight": "[j], écrit ill.",
    "expWrong": "Paille contient [j], comme fille et oreille.",
    "testTip": "[j] paille."
  },
  {
    "natureId": "semi_consonnes",
    "sentence": "Une poire mûre.",
    "target": "poire",
    "prompt": "Dans « poire », on entend...",
    "options": [
      "[j]",
      "[w]",
      "[ɥ]",
      "[o]"
    ],
    "answer": 1,
    "hint": "Oué.",
    "expRight": "[w], écrit oi devant [a].",
    "expWrong": "Poire contient [w], comme trois.",
    "testTip": "[w] poire."
  },
  {
    "natureId": "semi_consonnes",
    "sentence": "Une huile fine.",
    "target": "huile",
    "prompt": "Dans « huile », on entend...",
    "options": [
      "[ɥ]",
      "[w]",
      "[j]",
      "[y]"
    ],
    "answer": 0,
    "hint": "Ué.",
    "expRight": "[ɥ], toujours écrit u.",
    "expWrong": "Huile commence par [ɥ].",
    "testTip": "[ɥ] huile."
  },
  {
    "natureId": "syllabe",
    "sentence": "Le crabe avance.",
    "target": "crabe",
    "prompt": "Dans [kʁab], [kʁ] est...",
    "options": [
      "La coda",
      "L’attaque",
      "Le noyau",
      "La rime"
    ],
    "answer": 1,
    "hint": "Consonnes initiales.",
    "expRight": "[kʁ] est l’attaque, [a] le noyau, [b] la coda.",
    "expWrong": "L’attaque précède la voyelle.",
    "testTip": "Attaque avant voyelle."
  },
  {
    "natureId": "syllabe",
    "sentence": "Une écriture lisible.",
    "target": "écriture",
    "prompt": "Combien de syllabes phoniques dans « écriture » ?",
    "options": [
      "4",
      "3",
      "2",
      "5"
    ],
    "answer": 1,
    "hint": "[e-kʁi-tyʁ].",
    "expRight": "3 phoniques, contre 4 graphiques.",
    "expWrong": "Le e final ne se prononce pas : 3 syllabes phoniques.",
    "testTip": "Graphique ≠ phonique."
  },
  {
    "natureId": "syllabe",
    "sentence": "Le gigot est cuit.",
    "target": "gigot",
    "prompt": "Dans « gigot » [ʒi-go], les syllabes sont...",
    "options": [
      "Fermées",
      "Ouvertes",
      "Une de chaque",
      "Fermées puis ouvertes"
    ],
    "answer": 1,
    "hint": "Finissent par une voyelle.",
    "expRight": "[ʒi] et [go] finissent par une voyelle : ouvertes.",
    "expWrong": "Voyelle finale = syllabe ouverte.",
    "testTip": "Ouverte = voyelle finale."
  },
  {
    "natureId": "syllabe",
    "sentence": "Une infortune rare.",
    "target": "infortune",
    "prompt": "Combien de syllabes phoniques dans « infortune » ?",
    "options": [
      "4",
      "3",
      "2",
      "5"
    ],
    "answer": 1,
    "hint": "[ɛ̃-fɔʁ-tyn].",
    "expRight": "3 phoniques, contre 4 graphiques.",
    "expWrong": "In-for-tu-ne à l’écrit, [ɛ̃-fɔʁ-tyn] à l’oral.",
    "testTip": "E final muet."
  },
  {
    "natureId": "e_caduc",
    "sentence": "Une robe rouge.",
    "target": "robe",
    "prompt": "Dans « robe » [ʁɔb], le e final...",
    "options": [
      "Se prononce",
      "Chute",
      "Vaut [a]",
      "Vaut [ə]"
    ],
    "answer": 1,
    "hint": "Finale de mot.",
    "expRight": "En finale, le e caduc chute.",
    "expWrong": "Robe se prononce [ʁɔb], sans le e.",
    "testTip": "E final : chute."
  },
  {
    "natureId": "e_caduc",
    "sentence": "La chorale chante.",
    "target": "chorale",
    "prompt": "Dans « chorale », ch vaut...",
    "options": [
      "[ʃ]",
      "[k]",
      "[s]",
      "[ʒ]"
    ],
    "answer": 1,
    "hint": "[kɔʁal].",
    "expRight": "Ch vaut [k] dans chorale.",
    "expWrong": "Une des graphies de [k] : ch.",
    "testTip": "[k] : qu, c, k, ch, q."
  },
  {
    "natureId": "e_caduc",
    "sentence": "Une femme arrive.",
    "target": "femme",
    "prompt": "Dans « femme », le e se prononce comme...",
    "options": [
      "Le e de « père »",
      "Le a de « patte »",
      "Le e muet de « robe »",
      "Le eu de « jeune »"
    ],
    "answer": 1,
    "hint": "Piège classique.",
    "expRight": "Dans femme, le e se prononce comme un a.",
    "expWrong": "Femme se prononce comme fame.",
    "testTip": "Femme comme fame."
  },
  {
    "natureId": "phoneme",
    "sentence": "Un champignon frais.",
    "target": "champignon",
    "prompt": "Combien de phonèmes dans « champignon » ?",
    "options": [
      "10",
      "6",
      "8",
      "7"
    ],
    "answer": 1,
    "hint": "[ʃɑ̃piɲɔ̃].",
    "expRight": "6 phonèmes pour 10 lettres.",
    "expWrong": "[ʃɑ̃piɲɔ̃] : 6 phonèmes.",
    "testTip": "Phonèmes < lettres."
  },
  {
    "natureId": "consonnes",
    "sentence": "Saussure pour chaussure.",
    "target": "Saussure",
    "prompt": "Cette erreur d’élève porte sur...",
    "options": [
      "Le voisement",
      "Le lieu d’articulation",
      "La nasale",
      "La nasalité"
    ],
    "answer": 1,
    "hint": "[s] alvéolaire, [ʃ] post-alvéolaire.",
    "expRight": "Le lieu d’articulation : [s] au lieu de [ʃ].",
    "expWrong": "Les deux sont sourdes constrictives : c’est le lieu qui change.",
    "testTip": "Lieu d’articulation."
  }
];

const EXAM_BANK_L2_S2 = [
  {
    "natureId": "phoneme",
    "sentence": "Un château fort.",
    "target": "château",
    "prompt": "Combien de phonèmes dans « château » ?",
    "options": [
      "7",
      "4",
      "5",
      "6"
    ],
    "answer": 1,
    "hint": "[ʃɑto].",
    "expRight": "4 phonèmes pour 7 lettres.",
    "expWrong": "[ʃɑto] : 4 phonèmes.",
    "testTip": "Lettres ≠ phonèmes."
  },
  {
    "natureId": "voyelles",
    "sentence": "Un bon vin.",
    "target": "bon",
    "prompt": "Dans « bon », [ɔ̃] est une voyelle...",
    "options": [
      "Orale",
      "Nasale",
      "Écrite",
      "Semi-consonne"
    ],
    "answer": 1,
    "hint": "Air aussi par le nez.",
    "expRight": "[ɔ̃] est une voyelle nasale.",
    "expWrong": "Nasale : air par la bouche et le nez.",
    "testTip": "[ɔ̃] nasale."
  },
  {
    "natureId": "consonnes",
    "sentence": "Un fusil ancien.",
    "target": "fusil",
    "prompt": "Dans « fusil », quelles lettres sont muettes ou trompeuses ?",
    "options": [
      "Le s se prononce z et le l final est muet",
      "Le u se prononce ou",
      "Le f est muet",
      "Toutes les lettres se prononcent"
    ],
    "answer": 0,
    "hint": "Le l final est muet.",
    "expRight": "Fusil : s vaut z, l final muet.",
    "expWrong": "Fusil se prononce « fuzi ».",
    "testTip": "L final muet."
  },
  {
    "natureId": "semi_consonnes",
    "sentence": "Le pied gauche.",
    "target": "pied",
    "prompt": "Dans « pied », on entend...",
    "options": [
      "[j]",
      "[i]",
      "[w]",
      "[ɥ]"
    ],
    "answer": 0,
    "hint": "Yod après une consonne.",
    "expRight": "[pje] : semi-consonne [j].",
    "expWrong": "Après une seule consonne, i vaut [j].",
    "testTip": "[j] pied."
  },
  {
    "natureId": "semi_consonnes",
    "sentence": "Plier le papier.",
    "target": "Plier",
    "prompt": "Dans « plier » [plije], i vaut...",
    "options": [
      "[j]",
      "[i]",
      "[ɥ]",
      "[w]"
    ],
    "answer": 1,
    "hint": "Après deux consonnes.",
    "expRight": "Après pl-, c’est la voyelle [i].",
    "expWrong": "Deux consonnes avant : voyelle, pas semi-consonne.",
    "testTip": "Après 2 consonnes : voyelle."
  },
  {
    "natureId": "syllabe",
    "sentence": "Un manque de temps.",
    "target": "manque",
    "prompt": "Dans [mɑ̃k], la coda est...",
    "options": [
      "[m]",
      "[ɑ̃]",
      "[k]",
      "La rime"
    ],
    "answer": 2,
    "hint": "Après la voyelle.",
    "expRight": "Attaque [m], noyau [ɑ̃], coda [k].",
    "expWrong": "La coda suit la voyelle.",
    "testTip": "Coda après voyelle."
  },
  {
    "natureId": "syllabe",
    "sentence": "Le père arrive.",
    "target": "père",
    "prompt": "Combien de syllabes phoniques dans « père » ?",
    "options": [
      "2",
      "1",
      "3",
      "4"
    ],
    "answer": 1,
    "hint": "[pɛʁ].",
    "expRight": "1 phonique, contre 2 graphiques.",
    "expWrong": "Pè-re à l’écrit, [pɛʁ] à l’oral.",
    "testTip": "E final muet."
  },
  {
    "natureId": "e_caduc",
    "sentence": "Samedi matin.",
    "target": "Samedi",
    "prompt": "Dans « samedi », le e...",
    "options": [
      "Doit se prononcer",
      "Peut tomber",
      "Vaut [a]",
      "Vaut [a] toujours"
    ],
    "answer": 1,
    "hint": "Après une seule consonne.",
    "expRight": "Sam(e)di : prononciation superflue.",
    "expWrong": "Après une seule consonne prononcée, le e peut chuter.",
    "testTip": "Une consonne : e superflu."
  },
  {
    "natureId": "e_caduc",
    "sentence": "Cinq doigts.",
    "target": "Cinq",
    "prompt": "Dans « cinq », [k] s’écrit...",
    "options": [
      "qu",
      "c",
      "q",
      "ck"
    ],
    "answer": 2,
    "hint": "Dernière lettre.",
    "expRight": "[k] s’écrit q dans cinq.",
    "expWrong": "Graphies de [k] : qu, c, k, ch, q.",
    "testTip": "[k] : cinq avec q."
  },
  {
    "natureId": "phoneme",
    "sentence": "Des veaux blancs.",
    "target": "veaux",
    "prompt": "Combien de phonèmes dans « veaux » ?",
    "options": [
      "5",
      "2",
      "3",
      "4"
    ],
    "answer": 1,
    "hint": "[vo].",
    "expRight": "2 phonèmes pour 5 lettres.",
    "expWrong": "[vo] : 2 phonèmes.",
    "testTip": "Phonèmes < lettres."
  },
  {
    "natureId": "consonnes",
    "sentence": "La maicresse lit.",
    "target": "maicresse",
    "prompt": "Cette erreur porte sur...",
    "options": [
      "Le voisement",
      "Le lieu d’articulation",
      "La semi-consonne",
      "La nasalité"
    ],
    "answer": 1,
    "hint": "[k] vélaire pour [t] dentale.",
    "expRight": "Le lieu d’articulation.",
    "expWrong": "[k] et [t] sont sourdes occlusives : le lieu change.",
    "testTip": "[k] vélaire, [t] dentale."
  },
  {
    "natureId": "voyelles",
    "sentence": "Une banane jaune.",
    "target": "banane",
    "prompt": "Dans « banane », les voyelles sont...",
    "options": [
      "Nasales",
      "Orales",
      "Muette",
      "Nasales et orales"
    ],
    "answer": 1,
    "hint": "Aucun air par le nez.",
    "expRight": "Que des voyelles orales dans banane.",
    "expWrong": "Pas de [ɑ̃] dans banane malgré le an écrit.",
    "testTip": "An écrit ≠ nasale."
  },
  {
    "natureId": "semi_consonnes",
    "sentence": "Trois moins un.",
    "target": "Trois",
    "prompt": "Dans « trois » et « moins », on entend...",
    "options": [
      "[j]",
      "[w]",
      "[ɥ]",
      "[a]"
    ],
    "answer": 1,
    "hint": "Oué.",
    "expRight": "[w] dans les deux.",
    "expWrong": "Trois et moins contiennent [w].",
    "testTip": "[w] trois, moins."
  },
  {
    "natureId": "syllabe",
    "sentence": "Une catastrophe rare.",
    "target": "catastrophe",
    "prompt": "Combien de syllabes phoniques dans « catastrophe » ?",
    "options": [
      "4",
      "3",
      "2",
      "5"
    ],
    "answer": 1,
    "hint": "[katastʁɔf].",
    "expRight": "3 phoniques, contre 4 graphiques.",
    "expWrong": "Ca-tas-trophe à l’oral : 3.",
    "testTip": "Graphique ≠ phonique."
  },
  {
    "natureId": "e_caduc",
    "sentence": "Un agneau blanc.",
    "target": "agneau",
    "prompt": "Dans « agneau », combien de phonèmes entend-on ?",
    "options": [
      "3",
      "6",
      "4",
      "5"
    ],
    "answer": 0,
    "hint": "Gn vaut un seul son, eau vaut o.",
    "expRight": "Agneau : 3 phonèmes, a, gn, o.",
    "expWrong": "6 lettres, mais 3 phonèmes.",
    "testTip": "Gn et eau valent chacun un son."
  },
  {
    "natureId": "phoneme",
    "sentence": "Jeune et sage.",
    "target": "Jeune",
    "prompt": "Dans « jeune », le groupe eu se prononce comme...",
    "options": [
      "Le eu de « peur »",
      "Le ou de « jour »",
      "Le u de « rue »",
      "Le o de « rose »"
    ],
    "answer": 0,
    "hint": "Eu ouvert, comme dans peur.",
    "expRight": "Jeune : eu ouvert, comme dans peur.",
    "expWrong": "Jeune se prononce avec le eu de peur.",
    "testTip": "Eu ouvert dans jeune."
  }
];

const PHRASES_SHEETS = [
  {
    "id": "grapheme",
    "name": "Le graphème",
    "shortName": "Graphème",
    "category": "type",
    "summary": "Unité graphique qui transcrit un phonème ou apporte une information : 1 lettre, digramme, trigramme ou lettre avec signe.",
    "pitfalls": "« Maman » : 5 lettres mais 4 graphèmes (m-a-m-an). « Pains » : 5 lettres, 3 graphèmes (p-ain-s).",
    "items": [
      {
        "title": "Graphème",
        "desc": "Unité graphique de base",
        "words": "par : 3 graphèmes, 3 phonèmes",
        "example": "Une lettre peut suffire."
      },
      {
        "title": "Digramme",
        "desc": "Graphème de deux lettres",
        "words": "an, on, au, ai, ph, ch",
        "example": "An dans « maman »."
      },
      {
        "title": "Trigramme",
        "desc": "Graphème de trois lettres",
        "words": "eau, oin, ain",
        "example": "Ain dans « pains »."
      },
      {
        "title": "Signe diacritique",
        "desc": "Accent ou cédille sur une lettre",
        "words": "é, è, à, ô, ê, â, ù, ç",
        "example": "Ç dans « garçon »."
      },
      {
        "title": "Compter les graphèmes",
        "desc": "Découper le mot en unités graphiques",
        "words": "cartable : 8 lettres, 8 graphèmes",
        "example": "Maman : 5 lettres, 4 graphèmes."
      }
    ]
  },
  {
    "id": "phonogramme",
    "name": "Les phonogrammes",
    "shortName": "Phonogramme",
    "category": "type",
    "summary": "Graphèmes qui transcrivent des phonèmes : l’essentiel du système, 130 phonogrammes pour 36 phonèmes.",
    "pitfalls": "Un graphème peut valoir plusieurs phonèmes (c = [k] ou [s]) et un phonème plusieurs graphèmes ([s] = s, ss, t, x).",
    "items": [
      {
        "title": "Phonogramme",
        "desc": "Transcrit un phonème",
        "words": "a-gn-eau dans agneau : 3 phonogrammes",
        "example": "L’essentiel du système."
      },
      {
        "title": "130 phonogrammes",
        "desc": "Pour 36 phonèmes seulement",
        "words": "[s] = s, ss, t, x",
        "example": "D’où la difficulté du français."
      },
      {
        "title": "Un graphème, plusieurs sons",
        "desc": "La valeur dépend du contexte",
        "words": "c = [k] dans cacher, [s] dans ceci",
        "example": "Regarder les lettres voisines."
      },
      {
        "title": "Système phonogrammique",
        "desc": "L’écrit note l’oral",
        "words": "riz : r-i notent [ʁi]",
        "example": "Premier des trois systèmes."
      }
    ]
  },
  {
    "id": "morphogramme",
    "name": "Les morphogrammes",
    "shortName": "Morphogramme",
    "category": "type",
    "summary": "Graphèmes qui apportent une information autre que phonique : grammaticale ou lexicale.",
    "pitfalls": "Le x de « agneaux » ne se prononce pas mais marque le pluriel ; le t de « enfant » relie à enfanter.",
    "items": [
      {
        "title": "Morphogramme grammatical",
        "desc": "Nombre, genre, personne…",
        "words": "x de agneaux, s de chats",
        "example": "Marque du pluriel."
      },
      {
        "title": "Morphogramme lexical",
        "desc": "Indique la famille du mot",
        "words": "t de enfant (enfanter)",
        "example": "Relie à la famille."
      },
      {
        "title": "Lettres muettes utiles",
        "desc": "Aide pour le lecteur, difficulté pour le scripteur",
        "words": "g de sang (saigner)",
        "example": "Elles portent du sens."
      },
      {
        "title": "Système morphogrammique",
        "desc": "Informations grammaticales et lexicales",
        "words": "petites : e et s muets",
        "example": "Deuxième des trois systèmes."
      }
    ]
  },
  {
    "id": "logogramme",
    "name": "Les logogrammes",
    "shortName": "Logogramme",
    "category": "forme",
    "summary": "Graphèmes qui distinguent graphiquement les homophones : son/sont, bon/bond.",
    "pitfalls": "Un même graphème peut cumuler les rôles : le s de « cours » est morphogramme lexical et logogramme (court, cour).",
    "items": [
      {
        "title": "Logogramme grammatical",
        "desc": "Différencie les homophones grammaticaux",
        "words": "son / sont, se / ce",
        "example": "Même son, sens différent."
      },
      {
        "title": "Logogramme lexical",
        "desc": "Différencie les homophones lexicaux",
        "words": "bon / bond, lait / laid",
        "example": "Lait contre laid."
      },
      {
        "title": "Système logogrammique",
        "desc": "L’écrit différencie les homophones",
        "words": "vers, verre, vert",
        "example": "Troisième des trois systèmes."
      },
      {
        "title": "Lettres étymologiques",
        "desc": "Lien visible avec le latin ou le grec",
        "words": "corps (corpus), temps (tempus)",
        "example": "Histoire du mot."
      }
    ]
  },
  {
    "id": "valeurs_lettres",
    "name": "Les valeurs des lettres",
    "shortName": "Valeurs",
    "category": "forme",
    "summary": "Selon sa position, un graphème a une valeur de base, de position, auxiliaire ou zéro.",
    "pitfalls": "Le s de « bois » a une valeur zéro : muet et sans influence. Le u de « guider » est auxiliaire : muet mais il change le g.",
    "items": [
      {
        "title": "Valeur de base",
        "desc": "Manière la plus fréquente de lire la lettre",
        "words": "promenade : toutes valeurs de base",
        "example": "Lecture habituelle."
      },
      {
        "title": "Valeur de position",
        "desc": "La position modifie la prononciation",
        "words": "s = [z] dans rose, entre voyelles",
        "example": "Regarder le contexte."
      },
      {
        "title": "Valeur auxiliaire",
        "desc": "Muet mais modifie un autre graphème",
        "words": "u de guider modifie le g",
        "example": "Il ne se prononce pas."
      },
      {
        "title": "Valeur zéro",
        "desc": "Muet et sans influence sur les autres",
        "words": "s de bois",
        "example": "Il ne change rien."
      }
    ]
  },
  {
    "id": "erreurs_catach",
    "name": "Les erreurs selon Catach",
    "shortName": "Erreurs",
    "category": "forme",
    "summary": "Typologie des erreurs d’élèves : phonogrammiques, morphogrammiques, logogrammiques.",
    "pitfalls": "Erreur extragraphique = oral erroné (« suchoter »). Erreur graphique = oral juste, écrit erroné (« briler » pour briller).",
    "items": [
      {
        "title": "Extragraphique",
        "desc": "Écrit erroné parce qu’oral erroné",
        "words": "suchoter (chuchoter), moner (mener)",
        "example": "Confusion de sons."
      },
      {
        "title": "Phonogrammique",
        "desc": "Mauvaise transcription des phonèmes",
        "words": "briler (briller), merite (mérite)",
        "example": "Oral juste, écrit erroné."
      },
      {
        "title": "Morphogrammique",
        "desc": "Accords, genre, nombre, formes verbales",
        "words": "les rue (rues), chevaus (chevaux)",
        "example": "Marques grammaticales."
      },
      {
        "title": "Logogrammique",
        "desc": "Confusion d’homophones",
        "words": "du vain (vin), ils ce sont dit (se)",
        "example": "Homophones confondus."
      },
      {
        "title": "Idéogrammique / non fonctionnelle",
        "desc": "Majuscules, ponctuation / lettres injustifiables",
        "words": "l’état (l’État), sculteur (sculpteur)",
        "example": "Signes et anomalies."
      }
    ]
  }
];

const PHRASES_PITFALLS_MEMO = [
  {
    "word": "graphème / lettre",
    "caseA": "Lettres : maman = 5 lettres",
    "caseB": "Graphèmes : m-a-m-an = 4 graphèmes"
  },
  {
    "word": "phonogramme / morphogramme",
    "caseA": "Phonogramme : transcrit un son (a-gn-eau)",
    "caseB": "Morphogramme : information muette (x de agneaux)"
  },
  {
    "word": "morphogramme grammatical / lexical",
    "caseA": "Grammatical : pluriel, genre, personne (s de chats)",
    "caseB": "Lexical : famille du mot (t de enfant)"
  },
  {
    "word": "logogramme",
    "caseA": "Grammatical : son / sont",
    "caseB": "Lexical : bon / bond, lait / laid"
  },
  {
    "word": "valeur auxiliaire / zéro",
    "caseA": "Auxiliaire : muet mais modifie un autre (u de guider)",
    "caseB": "Zéro : muet sans influence (s de bois)"
  },
  {
    "word": "valeur de base / de position",
    "caseA": "Base : lecture la plus fréquente (promenade)",
    "caseB": "Position : s = [z] dans rose, entre voyelles"
  },
  {
    "word": "erreur extragraphique / graphique",
    "caseA": "Extragraphique : oral erroné (suchoter)",
    "caseB": "Graphique : oral juste, écrit erroné (briler)"
  },
  {
    "word": "lettres muettes",
    "caseA": "Sens : marques grammaticales, homophones, familles",
    "caseB": "Histoire : corps (corpus), temps (tempus)"
  }
];

const PHRASES_STEPS_DATA = [
  {
    "id": 1,
    "title": "Comment fonctionne l’orthographe",
    "subtitle": "Le son, le sens et l’histoire",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 1",
        "title": "Trois références : son, sens, histoire",
        "body": "L’essentiel : l’orthographe française ne note pas que les sons ; elle renvoie aussi au sens et à l’histoire des mots.\n\n• L’écriture française est ALPHABÉTIQUE : les 26 lettres transcrivent à l’origine les phonèmes.\n• 1. Référence au SON :\n→ Un phonème a plusieurs écritures : le son « s » s’écrit s, ss, t ou x.\n→ Une lettre vaut plusieurs phonèmes : c vaut le son « k » ou le son « s ».\n→ Un groupe de 2 ou 3 lettres peut valoir un seul phonème : au, eau.\n• 2. Référence au SENS : des lettres muettes portent les marques grammaticales, distinguent les homophones et indiquent les familles de mots.\n→ Aide pour le lecteur, difficulté pour le scripteur.\n• 3. Référence à l’HISTOIRE : lettres étymologiques (corps, du latin corpus) et lettres historiques (année).\n\nÀ retenir : son, sens, histoire — les trois références de l’orthographe.",
        "tip": "Son, sens, histoire : les trois références de l’orthographe."
      },
      {
        "type": "qcm",
        "natureId": "grapheme",
        "prompt": "L’écriture française est...",
        "options": [
          "Alphabétique",
          "Idéographique",
          "Syllabique"
        ],
        "answer": 0,
        "hint": "26 lettres pour transcrire les phonèmes.",
        "explanationRight": "Exact ! Alphabétique : les lettres transcrivent les phonèmes.",
        "explanationWrong": "Elle repose sur les 26 lettres qui transcrivent les phonèmes : alphabétique.",
        "testTip": "Alphabétique."
      },
      {
        "type": "qcm",
        "natureId": "phonogramme",
        "prompt": "Le phonème [s] peut s’écrire...",
        "options": [
          "s, ss, t, x",
          "Seulement s",
          "Seulement ss"
        ],
        "answer": 0,
        "hint": "Pense à assassin, station, fixer.",
        "explanationRight": "Exact ! [s] = s, ss, t, x… plusieurs graphies pour un phonème.",
        "explanationWrong": "[s] a plusieurs graphies : s, ss, t, x.",
        "testTip": "Un phonème, plusieurs graphies."
      },
      {
        "type": "clickword",
        "natureId": "morphogramme",
        "prompt": "Clique sur le mot dont la lettre muette marque le pluriel :",
        "tokens": [
          "agneaux",
          "corps",
          "temps",
          "sang"
        ],
        "correctIndex": 0,
        "hint": "Le x final muet.",
        "explanationRight": "Bien vu ! Le x de « agneaux » marque le pluriel sans se prononcer.",
        "explanationWrong": "Corps et temps relèvent de l’histoire, sang de la famille. Le x d’agneaux marque le pluriel.",
        "testTip": "X muet = pluriel."
      },
      {
        "type": "duel",
        "natureId": "logogramme",
        "word": "son / sont",
        "sentenceA": "Son cartable est lourd.",
        "sentenceB": "Ils sont en retard.",
        "prompt": "Dans quelle phrase le mot visé distingue-t-il un homophone grammatical ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Son contre sont : même son, sens différent.",
        "explanationRight": "Exact ! « Sont » se distingue de « son » à l’écrit : logogramme grammatical.",
        "explanationWrong": "Les deux phrases jouent sur son/sont, mais c’est « sont », verbe, qui se distingue du possessif « son », phrase B.",
        "testTip": "Son / sont : logogrammes."
      },
      {
        "type": "qcm",
        "natureId": "logogramme",
        "prompt": "Dans « corps », le p et le s muets renvoient...",
        "options": [
          "Au son",
          "Au sens grammatical",
          "À l’histoire, au latin corpus"
        ],
        "answer": 2,
        "hint": "Corpus en latin.",
        "explanationRight": "Exact ! Lettres étymologiques : corps vient de corpus.",
        "explanationWrong": "Elles ne se prononcent pas : elles marquent le lien avec le latin corpus.",
        "testTip": "Corps = corpus."
      },
      {
        "type": "ardoise",
        "natureId": "grapheme",
        "title": "Exercice sur ardoise — Trois références",
        "prompt": "Écris de mémoire, en 3 points, les trois références de l’orthographe française : 1) le son ; 2) le sens ; 3) l’histoire. Pour chacune, une phrase courte et un exemple.",
        "checklist": [
          "Son : un phonème a plusieurs écritures (le son « s » = s, ss, t, x)",
          "Sens : lettres muettes pour les marques grammaticales, les homophones et les familles de mots",
          "Histoire : « corps » (du latin corpus), « année »"
        ],
        "tip": "Son, sens, histoire."
      }
    ]
  },
  {
    "id": 2,
    "title": "Le graphème",
    "subtitle": "Digrammes, trigrammes, compter les graphèmes",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 2",
        "title": "Compter les graphèmes, pas les lettres",
        "body": "L’essentiel : un graphème est une unité graphique ; il peut contenir plusieurs lettres, donc lettres et graphèmes ne se comptent pas pareil.\n\nUn graphème peut être :\n• UNE lettre : « par » = 3 graphèmes, 3 phonèmes.\n• DEUX lettres, un DIGRAMME : an, on, au, ai, ph, ch.\n• TROIS lettres, un TRIGRAMME : eau, oin, ain.\n• Une lettre avec un signe diacritique (accent ou cédille) : é, è, à, ô, ê, â, ù, ç.\n\nExemples à comparer :\n• CARTABLE : 8 lettres, 8 graphèmes.\n• MAMAN : 5 lettres, 4 graphèmes (m-a-m-an), dont 1 digramme, « an ».\n• PAINS : 5 lettres, 3 graphèmes (p-ain-s), dont 1 trigramme, « ain ».\n\nÀ retenir : compte les unités, pas les lettres — maman = 4 graphèmes, pains = 3.",
        "tip": "Lettres ≠ graphèmes : maman 5 lettres, 4 graphèmes."
      },
      {
        "type": "qcm",
        "natureId": "grapheme",
        "prompt": "Combien de graphèmes dans « maman » ?",
        "options": [
          "5",
          "4",
          "3"
        ],
        "answer": 1,
        "hint": "M-a-m-an : an est un digramme.",
        "explanationRight": "Exact ! 5 lettres, 4 graphèmes dont le digramme an.",
        "explanationWrong": "An compte pour un seul graphème : m-a-m-an = 4.",
        "testTip": "An = 1 graphème."
      },
      {
        "type": "qcm",
        "natureId": "grapheme",
        "prompt": "Combien de graphèmes dans « pains » ?",
        "options": [
          "5",
          "4",
          "3"
        ],
        "answer": 2,
        "hint": "P-ain-s : ain est un trigramme.",
        "explanationRight": "Exact ! 3 graphèmes dont le trigramme ain.",
        "explanationWrong": "Ain vaut un seul graphème : p-ain-s = 3.",
        "testTip": "Ain = 1 graphème."
      },
      {
        "type": "clickword",
        "natureId": "grapheme",
        "prompt": "Clique sur le trigramme :",
        "tokens": [
          "an",
          "eau",
          "ch",
          "ph"
        ],
        "correctIndex": 1,
        "hint": "Trois lettres pour un son.",
        "explanationRight": "Bien vu ! Eau, trois lettres, un seul graphème.",
        "explanationWrong": "An, ch et ph sont des digrammes. Eau est un trigramme.",
        "testTip": "Eau : 3 lettres, 1 graphème."
      },
      {
        "type": "axes",
        "natureId": "grapheme",
        "sentence": "Cartable, maman, pains.",
        "prompt": "Pour chaque mot, combien de graphèmes ?",
        "axes": [
          {
            "label": "Cartable",
            "options": [
              "8",
              "7"
            ],
            "answer": 0
          },
          {
            "label": "Maman",
            "options": [
              "4",
              "5"
            ],
            "answer": 0
          },
          {
            "label": "Pains",
            "options": [
              "3",
              "5"
            ],
            "answer": 0
          }
        ],
        "hint": "Digramme et trigramme comptent pour un.",
        "explanationRight": "Parfait ! 8, 4 et 3 graphèmes.",
        "explanationWrong": "Cartable 8, maman 4 (digramme an), pains 3 (trigramme ain).",
        "testTip": "Compter les unités, pas les lettres."
      },
      {
        "type": "qcm",
        "natureId": "grapheme",
        "prompt": "« Ç » est un graphème...",
        "options": [
          "Digramme",
          "Lettre avec signe diacritique",
          "Trigramme"
        ],
        "answer": 1,
        "hint": "La cédille est un signe ajouté.",
        "explanationRight": "Exact ! Lettre pourvue d’un signe diacritique, comme les accents.",
        "explanationWrong": "Une seule lettre avec cédille : signe diacritique.",
        "testTip": "Cédille = diacritique."
      },
      {
        "type": "ardoise",
        "natureId": "grapheme",
        "title": "Exercice sur ardoise — Graphèmes",
        "prompt": "Écris de mémoire, en 3 points : 1) la définition du graphème et les quatre formes qu’il peut prendre ; 2) le découpage de « maman » en graphèmes ; 3) le découpage de « pains » en graphèmes.",
        "checklist": [
          "Graphème : unité graphique (1 lettre, digramme, trigramme, ou lettre avec signe diacritique)",
          "« maman » : m-a-m-an = 4 graphèmes, dont le digramme « an »",
          "« pains » : p-ain-s = 3 graphèmes, dont le trigramme « ain »"
        ],
        "tip": "Compte les unités, pas les lettres : « an » et « ain » comptent pour un."
      }
    ]
  },
  {
    "id": 3,
    "title": "Phonogrammes et morphogrammes",
    "subtitle": "Transcrire un son ou porter une information",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 3",
        "title": "Phonogramme ou morphogramme ?",
        "body": "L’essentiel : un graphème transcrit un son, ou bien il apporte une information.\n\n• PHONOGRAMME : graphème qui transcrit un phonème.\n→ Ils forment l’essentiel du système : 130 phonogrammes pour 36 phonèmes.\n→ Exemple : « agneau » = a-gn-eau, 3 phonogrammes.\n• MORPHOGRAMME : graphème qui apporte une information autre que phonique. Deux sortes :\n→ GRAMMATICAL : nombre, genre, personne. Exemple : le x de « agneaux », marque du pluriel.\n→ LEXICAL : la famille du mot. Exemple : le t de « enfant », qui relie à enfanter, enfantillage.\n• Nina Catach parle de plurisystème : l’orthographe ne note pas seulement les sons.\n→ Elle exprime aussi les relations avec la syntaxe, la morphologie et le lexique.\n\nÀ retenir : phonogramme = un son ; morphogramme = une information, grammaticale ou de famille.",
        "tip": "Phonogramme = un son. Morphogramme = une information."
      },
      {
        "type": "qcm",
        "natureId": "phonogramme",
        "prompt": "Dans « agneau », a-gn-eau sont...",
        "options": [
          "3 morphogrammes",
          "3 phonogrammes",
          "3 logogrammes"
        ],
        "answer": 1,
        "hint": "Ils transcrivent les sons [a], [ɲ], [o].",
        "explanationRight": "Exact ! 3 phonogrammes qui transcrivent les phonèmes.",
        "explanationWrong": "Ils notent des sons : ce sont des phonogrammes.",
        "testTip": "Phonogramme = son."
      },
      {
        "type": "qcm",
        "natureId": "morphogramme",
        "prompt": "Le x de « agneaux » est un morphogramme...",
        "options": [
          "Lexical",
          "Grammatical",
          "Phonogramme"
        ],
        "answer": 1,
        "hint": "Il marque le pluriel.",
        "explanationRight": "Exact ! Morphogramme grammatical : la marque du pluriel, muette.",
        "explanationWrong": "Il ne renvoie pas à la famille mais au nombre : grammatical.",
        "testTip": "X = pluriel."
      },
      {
        "type": "clickword",
        "natureId": "morphogramme",
        "prompt": "Clique sur le mot dont la lettre muette indique la famille :",
        "tokens": [
          "enfant",
          "agneaux",
          "chats",
          "venues"
        ],
        "correctIndex": 0,
        "hint": "Enfanter, enfantillage.",
        "explanationRight": "Bien vu ! Le t d’« enfant » relie à enfanter : morphogramme lexical.",
        "explanationWrong": "Agneaux, chats et venues portent des marques grammaticales. Le t d’enfant indique la famille.",
        "testTip": "T d’enfant = famille."
      },
      {
        "type": "duel",
        "natureId": "morphogramme",
        "word": "s",
        "sentenceA": "Les chats dorment.",
        "sentenceB": "Le bois est sec.",
        "prompt": "Dans quelle phrase le s muet est-il un morphogramme grammatical ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Marque du pluriel contre valeur zéro.",
        "explanationRight": "Exact ! Le s de « chats » marque le pluriel. Celui de « bois » a une valeur zéro.",
        "explanationWrong": "Le s de « bois » ne marque rien. Celui de « chats », pluriel, est grammatical, phrase A.",
        "testTip": "S de pluriel = grammatical."
      },
      {
        "type": "axes",
        "natureId": "morphogramme",
        "sentence": "Sang et paquet.",
        "prompt": "Pour chaque lettre muette, quel type de morphogramme ?",
        "axes": [
          {
            "label": "Sang : g",
            "options": [
              "Lexical",
              "Grammatical"
            ],
            "answer": 0
          },
          {
            "label": "Paquet : t",
            "options": [
              "Lexical",
              "Grammatical"
            ],
            "answer": 0
          }
        ],
        "hint": "Saigner ; paquetage, empaqueter.",
        "explanationRight": "Parfait ! Les deux relient à la famille : morphogrammes lexicaux.",
        "explanationWrong": "G de sang (saigner) et t de paquet (empaqueter) indiquent la famille : lexicaux.",
        "testTip": "Famille = lexical."
      },
      {
        "type": "qcm",
        "natureId": "phonogramme",
        "prompt": "Combien de phonogrammes pour 36 phonèmes ?",
        "options": [
          "36",
          "130",
          "26"
        ],
        "answer": 1,
        "hint": "Bien plus que de phonèmes.",
        "explanationRight": "Exact ! 130 phonogrammes pour 36 phonèmes.",
        "explanationWrong": "26 lettres, 36 phonèmes, 130 phonogrammes.",
        "testTip": "130 pour 36."
      },
      {
        "type": "ardoise",
        "natureId": "morphogramme",
        "title": "Exercice sur ardoise — Phonogramme ou morphogramme ?",
        "prompt": "Écris de mémoire, en 3 points : 1) la définition du phonogramme, avec le découpage de « agneau » ; 2) la définition du morphogramme grammatical, avec un exemple ; 3) la définition du morphogramme lexical, avec un exemple.",
        "checklist": [
          "Phonogramme : transcrit un phonème (« agneau » = a-gn-eau)",
          "Morphogramme grammatical : information de nombre, genre ou personne (le x de « agneaux », pluriel)",
          "Morphogramme lexical : indique la famille du mot (le t de « enfant », enfanter)"
        ],
        "tip": "Son ou information ? Et si information : grammaticale ou de famille ?"
      }
    ]
  },
  {
    "id": 4,
    "title": "Logogrammes et lettres muettes",
    "subtitle": "Distinguer les homophones",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 4",
        "title": "Les logogrammes : distinguer les homophones",
        "body": "L’essentiel : les homophones se prononcent pareil ; le logogramme les distingue à l’écrit.\n\n• LOGOGRAMME : graphème qui permet de distinguer graphiquement les homophones.\n• GRAMMATICAL : il différencie les séries homonymiques grammaticales.\n→ Exemples : son / sont, se / ce, s’est / c’est.\n• LEXICAL : il différencie les homophones du lexique.\n→ Exemples : bon / bond, lait / laid, chant / champ.\n• Les trois systèmes de Nina Catach :\n→ PHONOGRAMMIQUE : l’écrit note l’oral.\n→ MORPHOGRAMMIQUE : informations grammaticales et lexicales.\n→ LOGOGRAMMIQUE : différencier les homophones.\n• Un graphème peut cumuler les rôles : le s de « cours » est morphogramme lexical (la course) et logogramme (court, cour).\n\nÀ retenir : même son, écriture différente = logogramme, grammatical ou lexical.",
        "tip": "Homophones distingués à l’écrit = logogrammes."
      },
      {
        "type": "qcm",
        "natureId": "logogramme",
        "prompt": "« Son » et « sont » se distinguent par...",
        "options": [
          "Un phonogramme",
          "Un logogramme grammatical",
          "Un morphogramme lexical"
        ],
        "answer": 1,
        "hint": "Homophones grammaticaux.",
        "explanationRight": "Exact ! Logogramme grammatical : même son, écriture différente.",
        "explanationWrong": "Ils se prononcent pareil : l’écrit les distingue, c’est un logogramme grammatical.",
        "testTip": "Son / sont."
      },
      {
        "type": "qcm",
        "natureId": "logogramme",
        "prompt": "« Bon » et « bond » relèvent des logogrammes...",
        "options": [
          "Grammaticaux",
          "Lexicaux",
          "Phonogrammiques"
        ],
        "answer": 1,
        "hint": "Deux mots du lexique.",
        "explanationRight": "Exact ! Logogrammes lexicaux : homophones du lexique.",
        "explanationWrong": "Bon et bond sont deux mots du lexique : logogrammes lexicaux.",
        "testTip": "Bon / bond : lexical."
      },
      {
        "type": "clickword",
        "natureId": "logogramme",
        "prompt": "Clique sur la paire d’homophones lexicaux :",
        "tokens": [
          "son / sont",
          "lait / laid",
          "se / ce",
          "s’est / c’est"
        ],
        "correctIndex": 1,
        "hint": "Deux noms/adjectifs du lexique.",
        "explanationRight": "Bien vu ! Lait et laid, homophones lexicaux.",
        "explanationWrong": "Son/sont, se/ce et s’est/c’est sont grammaticaux. Lait/laid est lexical.",
        "testTip": "Lait / laid."
      },
      {
        "type": "duel",
        "natureId": "logogramme",
        "word": "lait",
        "sentenceA": "Le lait est frais.",
        "sentenceB": "Il est laid, ce tableau.",
        "prompt": "Dans quelle phrase le t muet est-il aussi un morphogramme lexical ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Laitier, laiterie.",
        "explanationRight": "Exact ! Le t de « lait » relie à laitier et distingue de « laid ».",
        "explanationWrong": "Dans « laid », pas de t. C’est « lait », famille laitier, phrase A.",
        "testTip": "Lait : t de famille."
      },
      {
        "type": "qcm",
        "natureId": "logogramme",
        "prompt": "Les trois systèmes de Catach sont...",
        "options": [
          "Son, sens, histoire",
          "Phonogrammique, morphogrammique, logogrammique",
          "Voyelles, consonnes, semi-consonnes"
        ],
        "answer": 1,
        "hint": "Plurisystème de l’orthographe.",
        "explanationRight": "Exact ! Phonogrammique, morphogrammique, logogrammique.",
        "explanationWrong": "Le plurisystème de Catach : phonogrammique, morphogrammique, logogrammique.",
        "testTip": "Trois systèmes."
      },
      {
        "type": "ardoise",
        "natureId": "logogramme",
        "title": "Exercice sur ardoise — Logogrammes",
        "prompt": "Écris de mémoire, en 4 points : 1) la définition du logogramme ; 2) un exemple de logogramme grammatical ; 3) un exemple de logogramme lexical ; 4) les trois systèmes de Catach, avec le rôle de chacun en quelques mots.",
        "checklist": [
          "Logogramme : distingue graphiquement les homophones",
          "Grammatical : son / sont",
          "Lexical : bon / bond (ou lait / laid)",
          "Systèmes : phonogrammique (note l’oral), morphogrammique (informations), logogrammique (distingue les homophones)"
        ],
        "tip": "Même son, écriture différente."
      }
    ]
  },
  {
    "id": 5,
    "title": "Les valeurs des lettres",
    "subtitle": "Base, position, auxiliaire, zéro",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "Quatre valeurs des graphèmes",
        "body": "L’essentiel : selon sa position et son rôle dans le mot, un graphème ne se lit pas toujours de la même façon.\n\n• VALEUR DE BASE : la manière la plus fréquente de lire la lettre.\n→ Dans « promenade », tous les graphèmes ont des valeurs de base.\n• VALEUR DE POSITION : la position modifie la prononciation.\n→ Le s de « rose » se prononce comme un z, car il est placé entre deux voyelles.\n• VALEUR AUXILIAIRE : le graphème n’est pas prononcé, mais il modifie la prononciation d’un autre.\n→ Dans « guider », le u ne se prononce pas, mais il modifie le g.\n• VALEUR ZÉRO : le graphème n’est pas prononcé et n’influence aucun autre.\n→ Dans « bois », le s ne se prononce pas et ne change rien.\n\nÀ retenir : base = lecture habituelle ; position = modifiée par la place ; auxiliaire = aide une autre lettre ; zéro = sans effet.",
        "tip": "Base, position, auxiliaire, zéro."
      },
      {
        "type": "qcm",
        "natureId": "valeurs_lettres",
        "prompt": "Le s de « rose », prononcé [z], a une valeur...",
        "options": [
          "De base",
          "De position",
          "Zéro"
        ],
        "answer": 1,
        "hint": "Entre deux voyelles.",
        "explanationRight": "Exact ! Valeur de position : entre voyelles, s vaut [z].",
        "explanationWrong": "Sa prononciation dépend de sa place : valeur de position.",
        "testTip": "Rose : position."
      },
      {
        "type": "qcm",
        "natureId": "valeurs_lettres",
        "prompt": "Le u de « guider » a une valeur...",
        "options": [
          "Zéro",
          "Auxiliaire",
          "De base"
        ],
        "answer": 1,
        "hint": "Muet, mais il modifie le g.",
        "explanationRight": "Exact ! Valeur auxiliaire : muet, il modifie le g.",
        "explanationWrong": "Il ne se prononce pas mais change le g : auxiliaire, pas zéro.",
        "testTip": "Guider : auxiliaire."
      },
      {
        "type": "clickword",
        "natureId": "valeurs_lettres",
        "prompt": "Clique sur le mot où s a une valeur zéro :",
        "tokens": [
          "rose",
          "bois",
          "sac",
          "vase"
        ],
        "correctIndex": 1,
        "hint": "Muet et sans influence.",
        "explanationRight": "Bien vu ! Le s de « bois » est muet et ne change rien.",
        "explanationWrong": "Rose et vase : s vaut [z]. Sac : s vaut [s]. Bois : valeur zéro.",
        "testTip": "Bois : zéro."
      },
      {
        "type": "duel",
        "natureId": "valeurs_lettres",
        "word": "u",
        "sentenceA": "Il va guider le groupe.",
        "sentenceB": "Le bois est sec.",
        "prompt": "Dans quelle phrase la lettre muette modifie-t-elle une autre lettre ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "U modifie le g de guider.",
        "explanationRight": "Exact ! U auxiliaire dans « guider ». Le s de « bois » ne modifie rien.",
        "explanationWrong": "Le s de « bois » a une valeur zéro. C’est le u de « guider » qui modifie le g, phrase A.",
        "testTip": "Auxiliaire modifie, zéro non."
      },
      {
        "type": "axes",
        "natureId": "valeurs_lettres",
        "sentence": "Rose, guider, bois.",
        "prompt": "Pour chaque lettre visée, quelle valeur ?",
        "axes": [
          {
            "label": "Rose : s",
            "options": [
              "Position",
              "Zéro"
            ],
            "answer": 0
          },
          {
            "label": "Guider : u",
            "options": [
              "Auxiliaire",
              "Base"
            ],
            "answer": 0
          },
          {
            "label": "Bois : s",
            "options": [
              "Zéro",
              "Auxiliaire"
            ],
            "answer": 0
          }
        ],
        "hint": "Position, auxiliaire, zéro.",
        "explanationRight": "Parfait ! Rose position, guider auxiliaire, bois zéro.",
        "explanationWrong": "S de rose : position. U de guider : auxiliaire. S de bois : zéro.",
        "testTip": "Rose, guider, bois."
      },
      {
        "type": "qcm",
        "natureId": "valeurs_lettres",
        "prompt": "Dans « promenade », les graphèmes ont des valeurs...",
        "options": [
          "De position",
          "De base",
          "Zéro"
        ],
        "answer": 1,
        "hint": "Lecture la plus fréquente.",
        "explanationRight": "Exact ! Valeurs de base, la lecture habituelle.",
        "explanationWrong": "Promenade se lit comme d’habitude : valeurs de base.",
        "testTip": "Promenade : base."
      },
      {
        "type": "ardoise",
        "natureId": "valeurs_lettres",
        "title": "Exercice sur ardoise — Valeurs",
        "prompt": "Écris de mémoire, en 4 points, les quatre valeurs des graphèmes : 1) valeur de base ; 2) valeur de position ; 3) valeur auxiliaire ; 4) valeur zéro. Pour chacune, la définition courte et l’exemple du mémo.",
        "checklist": [
          "Base : lecture la plus fréquente (« promenade »)",
          "Position : la place modifie la prononciation (s de « rose », entre deux voyelles)",
          "Auxiliaire : non prononcé, mais modifie une autre lettre (u de « guider »)",
          "Zéro : non prononcé et sans influence (s de « bois »)"
        ],
        "tip": "Base, position, auxiliaire, zéro."
      }
    ]
  },
  {
    "id": 6,
    "title": "Les erreurs des élèves",
    "subtitle": "La typologie de Nina Catach",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 6",
        "title": "Classer les erreurs : les quatre catégories à connaître",
        "body": "L’essentiel : pour classer une erreur, demande-toi ce qui est raté — la transcription du son, l’accord ou la famille, l’homophone, ou une lettre injustifiable.\n\n• PHONOGRAMMIQUE : l’oral est juste, l’écrit est erroné ; mauvaise transcription des phonèmes.\n→ « briler » pour briller, « merite » pour mérite, « ridaus » pour rideaux.\n• MORPHOGRAMMIQUE : accords et marques grammaticales ou lexicales.\n→ « les rue » pour les rues, « chevaus » pour chevaux, « je dit » pour je dis.\n• LOGOGRAMMIQUE : confusion d’homophones.\n→ « du vain » pour du vin, « ils ce sont dit » pour se.\n• NON FONCTIONNELLE : lettres injustifiables, anomalies.\n→ « sculteur » pour sculpteur.\n• Pour info seulement, pas à apprendre : extragraphique (oral erroné : « suchoter » pour chuchoter, « moner » pour mener) et idéogrammique (majuscules et ponctuation).\n\nÀ retenir : phonogrammique, morphogrammique, logogrammique, non fonctionnelle.",
        "tip": "Oral erroné ou écrit erroné ? C’est la première question."
      },
      {
        "type": "qcm",
        "natureId": "erreurs_catach",
        "prompt": "« Suchoter » pour chuchoter est une erreur...",
        "options": [
          "Phonogrammique",
          "Extragraphique",
          "Logogrammique"
        ],
        "answer": 1,
        "hint": "L’oral lui-même est erroné.",
        "explanationRight": "Exact ! Extragraphique : confusion de consonnes à l’oral.",
        "explanationWrong": "L’élève prononce mal puis écrit ce qu’il dit : extragraphique.",
        "testTip": "Suchoter : extragraphique."
      },
      {
        "type": "qcm",
        "natureId": "erreurs_catach",
        "prompt": "« Briler » pour briller est une erreur...",
        "options": [
          "Extragraphique",
          "Phonogrammique",
          "Idéogrammique"
        ],
        "answer": 1,
        "hint": "Oral juste, transcription fausse.",
        "explanationRight": "Exact ! Phonogrammique : mauvaise transcription du phonème [j].",
        "explanationWrong": "L’oral est juste, l’écrit transcrit mal : phonogrammique.",
        "testTip": "Briler : phonogrammique."
      },
      {
        "type": "clickword",
        "natureId": "erreurs_catach",
        "prompt": "Clique sur l’erreur morphogrammique :",
        "tokens": [
          "les rue",
          "du vain",
          "suchoter",
          "briler"
        ],
        "correctIndex": 0,
        "hint": "Accord du pluriel oublié.",
        "explanationRight": "Bien vu ! « Les rue » : omission de la marque du pluriel.",
        "explanationWrong": "Vain est logogrammique, suchoter extragraphique, briler phonogrammique. Les rue : morphogrammique.",
        "testTip": "Les rue : accord."
      },
      {
        "type": "duel",
        "natureId": "erreurs_catach",
        "word": "homophones",
        "sentenceA": "J’ai pris du vain.",
        "sentenceB": "Les infirmière arrivent.",
        "prompt": "Dans quelle phrase l’erreur est-elle logogrammique ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Vain pour vin : homophones.",
        "explanationRight": "Exact ! « Vain » pour « vin » : confusion d’homophones, logogrammique.",
        "explanationWrong": "« Les infirmière » est une erreur d’accord, morphogrammique. L’homophone est dans la phrase A.",
        "testTip": "Vain / vin."
      },
      {
        "type": "axes",
        "natureId": "erreurs_catach",
        "sentence": "Ridaus, je dit, qu’en.",
        "prompt": "Pour chaque erreur, quelle catégorie ?",
        "axes": [
          {
            "label": "Ridaus (rideaux)",
            "options": [
              "Phonogrammique",
              "Logogrammique"
            ],
            "answer": 0
          },
          {
            "label": "Je dit (je dis)",
            "options": [
              "Morphogrammique",
              "Extragraphique"
            ],
            "answer": 0
          },
          {
            "label": "Qu’en (quand)",
            "options": [
              "Logogrammique",
              "Phonogrammique"
            ],
            "answer": 0
          }
        ],
        "hint": "Transcription, terminaison verbale, homophone.",
        "explanationRight": "Parfait ! Phonogrammique, morphogrammique, logogrammique.",
        "explanationWrong": "Ridaus : transcription du son [o]. Je dit : terminaison verbale. Qu’en : homophone grammatical.",
        "testTip": "Trois catégories."
      },
      {
        "type": "qcm",
        "natureId": "erreurs_catach",
        "prompt": "« Sculteur » pour sculpteur est une erreur...",
        "options": [
          "Non fonctionnelle",
          "Extragraphique",
          "Idéogrammique"
        ],
        "answer": 0,
        "hint": "Lettre étymologique oubliée.",
        "explanationRight": "Exact ! Non fonctionnelle : le p étymologique de sculpteur.",
        "explanationWrong": "Le p de sculpteur est une lettre étymologique injustifiable : non fonctionnelle.",
        "testTip": "Sculpteur : anomalie."
      },
      {
        "type": "ardoise",
        "natureId": "erreurs_catach",
        "title": "Exercice sur ardoise — Typologie des erreurs",
        "prompt": "Écris de mémoire, en 4 points, les quatre catégories d’erreurs à connaître, avec un exemple d’erreur et sa correction pour chacune : 1) phonogrammique ; 2) morphogrammique ; 3) logogrammique ; 4) non fonctionnelle. Ne t’occupe pas des catégories « pour approfondir ».",
        "checklist": [
          "Phonogrammique : mauvaise transcription (« briler » pour briller)",
          "Morphogrammique : accord ou marque (« les rue » pour les rues)",
          "Logogrammique : confusion d’homophones (« du vain » pour du vin)",
          "Non fonctionnelle : lettre injustifiable (« sculteur » pour sculpteur)"
        ],
        "tip": "Qu’est-ce qui est raté : le son transcrit, l’accord / la famille, l’homophone, ou une lettre injustifiable ?"
      }
    ]
  }
];

const PHRASES_EXAM_BANK_L2 = [
  {
    "natureId": "grapheme",
    "sentence": "Maman arrive.",
    "target": "Maman",
    "prompt": "Combien de graphèmes dans « maman » ?",
    "options": [
      "5",
      "4",
      "3",
      "6"
    ],
    "answer": 1,
    "hint": "M-a-m-an.",
    "expRight": "4 graphèmes dont le digramme an.",
    "expWrong": "An compte pour un : 4 graphèmes.",
    "testTip": "Maman : 4."
  },
  {
    "natureId": "grapheme",
    "sentence": "Les pains sont chauds.",
    "target": "pains",
    "prompt": "Combien de graphèmes dans « pains » ?",
    "options": [
      "5",
      "4",
      "3",
      "6"
    ],
    "answer": 2,
    "hint": "P-ain-s.",
    "expRight": "3 graphèmes dont le trigramme ain.",
    "expWrong": "Ain vaut un graphème : 3 au total.",
    "testTip": "Pains : 3."
  },
  {
    "natureId": "grapheme",
    "sentence": "Un cartable neuf.",
    "target": "cartable",
    "prompt": "Combien de graphèmes dans « cartable » ?",
    "options": [
      "8",
      "7",
      "6",
      "9"
    ],
    "answer": 0,
    "hint": "Chaque lettre compte.",
    "expRight": "8 lettres, 8 graphèmes.",
    "expWrong": "Aucun digramme : 8 graphèmes.",
    "testTip": "Cartable : 8."
  },
  {
    "natureId": "phonogramme",
    "sentence": "Un agneau blanc.",
    "target": "agneau",
    "prompt": "Dans « agneau », a-gn-eau sont...",
    "options": [
      "Des morphogrammes",
      "Des phonogrammes",
      "Des logogrammes",
      "Des morphogrammes grammaticaux"
    ],
    "answer": 1,
    "hint": "Ils transcrivent des sons.",
    "expRight": "3 phonogrammes : [a], [ɲ], [o].",
    "expWrong": "Ils notent des phonèmes : phonogrammes.",
    "testTip": "Phonogramme = son."
  },
  {
    "natureId": "morphogramme",
    "sentence": "Des agneaux blancs.",
    "target": "agneaux",
    "prompt": "Le x de « agneaux » est un morphogramme...",
    "options": [
      "Lexical",
      "Grammatical",
      "Phonogramme",
      "Un phonogramme"
    ],
    "answer": 1,
    "hint": "Marque du pluriel.",
    "expRight": "Grammatical : il marque le pluriel.",
    "expWrong": "Muet, il indique le nombre : grammatical.",
    "testTip": "X = pluriel."
  },
  {
    "natureId": "morphogramme",
    "sentence": "Un enfant sage.",
    "target": "enfant",
    "prompt": "Le t de « enfant » est un morphogramme...",
    "options": [
      "Grammatical",
      "Lexical",
      "Logogramme",
      "Un phonogramme"
    ],
    "answer": 1,
    "hint": "Enfanter, enfantillage.",
    "expRight": "Lexical : il relie à la famille.",
    "expWrong": "Il indique la famille du mot : lexical.",
    "testTip": "T d’enfant = famille."
  },
  {
    "natureId": "morphogramme",
    "sentence": "Le sang coule.",
    "target": "sang",
    "prompt": "Le g de « sang » renvoie...",
    "options": [
      "Au pluriel",
      "À la famille : saigner",
      "Au son [g]",
      "À un logogramme"
    ],
    "answer": 1,
    "hint": "Saigner, sanguis.",
    "expRight": "Morphogramme lexical, lettre étymologique.",
    "expWrong": "G muet relie sang à saigner.",
    "testTip": "Sang : famille."
  },
  {
    "natureId": "logogramme",
    "sentence": "Son cartable est là.",
    "target": "Son",
    "prompt": "« Son » et « sont » sont distingués par...",
    "options": [
      "Un phonogramme",
      "Un logogramme grammatical",
      "Un digramme",
      "Un morphogramme lexical"
    ],
    "answer": 1,
    "hint": "Homophones grammaticaux.",
    "expRight": "Logogramme grammatical.",
    "expWrong": "Même son, écriture différente.",
    "testTip": "Son / sont."
  },
  {
    "natureId": "logogramme",
    "sentence": "Un bon pain.",
    "target": "bon",
    "prompt": "« Bon » et « bond » sont des homophones...",
    "options": [
      "Grammaticaux",
      "Lexicaux",
      "Phonétiques seulement",
      "Grammaticaux et lexicaux"
    ],
    "answer": 1,
    "hint": "Deux mots du lexique.",
    "expRight": "Homophones lexicaux, logogrammes lexicaux.",
    "expWrong": "Bon et bond appartiennent au lexique.",
    "testTip": "Bon / bond."
  },
  {
    "natureId": "valeurs_lettres",
    "sentence": "Une rose rouge.",
    "target": "rose",
    "prompt": "Le s de « rose » a une valeur...",
    "options": [
      "De base",
      "De position",
      "Zéro",
      "Auxiliaire"
    ],
    "answer": 1,
    "hint": "Entre deux voyelles, [z].",
    "expRight": "Valeur de position.",
    "expWrong": "Sa place entre voyelles le fait prononcer [z].",
    "testTip": "Rose : position."
  },
  {
    "natureId": "valeurs_lettres",
    "sentence": "Guider le groupe.",
    "target": "Guider",
    "prompt": "Le u de « guider » a une valeur...",
    "options": [
      "Zéro",
      "Auxiliaire",
      "De base",
      "De position"
    ],
    "answer": 1,
    "hint": "Muet, modifie le g.",
    "expRight": "Valeur auxiliaire.",
    "expWrong": "Muet mais il modifie le g.",
    "testTip": "Guider : auxiliaire."
  },
  {
    "natureId": "valeurs_lettres",
    "sentence": "Le bois est sec.",
    "target": "bois",
    "prompt": "Le s de « bois » a une valeur...",
    "options": [
      "Auxiliaire",
      "Zéro",
      "De position",
      "De base"
    ],
    "answer": 1,
    "hint": "Muet sans influence.",
    "expRight": "Valeur zéro.",
    "expWrong": "Il ne se prononce pas et ne change rien.",
    "testTip": "Bois : zéro."
  },
  {
    "natureId": "erreurs_catach",
    "sentence": "Il veut suchoter.",
    "target": "suchoter",
    "prompt": "« Suchoter » pour chuchoter : erreur...",
    "options": [
      "Phonogrammique",
      "Extragraphique",
      "Logogrammique",
      "Morphogrammique"
    ],
    "answer": 1,
    "hint": "Oral erroné.",
    "expRight": "Extragraphique : confusion de consonnes.",
    "expWrong": "L’oral est erroné, l’écrit suit.",
    "testTip": "Suchoter : extragraphique."
  },
  {
    "natureId": "erreurs_catach",
    "sentence": "Il va briler.",
    "target": "briler",
    "prompt": "« Briler » pour briller : erreur...",
    "options": [
      "Extragraphique",
      "Phonogrammique",
      "Morphogrammique",
      "Logogrammique"
    ],
    "answer": 1,
    "hint": "Transcription du son [j].",
    "expRight": "Phonogrammique.",
    "expWrong": "Oral juste, transcription fausse.",
    "testTip": "Briler : phonogrammique."
  },
  {
    "natureId": "erreurs_catach",
    "sentence": "Les rue sont calmes.",
    "target": "rue",
    "prompt": "« Les rue » : erreur...",
    "options": [
      "Logogrammique",
      "Morphogrammique",
      "Extragraphique",
      "Idéogrammique"
    ],
    "answer": 1,
    "hint": "Pluriel oublié.",
    "expRight": "Morphogrammique : omission de l’accord.",
    "expWrong": "La marque du pluriel manque.",
    "testTip": "Les rue : accord."
  },
  {
    "natureId": "grapheme",
    "sentence": "Un garçon poli.",
    "target": "garçon",
    "prompt": "« Ç » est...",
    "options": [
      "Un digramme",
      "Une lettre avec signe diacritique",
      "Un trigramme",
      "Une semi-consonne"
    ],
    "answer": 1,
    "hint": "Cédille.",
    "expRight": "Lettre avec signe diacritique.",
    "expWrong": "La cédille est un signe diacritique.",
    "testTip": "Ç : diacritique."
  },
  {
    "natureId": "phonogramme",
    "sentence": "Cent trente phonogrammes.",
    "target": "Cent",
    "prompt": "Combien de phonogrammes en français ?",
    "options": [
      "36",
      "130",
      "26",
      "100"
    ],
    "answer": 1,
    "hint": "Pour 36 phonèmes.",
    "expRight": "130 phonogrammes.",
    "expWrong": "130 phonogrammes pour 36 phonèmes.",
    "testTip": "130 pour 36."
  },
  {
    "natureId": "morphogramme",
    "sentence": "Les chats dorment.",
    "target": "chats",
    "prompt": "Le s de « chats » est un morphogramme...",
    "options": [
      "Lexical",
      "Grammatical",
      "Phonogramme",
      "Un logogramme"
    ],
    "answer": 1,
    "hint": "Marque du pluriel.",
    "expRight": "Grammatical.",
    "expWrong": "Il marque le nombre.",
    "testTip": "S de chats : pluriel."
  },
  {
    "natureId": "logogramme",
    "sentence": "Le lait est frais.",
    "target": "lait",
    "prompt": "Le t de « lait » distingue aussi...",
    "options": [
      "Laitier",
      "Laid",
      "Laitue",
      "Laiterie"
    ],
    "answer": 1,
    "hint": "Homophone lexical.",
    "expRight": "Il distingue lait de laid, et relie à laitier.",
    "expWrong": "Lait contre laid : logogramme lexical.",
    "testTip": "Lait / laid."
  },
  {
    "natureId": "valeurs_lettres",
    "sentence": "Une promenade calme.",
    "target": "promenade",
    "prompt": "Dans « promenade », les valeurs sont...",
    "options": [
      "De position",
      "De base",
      "Zéro",
      "Auxiliaire"
    ],
    "answer": 1,
    "hint": "Lecture habituelle.",
    "expRight": "Valeurs de base.",
    "expWrong": "Tous les graphèmes se lisent comme d’habitude.",
    "testTip": "Promenade : base."
  }
];

const PHRASES_EXAM_BANK_L2_S2 = [
  {
    "natureId": "grapheme",
    "sentence": "Un paquet lourd.",
    "target": "paquet",
    "prompt": "Le t de « paquet » est un morphogramme...",
    "options": [
      "Grammatical",
      "Lexical",
      "Phonogramme",
      "Un logogramme"
    ],
    "answer": 1,
    "hint": "Paquetage, empaqueter.",
    "expRight": "Lexical : famille du mot.",
    "expWrong": "Il relie paquet à empaqueter.",
    "testTip": "Paquet : famille."
  },
  {
    "natureId": "morphogramme",
    "sentence": "Elles sont lentes.",
    "target": "lentes",
    "prompt": "Dans « lentes », e et s muets sont...",
    "options": [
      "Des phonogrammes",
      "Des morphogrammes grammaticaux",
      "Des logogrammes",
      "Des valeurs zéro"
    ],
    "answer": 1,
    "hint": "Féminin et pluriel.",
    "expRight": "Morphogrammes grammaticaux : genre et nombre.",
    "expWrong": "E marque le féminin, s le pluriel.",
    "testTip": "Lentes : genre et nombre."
  },
  {
    "natureId": "morphogramme",
    "sentence": "Des chants doux.",
    "target": "chants",
    "prompt": "Dans « chants », le t renvoie...",
    "options": [
      "Au pluriel",
      "À la famille : chanter",
      "Au son [t]",
      "À un logogramme"
    ],
    "answer": 1,
    "hint": "Chanter, chanteur.",
    "expRight": "Morphogramme lexical.",
    "expWrong": "Le s marque le pluriel, le t la famille.",
    "testTip": "Chants : t de famille."
  },
  {
    "natureId": "logogramme",
    "sentence": "Ils ce sont dit bonjour.",
    "target": "ce",
    "prompt": "« Ce » pour « se » : erreur...",
    "options": [
      "Phonogrammique",
      "Logogrammique",
      "Extragraphique",
      "Morphogrammique"
    ],
    "answer": 1,
    "hint": "Homophones grammaticaux.",
    "expRight": "Logogrammique.",
    "expWrong": "Confusion d’homophones grammaticaux.",
    "testTip": "Ce / se."
  },
  {
    "natureId": "erreurs_catach",
    "sentence": "Du vain rouge.",
    "target": "vain",
    "prompt": "« Vain » pour « vin » : erreur...",
    "options": [
      "Morphogrammique",
      "Logogrammique",
      "Idéogrammique",
      "Extragraphique"
    ],
    "answer": 1,
    "hint": "Homophones lexicaux.",
    "expRight": "Logogrammique.",
    "expWrong": "Vain et vin sont des homophones lexicaux.",
    "testTip": "Vain / vin."
  },
  {
    "natureId": "erreurs_catach",
    "sentence": "Le sculteur travaille.",
    "target": "sculteur",
    "prompt": "« Sculteur » pour sculpteur : erreur...",
    "options": [
      "Non fonctionnelle",
      "Extragraphique",
      "Phonogrammique",
      "Idéogrammique"
    ],
    "answer": 0,
    "hint": "P étymologique.",
    "expRight": "Non fonctionnelle.",
    "expWrong": "Le p de sculpteur est injustifiable.",
    "testTip": "Sculpteur : anomalie."
  },
  {
    "natureId": "grapheme",
    "sentence": "Un chien fidèle.",
    "target": "chien",
    "prompt": "Dans « chien », ien forme...",
    "options": [
      "Trois graphèmes séparés",
      "Un ensemble qui transcrit un son",
      "Un morphogramme",
      "Un morphogramme grammatical"
    ],
    "answer": 1,
    "hint": "Amalgame de lettres.",
    "expRight": "Les lettres perdent leur valeur de base pour transcrire ensemble.",
    "expWrong": "Digramme/trigramme : valeur commune.",
    "testTip": "Chien : amalgame."
  },
  {
    "natureId": "phonogramme",
    "sentence": "Le corps humain.",
    "target": "corps",
    "prompt": "Dans « corps », p et s muets renvoient...",
    "options": [
      "Au son",
      "À l’histoire : corpus",
      "Au pluriel",
      "Au sens grammatical"
    ],
    "answer": 1,
    "hint": "Latin corpus.",
    "expRight": "Lettres étymologiques.",
    "expWrong": "Corps vient du latin corpus.",
    "testTip": "Corps = corpus."
  },
  {
    "natureId": "morphogramme",
    "sentence": "Le temps passe.",
    "target": "temps",
    "prompt": "Dans « temps », p renvoie aussi...",
    "options": [
      "Au pluriel",
      "À la famille : temporel",
      "Au son [p]",
      "Au pluriel et au son"
    ],
    "answer": 1,
    "hint": "Temporalité, temporel.",
    "expRight": "Morphogramme lexical et lettre étymologique.",
    "expWrong": "P relie temps à temporel.",
    "testTip": "Temps : temporel."
  },
  {
    "natureId": "valeurs_lettres",
    "sentence": "Un vase plein.",
    "target": "vase",
    "prompt": "Le s de « vase » a une valeur...",
    "options": [
      "Zéro",
      "De position",
      "Auxiliaire",
      "De base"
    ],
    "answer": 1,
    "hint": "Entre voyelles, [z].",
    "expRight": "Valeur de position.",
    "expWrong": "Entre deux voyelles, s vaut [z].",
    "testTip": "Vase : position."
  },
  {
    "natureId": "erreurs_catach",
    "sentence": "Les ridaus sont tirés.",
    "target": "ridaus",
    "prompt": "« Ridaus » pour rideaux : erreur...",
    "options": [
      "Logogrammique",
      "Phonogrammique",
      "Extragraphique",
      "Morphogrammique"
    ],
    "answer": 1,
    "hint": "Graphème du son [o].",
    "expRight": "Phonogrammique.",
    "expWrong": "Méconnaissance du graphème de [o].",
    "testTip": "Ridaus : transcription."
  },
  {
    "natureId": "erreurs_catach",
    "sentence": "Je dit bonjour.",
    "target": "dit",
    "prompt": "« Je dit » pour je dis : erreur...",
    "options": [
      "Morphogrammique",
      "Phonogrammique",
      "Idéogrammique",
      "Logogrammique"
    ],
    "answer": 0,
    "hint": "Terminaison verbale.",
    "expRight": "Morphogrammique grammaticale.",
    "expWrong": "Méconnaissance de la terminaison du présent.",
    "testTip": "Je dis : terminaison."
  },
  {
    "natureId": "grapheme",
    "sentence": "Par ici.",
    "target": "Par",
    "prompt": "Combien de graphèmes dans « par » ?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": 1,
    "hint": "P-a-r.",
    "expRight": "3 graphèmes, 3 phonèmes.",
    "expWrong": "Chaque lettre vaut un graphème.",
    "testTip": "Par : 3."
  },
  {
    "natureId": "logogramme",
    "sentence": "Au cours de la nuit.",
    "target": "cours",
    "prompt": "Le s de « cours » distingue aussi...",
    "options": [
      "La course",
      "Court et cour",
      "Le pluriel",
      "Le son [s]"
    ],
    "answer": 1,
    "hint": "Homophones.",
    "expRight": "Logogramme, en plus du morphogramme lexical.",
    "expWrong": "Cours contre court et cour.",
    "testTip": "Cours / court / cour."
  },
  {
    "natureId": "morphogramme",
    "sentence": "Des venues tardives.",
    "target": "venues",
    "prompt": "Dans « venues », e et s sont...",
    "options": [
      "Des phonogrammes",
      "Des morphogrammes grammaticaux",
      "Des logogrammes",
      "Des valeurs zéro"
    ],
    "answer": 1,
    "hint": "Féminin et pluriel.",
    "expRight": "Morphogrammes grammaticaux.",
    "expWrong": "E féminin, s pluriel.",
    "testTip": "Venues : genre et nombre."
  },
  {
    "natureId": "erreurs_catach",
    "sentence": "Sa ta plus ?",
    "target": "Sa",
    "prompt": "« Sa ta plus » pour ça t’a plu : erreur de...",
    "options": [
      "Coupure des mots",
      "Valeur zéro",
      "Digramme",
      "Valeur de position"
    ],
    "answer": 0,
    "hint": "Segmentation.",
    "expRight": "Reconnaissance et coupure des mots.",
    "expWrong": "Sous-segmentation : sa ta pour ça t’a.",
    "testTip": "Coupure des mots."
  }
];

const ALL_SHEETS = [...NATURES_SHEETS, ...PHRASES_SHEETS];
const NATURES_SHEET_IDS = new Set(NATURES_SHEETS.map((s) => s.id));
const PHRASES_SHEET_IDS = new Set(PHRASES_SHEETS.map((s) => s.id));


// ============================================================================
// 5. UTILITAIRES, MARKDOWN PROPRE, PARSEUR [[QCM]] & GEMINI API
// ============================================================================

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}


// Mélange l'ordre des réponses d'une carte pour éviter tout motif prévisible
// (ex. alternance régulière dérivation/composition dans les classements).
function shuffleCard(card) {
  if (!card || typeof card !== 'object') return card;
  if (card.type === 'axes' && Array.isArray(card.axes)) {
    return {
      ...card,
      axes: shuffle(card.axes).map((ax) => {
        if (!Array.isArray(ax.options)) return ax;
        const order = shuffle(ax.options.map((_, i) => i));
        return { ...ax, options: order.map((i) => ax.options[i]), answer: order.indexOf(ax.answer) };
      })
    };
  }
  if (card.type === 'duel' && card.sentenceA && card.sentenceB) {
    if (Math.random() >= 0.5) return card;
    const swapAB = (s) => (typeof s === 'string'
      ? s.replace(/phrase A/g, 'phrase ').replace(/phrase B/g, 'phrase A').replace(/phrase /g, 'phrase B')
         .replace(/Phrase A/g, 'Phrase ').replace(/Phrase B/g, 'Phrase A').replace(/Phrase /g, 'Phrase B')
      : s);
    return {
      ...card,
      sentenceA: card.sentenceB,
      sentenceB: card.sentenceA,
      answer: card.answer === 0 ? 1 : 0,
      prompt: swapAB(card.prompt),
      hint: swapAB(card.hint),
      explanationRight: swapAB(card.explanationRight),
      explanationWrong: swapAB(card.explanationWrong),
      testTip: swapAB(card.testTip)
    };
  }
  if (Array.isArray(card.options) && typeof card.answer === 'number') {
    const order = shuffle(card.options.map((_, i) => i));
    return { ...card, options: order.map((i) => card.options[i]), answer: order.indexOf(card.answer) };
  }
  if (Array.isArray(card.options) && typeof card.correctIndex === 'number') {
    const order = shuffle(card.options.map((_, i) => i));
    return { ...card, options: order.map((i) => card.options[i]), correctIndex: order.indexOf(card.correctIndex) };
  }
  return card;
}

function renderHighlighted(sentence, target) {
  if (!target || !sentence) return sentence;
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'");
  const sentenceNorm = norm(sentence);
  // Candidats : cible exacte, cible sans tirets de morphème (spir-, dé-, -ons), puis chaque mot de la cible
  const clean = target.replace(/^-+|-+$/g, '').trim();
  const candidates = [target, clean, ...clean.split(/\s+/)].filter((c) => c && c.length >= 2);
  for (const cand of candidates) {
    const idx = sentenceNorm.indexOf(norm(cand));
    if (idx === -1) continue;
    // Étendre aux lettres du mot entier quand la cible est un morphème interne (spir- dans Respirer)
    let start = idx;
    let end = idx + cand.length;
    if (cand !== target || target.includes('-')) {
      while (start > 0 && /[A-Za-zÀ-ÖØ-öø-ÿ'-]/.test(sentence[start - 1])) start--;
      while (end < sentence.length && /[A-Za-zÀ-ÖØ-öø-ÿ'-]/.test(sentence[end])) end++;
    }
    return (
      <>
        {sentence.slice(0, start)}
        <span className="inline-block px-2 py-0.5 mx-0.5 rounded-lg bg-indigo-100/90 text-indigo-950 font-semibold underline decoration-indigo-400 decoration-2 underline-offset-4">
          {sentence.slice(start, end)}
        </span>
        {sentence.slice(end)}
      </>
    );
  }
  return sentence;
}

function renderEqualHighlighted(sentence) {
  if (!sentence) return null;
  const parts = sentence.split(/(==[^=]+==)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('==') && part.endsWith('==')) {
      return (
        <span
          key={idx}
          className="inline-block px-1.5 py-0.5 mx-0.5 rounded-md bg-indigo-100 text-indigo-950 font-semibold"
        >
          {part.slice(2, -2)}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

// Parseur Markdown React propre : aucun astérisque brut (* ou **) ne s'affiche jamais
function renderInlineMarkdown(text) {
  if (!text) return null;
  const tokenRegex = /(\*\*[^*]+\*\*|==[^=]+==|`[^`]+`|\*[^*\n]+\*)/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx} className="font-semibold text-[#1C1917]">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('==') && part.endsWith('==') && part.length > 4) {
      return (
        <span key={idx} className="px-1.5 py-0.5 mx-0.5 rounded-md bg-indigo-100 text-indigo-950 font-semibold">
          {part.slice(2, -2)}
        </span>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="px-1.5 py-0.5 rounded bg-stone-200/70 text-indigo-900 font-mono text-[11px]">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx} className="italic">{part.slice(1, -1)}</em>;
    }
    // Nettoie tout astérisque isolé éventuel
    return <span key={idx}>{part.replace(/\*\*/g, '')}</span>;
  });
}


// Convertit la notation LaTeX éventuelle de l'IA ($\\rightarrow$, etc.) en symboles Unicode lisibles
function cleanLatexText(text) {
  if (!text || typeof text !== 'string') return text;
  const symbols = {
    rightarrow: '→', leftarrow: '←', leftrightarrow: '↔',
    Rightarrow: '⇒', Leftarrow: '⇐', Leftrightarrow: '⇔',
    to: '→', gets: '←', mapsto: '↦', longrightarrow: '⟶',
    times: '×', cdot: '·', div: '÷', pm: '±', mp: '∓',
    leq: '≤', le: '≤', geq: '≥', ge: '≥', neq: '≠', ne: '≠',
    approx: '≈', equiv: '≡', sim: '∼', propto: '∝',
    infty: '∞', partial: '∂', nabla: '∇', sqrt: '√',
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε',
    theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', sigma: 'σ', phi: 'φ', omega: 'ω',
    Delta: 'Δ', Sigma: 'Σ', Pi: 'Π', Omega: 'Ω',
    in: '∈', notin: '∉', subset: '⊂', supset: '⊃', cup: '∪', cap: '∩',
    forall: '∀', exists: '∃', emptyset: '∅',
    degree: '°', circ: '°', percent: '%', euro: '€',
    ldots: '…', cdots: '…', dots: '…',
    checkmark: '✓', times_: '✗'
  };
  let out = text;
  // \frac{a}{b} -> a/b ; \text{...}, \textbf{...}, \textit{...} -> contenu
  out = out.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2');
  out = out.replace(/\\(?:text|textbf|textit|mathrm|mathbf|mathit|operatorname|boxed)\{([^{}]*)\}/g, '$1');
  // symboles connus
  out = out.replace(/\\([A-Za-z]+)/g, (m, name) => (name in symbols ? symbols[name] : m));
  // délimiteurs mathématiques
  out = out.replace(/\$\$([\s\S]*?)\$\$/g, '$1');
  out = out.replace(/\$([^$\n]*)\$/g, '$1');
  out = out.replace(/\\\(([\s\S]*?)\\\)/g, '$1');
  out = out.replace(/\\\[([\s\S]*?)\\\]/g, '$1');
  // exposants / indices simples : x^2 -> x², x_1 -> x₁ (chiffres uniquement)
  const sup = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  const sub = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
  out = out.replace(/\^\{?([0-9-]+)\}?/g, (m, d) => d.split('').map((c) => sup[c] || c).join(''));
  out = out.replace(/_\{?([0-9]+)\}?/g, (m, d) => d.split('').map((c) => sub[c] || c).join(''));
  // accolades restantes de regroupement LaTeX
  out = out.replace(/\\([{}%$#&_])/g, '$1');
  return out;
}

function MarkdownText({ text }) {
  if (!text) return null;
  text = cleanLatexText(text);
  const lines = text.split('\n');
  const elements = [];
  let listItems = [];
  let listType = null;

  const flushList = (keyPrefix) => {
    if (listItems.length === 0) return;
    if (listType === 'ol') {
      elements.push(
        <ol key={`ol_${keyPrefix}`} className="list-decimal list-inside space-y-1 my-1.5 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderInlineMarkdown(item)}</li>
          ))}
        </ol>
      );
    } else {
      elements.push(
        <ul key={`ul_${keyPrefix}`} className="list-disc list-inside space-y-1 my-1.5 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderInlineMarkdown(item)}</li>
          ))}
        </ul>
      );
    }
    listItems = [];
    listType = null;
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(idx);
      elements.push(<div key={`sp_${idx}`} className="h-1.5" />);
      return;
    }

    const headingMatch = line.match(/^#{1,3}\s+(.*)$/);
    if (headingMatch) {
      flushList(idx);
      elements.push(
        <div key={`h_${idx}`} className="font-bold text-[#1C1917] text-xs mt-1.5 mb-0.5">
          {renderInlineMarkdown(headingMatch[1])}
        </div>
      );
      return;
    }

    const ulMatch = line.match(/^[-•*]\s+(.*)$/);
    if (ulMatch) {
      if (listType === 'ol') flushList(idx);
      listType = 'ul';
      listItems.push(ulMatch[1]);
      return;
    }

    const olMatch = line.match(/^\d+[.)]\s+(.*)$/);
    if (olMatch) {
      if (listType === 'ul') flushList(idx);
      listType = 'ol';
      listItems.push(olMatch[1]);
      return;
    }

    flushList(idx);
    elements.push(
      <p key={`p_${idx}`} className="leading-relaxed">
        {renderInlineMarkdown(line)}
      </p>
    );
  });

  flushList('end');
  return <div className="space-y-1">{elements}</div>;
}

// Parseur de blocs [[QCM]] ... [[/QCM]] générés à la volée par Gemini
function parseAssistantResponse(rawText) {
  rawText = cleanLatexText(rawText || '');
  const segments = [];
  const regex = /\[\[QCM\]\]([\s\S]*?)\[\[\/QCM\]\]/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(rawText)) !== null) {
    const before = rawText.slice(lastIndex, match.index).trim();
    if (before) segments.push({ type: 'text', content: before });

    const block = match[1];
    const getField = (name) => {
      const m = block.match(new RegExp(`${name}\\s*:\\s*([\\s\\S]*?)(?=\\n(?:QUESTION|PHRASE|OPTIONS|REPONSE|NATURE|EXPLICATION)\\s*:|$)`, 'i'));
      return m ? m[1].trim() : '';
    };

    const question = getField('QUESTION');
    const phrase = getField('PHRASE');
    const optionsRaw = getField('OPTIONS');
    const reponseRaw = getField('REPONSE');
    const nature = getField('NATURE');
    const explication = getField('EXPLICATION');

    const options = optionsRaw
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean);
    const correctIndex = parseInt(reponseRaw, 10);

    if (question && options.length >= 2 && !Number.isNaN(correctIndex) && correctIndex >= 0 && correctIndex < options.length) {
      segments.push({
        type: 'qcm',
        qcm: shuffleCard({ question, phrase, options, correctIndex, nature: nature || 'Général', explication })
      });
    } else {
      segments.push({ type: 'text', content: block.trim() });
    }
    lastIndex = regex.lastIndex;
  }

  const after = rawText.slice(lastIndex).trim();
  if (after) segments.push({ type: 'text', content: after });

  if (segments.length === 0) {
    segments.push({ type: 'text', content: rawText.trim() });
  }
  return segments;
}



function formatAxesSummary(axes, selection = null) {
  if (!Array.isArray(axes)) return '';
  const labels = [];
  axes.forEach((ax, idx) => {
    const chosenIdx = selection ? selection[idx] : ax.answer;
    if (chosenIdx === undefined) return;
    if (ax.optional && chosenIdx === 0) return;
    const val = ax.options?.[chosenIdx];
    if (val) labels.push(val);
  });
  return labels.length > 0 ? labels.join(' · ') : 'Aucune';
}


function mapNatureNameToId(name, topic = 'natures') {
  if (!name) return 'general';
  const n = name.toLowerCase();
  if (n.includes('phonogramme')) return 'phonogramme';
  if (n.includes('morphogramme')) return 'morphogramme';
  if (n.includes('logogramme')) return 'logogramme';
  if (n.includes('graphème') || n.includes('grapheme')) return 'grapheme';
  if (n.includes('valeur')) return 'valeurs_lettres';
  if (n.includes('erreur') || n.includes('catach')) return 'erreurs_catach';
  if (n.includes('semi')) return 'semi_consonnes';
  if (n.includes('voyelle')) return 'voyelles';
  if (n.includes('consonne')) return 'consonnes';
  if (n.includes('syllabe')) return 'syllabe';
  if (n.includes('caduc')) return 'e_caduc';
  if (n.includes('phonème') || n.includes('phoneme') || n.includes('phonologie')) return 'phoneme';
  return topic === 'phrases' ? 'grapheme' : 'phoneme';
}



const LEGACY_STORAGE_KEY = 'orthomaitre_zen_v3';
const STORAGE_KEY = 'orthomaitre_zen_v4';
const TOPIC_STORAGE_KEY = 'orthomaitre_topic_v1';

const API_KEY_STORAGE = 'grammamaitre_gemini_api_key_v1';
const P2P_PREFIX = 'grammamaitre-key-v1-';

function loadApiKey() {
  try {
    return localStorage.getItem(API_KEY_STORAGE) || '';
  } catch {
    return '';
  }
}

function saveApiKey(key) {
  try {
    if (key) localStorage.setItem(API_KEY_STORAGE, key.trim());
    else localStorage.removeItem(API_KEY_STORAGE);
  } catch {
    // ignore
  }
}

function generateP2PCode(length = 5) {
  // Alphabet sans caractères ambigus (0/O, 1/I/L)
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let out = '';
  const arr = new Uint32Array(length);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(arr);
    for (let i = 0; i < length; i++) out += chars[arr[i] % chars.length];
  } else {
    for (let i = 0; i < length; i++) out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function detectDeviceLabel() {
  if (typeof navigator === 'undefined') return 'Appareil inconnu';
  const ua = navigator.userAgent || '';
  if (/iPhone/i.test(ua)) return 'iPhone';
  if (/iPad/i.test(ua)) return 'iPad';
  if (/Android/i.test(ua)) return 'Mobile Android';
  if (/Macintosh|Mac OS/i.test(ua)) return 'Mac';
  if (/Windows/i.test(ua)) return 'PC Windows';
  if (/Linux/i.test(ua)) return 'Linux';
  return 'Appareil mobile / web';
}

let peerJsLoaderPromise = null;
function loadPeerJS() {
  if (typeof window === 'undefined') return Promise.reject(new Error('Navigateur requis'));
  if (window.Peer) return Promise.resolve(window.Peer);
  if (peerJsLoaderPromise) return peerJsLoaderPromise;

  const urls = [
    'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js',
    'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js'
  ];

  peerJsLoaderPromise = new Promise((resolve, reject) => {
    const tryLoad = (idx) => {
      if (idx >= urls.length) {
        peerJsLoaderPromise = null;
        reject(new Error('Impossible de charger le module P2P (vérifie ta connexion internet).'));
        return;
      }
      const script = document.createElement('script');
      script.src = urls[idx];
      script.async = true;
      script.onload = () => {
        if (window.Peer) resolve(window.Peer);
        else tryLoad(idx + 1);
      };
      script.onerror = () => tryLoad(idx + 1);
      document.head.appendChild(script);
    };
    tryLoad(0);
  });

  return peerJsLoaderPromise;
}

const PEER_CONFIG = {
  debug: 0,
  config: {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' },
      { urls: 'stun:global.stun.twilio.com:3478' }
    ]
  }
};

// --- Double techno : Relais HTTPS/SSE chiffré de bout en bout (AES-GCM via Web Crypto) ---
async function deriveRelayContext(code) {
  const clean = code.trim().toUpperCase();
  const enc = new TextEncoder();
  let topicHash = '';
  let cryptoKey = null;

  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const hashBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(`gm-relay-topic-v2-${clean}`));
    topicHash = Array.from(new Uint8Array(hashBuf))
      .slice(0, 12)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    const keyBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(`gm-relay-aes-v2-${clean}`));
    cryptoKey = await window.crypto.subtle.importKey('raw', keyBuf, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
  } else {
    // Fallback simple si contexte non-HTTPS
    topicHash = `fallback-${clean.toLowerCase()}`;
  }

  return { topic: `gm-key-${topicHash}`, cryptoKey };
}

async function encryptRelayMessage(cryptoKey, payloadObj) {
  const json = JSON.stringify(payloadObj);
  if (!cryptoKey || !window.crypto?.subtle) {
    return `plain:${btoa(unescape(encodeURIComponent(json)))}`;
  }
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const enc = new TextEncoder().encode(json);
  const cipherBuf = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cryptoKey, enc);
  const combined = new Uint8Array(iv.length + cipherBuf.byteLength);
  combined.set(iv, 0);
  combined.set(new Uint8Array(cipherBuf), iv.length);
  let bin = '';
  for (let i = 0; i < combined.length; i++) bin += String.fromCharCode(combined[i]);
  return `aes:${btoa(bin)}`;
}

async function decryptRelayMessage(cryptoKey, rawStr) {
  if (!rawStr || typeof rawStr !== 'string') return null;
  try {
    if (rawStr.startsWith('plain:')) {
      return JSON.parse(decodeURIComponent(escape(atob(rawStr.slice(6)))));
    }
    if (rawStr.startsWith('aes:') && cryptoKey && window.crypto?.subtle) {
      const bin = atob(rawStr.slice(4));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const iv = bytes.slice(0, 12);
      const data = bytes.slice(12);
      const plainBuf = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, cryptoKey, data);
      return JSON.parse(new TextDecoder().decode(plainBuf));
    }
  } catch {
    return null;
  }
  return null;
}


let mqttLoaderPromise = null;
function loadMqtt() {
  if (window.mqtt) return Promise.resolve(window.mqtt);
  if (mqttLoaderPromise) return mqttLoaderPromise;
  mqttLoaderPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://unpkg.com/mqtt@5.10.1/dist/mqtt.min.js';
    s.onload = () => window.mqtt ? resolve(window.mqtt) : reject(new Error('mqtt'));
    s.onerror = () => { mqttLoaderPromise = null; reject(new Error('mqtt')); };
    document.head.appendChild(s);
  });
  return mqttLoaderPromise;
}
let sharedMqttClient = null;
async function getMqttClient() {
  const mqtt = await loadMqtt();
  if (sharedMqttClient && sharedMqttClient.connected) return sharedMqttClient;
  const client = mqtt.connect('wss://public.cloud.shiftr.io:443', { username: 'public', password: 'public', clientId: 'gm_' + Math.random().toString(36).slice(2, 12), reconnectPeriod: 2000, connectTimeout: 8000 });
  sharedMqttClient = client;
  await new Promise((resolve, reject) => { client.once('connect', resolve); client.once('error', reject); setTimeout(() => reject(new Error('mqtt timeout')), 9000); });
  return client;
}
async function subscribeRelay(topic, cryptoKey, onPayload) {
  const client = await getMqttClient();
  const fullTopic = 'gm-key-relay/' + topic;
  client.subscribe(fullTopic);
  const handler = async (tpc, msg) => {
    if (tpc !== fullTopic) return;
    const payload = await decryptRelayMessage(cryptoKey, msg.toString());
    if (payload) onPayload(payload);
  };
  client.on('message', handler);
  return { close: () => { try { client.unsubscribe(fullTopic); client.removeListener('message', handler); } catch {} } };
}

async function sendRelayMessage(topic, cryptoKey, payloadObj) {
  const body = await encryptRelayMessage(cryptoKey, payloadObj);
  const client = await getMqttClient();
  await new Promise((resolve, reject) => client.publish('gm-key-relay/' + topic, body, { qos: 1 }, (e) => e ? reject(e) : resolve()));
}



const DEFAULT_TOPIC_PROGRESS = {
  completedSteps: [],
  bestExamL1: null,
  bestExamL2: null,
  stats: {},
  recentErrors: []
};

const DEFAULT_EVAL_META = {
  attempts: 0,
  bestScore: null,
  lastScore: null,
  seenSentences: []
};

const DEFAULT_ALL_PROGRESS = {
  natures: { ...DEFAULT_TOPIC_PROGRESS },
  phrases: { ...DEFAULT_TOPIC_PROGRESS },
  evaluations: {
    natures: { ...DEFAULT_EVAL_META },
    phrases: { ...DEFAULT_EVAL_META },
    general: { ...DEFAULT_EVAL_META }
  }
};

function normalizeTopicProgress(raw) {
  return { ...DEFAULT_TOPIC_PROGRESS, ...(raw || {}) };
}

function normalizeEvalMeta(raw, legacyBest = null, legacyHistory = []) {
  const base = { ...DEFAULT_EVAL_META, ...(raw || {}) };
  if (!Array.isArray(base.seenSentences)) base.seenSentences = [];
  if (base.bestScore === null && typeof legacyBest === 'number') {
    base.bestScore = legacyBest;
  }
  if (base.attempts === 0 && (typeof legacyBest === 'number' || (Array.isArray(legacyHistory) && legacyHistory.length > 0))) {
    base.attempts = Math.max(1, Array.isArray(legacyHistory) ? legacyHistory.length : 0);
  }
  return base;
}

function loadAllProgress() {
  try {
    const rawV4 = localStorage.getItem(STORAGE_KEY);
    if (rawV4) {
      const parsed = JSON.parse(rawV4);
      const nat = normalizeTopicProgress(parsed.natures);
      const phr = normalizeTopicProgress(parsed.phrases);
      const evals = parsed.evaluations || {};
      return {
        natures: nat,
        phrases: phr,
        evaluations: {
          natures: normalizeEvalMeta(evals.natures, parsed.natures?.bestExamL2, parsed.natures?.examHistory?.l2),
          phrases: normalizeEvalMeta(evals.phrases, parsed.phrases?.bestExamL2, parsed.phrases?.examHistory?.l2),
          general: normalizeEvalMeta(evals.general)
        }
      };
    }
    const rawV3 = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawV3) {
      const old = JSON.parse(rawV3);
      return {
        natures: normalizeTopicProgress(old),
        phrases: normalizeTopicProgress(null),
        evaluations: {
          natures: normalizeEvalMeta(null, old?.bestExamL2),
          phrases: normalizeEvalMeta(null),
          general: normalizeEvalMeta(null)
        }
      };
    }
    return DEFAULT_ALL_PROGRESS;
  } catch {
    return DEFAULT_ALL_PROGRESS;
  }
}

function loadSavedTopic() {
  try {
    const saved = localStorage.getItem(TOPIC_STORAGE_KEY);
    return saved === 'phrases' ? 'phrases' : 'natures';
  } catch {
    return 'natures';
  }
}

function buildLocalEvaluationQuestions(mode, attemptIndex = 0) {
  if (mode === 'natures') {
    if (attemptIndex === 0) return shuffle(EXAM_BANK_L2).slice(0, 20);
    if (attemptIndex === 1) return shuffle(EXAM_BANK_L2_S2).slice(0, 20);
    return shuffle([...EXAM_BANK_L2_S2, ...EXAM_BANK_L2]).slice(0, 20);
  }
  if (mode === 'phrases') {
    if (attemptIndex === 0) return shuffle(PHRASES_EXAM_BANK_L2).slice(0, 20);
    if (attemptIndex === 1) return shuffle(PHRASES_EXAM_BANK_L2_S2).slice(0, 20);
    return shuffle([...PHRASES_EXAM_BANK_L2_S2, ...PHRASES_EXAM_BANK_L2]).slice(0, 20);
  }
  // mode === 'general' : 10 questions Natures + 10 questions Types & Formes mélangées
  if (attemptIndex === 0) {
    return shuffle([
      ...shuffle(EXAM_BANK_L2).slice(0, 10),
      ...shuffle(PHRASES_EXAM_BANK_L2).slice(0, 10)
    ]);
  }
  if (attemptIndex === 1) {
    return shuffle([
      ...shuffle(EXAM_BANK_L2_S2).slice(0, 10),
      ...shuffle(PHRASES_EXAM_BANK_L2_S2).slice(0, 10)
    ]);
  }
  return shuffle([
    ...shuffle([...EXAM_BANK_L2_S2, ...EXAM_BANK_L2]).slice(0, 10),
    ...shuffle([...PHRASES_EXAM_BANK_L2_S2, ...PHRASES_EXAM_BANK_L2]).slice(0, 10)
  ]);
}

async function callGeminiWithBackoff(systemInstruction, messages, apiKey) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('NO_API_KEY');
  }
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(cleanKey)}`;

  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.rawText || m.text || '' }]
  }));

  const payload = {
    contents,
    systemInstruction: {
      parts: [{ text: systemInstruction + " N'utilise jamais de notation LaTeX (pas de $...$, pas de \\rightarrow) : écris les flèches et symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." }]
    }
  };

  const delays = [1000, 2000, 4000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        if (attempt < delays.length) {
          await new Promise((r) => setTimeout(r, delays[attempt]));
          continue;
        }
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return text;
      throw new Error('Réponse vide');
    } catch (err) {
      if (attempt < delays.length) {
        await new Promise((r) => setTimeout(r, delays[attempt]));
      } else {
        throw err;
      }
    }
  }
}




async function generateAdaptiveExam({ mode, allProgress, evalMeta, apiKey, signal }) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('NO_API_KEY');
  }

  const naturesStats = allProgress.natures?.stats || {};
  const phrasesStats = allProgress.phrases?.stats || {};
  const combinedStats =
    mode === 'natures'
      ? naturesStats
      : mode === 'phrases'
      ? phrasesStats
      : { ...naturesStats, ...phrasesStats };

  const combinedErrors =
    mode === 'natures'
      ? allProgress.natures?.recentErrors || []
      : mode === 'phrases'
      ? allProgress.phrases?.recentErrors || []
      : [...(allProgress.natures?.recentErrors || []), ...(allProgress.phrases?.recentErrors || [])].slice(0, 10);

  const validSheets =
    mode === 'natures'
      ? NATURES_SHEETS
      : mode === 'phrases'
      ? PHRASES_SHEETS
      : ALL_SHEETS;
  const validNatureIds = validSheets.map((s) => s.id);

  const refScore = typeof evalMeta?.lastScore === 'number' ? evalMeta.lastScore : evalMeta?.bestScore;
  let adaptiveDirective = 'Niveau d\'évaluation complet et rigoureux (précision des notions et pièges classiques).';
  if (typeof refScore === 'number') {
    if (refScore < 12) {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : consolide les fondamentaux avec des phrases claires tout en gardant le niveau d'exigence de l'évaluation, en ciblant prioritairement les notions ratées.`;
    } else if (refScore < 17) {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : bon niveau intermédiaire — mélange un tiers de révision ciblée sur les erreurs récentes et deux tiers de pièges précis.`;
    } else {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : excellent niveau — augmente subtilement la richesse des phrases, les homonymes délicats et les cumuls avancés.`;
    }
  }

  const weakStats = Object.entries(combinedStats)
    .map(([id, s]) => {
      const total = s.right + s.wrong;
      const rate = total > 0 ? Math.round((s.right / total) * 100) : 100;
      const sheet = ALL_SHEETS.find((n) => n.id === id);
      return { id, name: sheet ? sheet.name : id, rate, wrong: s.wrong };
    })
    .filter((x) => x.wrong > 0 && validNatureIds.includes(x.id))
    .sort((a, b) => a.rate - b.rate)
    .slice(0, 5);

  const weakSummary = weakStats.length
    ? weakStats.map((w) => `${w.name} (${w.rate}% de réussite)`).join(', ')
    : 'Aucune lacune particulière détectée.';

  const recentErrorsSummary = combinedErrors
    .slice(0, 8)
    .map((e) => `- "${e.sentence}" (cible: ${e.target}) : répondu "${e.chosen}" au lieu de "${e.correct}"`)
    .join('\n') || 'Aucune erreur récente.';

  const avoidList = (evalMeta?.seenSentences || []).slice(-40).join(' | ');

  const naturesSpec = `PHONÈMES ET PHONOLOGIE (cours d'orthographe, ISFEC Bretagne — règles exactes) :
- Phonème = plus petit son qui distingue le sens (sac/lac) ; 36 phonèmes en français ; lettre ≠ phonème.
- API : 16 phonèmes vocaliques (12 oraux, 4 nasaux) pour 6 voyelles écrites ; consonnes sourdes/sonores (voisement), occlusives/constrictives, lieu d'articulation ; semi-consonnes [j], [w], [ɥ].
- Syllabe = attaque + noyau + coda ; ouverte (finit par voyelle) / fermée ; syllabes graphiques ≠ syllabes phoniques ; e caduc et ses règles de prononciation.
- Graphies d'un même phonème (ex. [k] : c, k, qu, ch) ; transcription phonétique simple de mots du cours (femme [fam], fusil [fyzi], agneau [aɲo]).
- Pour ces questions, "target" doit apparaître EXACTEMENT tel quel dans "sentence", et "prompt" doit demander la notion précise, courte.`;

  const phrasesSpec = `LE SYSTÈME ORTHOGRAPHIQUE FRANÇAIS (cours d'orthographe — règles exactes) :
- Graphème = unité graphique minimale ; digramme, trigramme, signe diacritique ; compter les graphèmes (cartable 8, maman 4, pains 3).
- Plurisystème de Catach : phonogrammes (transcrivent un son, 130 pour 36 phonèmes), morphogrammes grammaticaux et lexicaux (marques de genre/nombre/personne, lettres de famille : agneaux, sang), logogrammes grammaticaux et lexicaux (distinguent les homophones : son/sont, lait/laid).
- Valeurs des lettres : de base, de position, auxiliaire, zéro (promenade, rose, guider, bois).
- Erreurs d'élèves selon Catach : phonétiques, phonogrammiques, morphogrammiques, logogrammiques, idéographiques.
- Pour les questions système orthographique, crée majoritairement des QCM (4 choix) ET 3 à 4 questions interactives de type "axes" d'analyse de mot !
- Format EXACT d'une question "axes" :
  "type": "axes", "axes": [
    {"label":"Type de graphème","options":["Phonogramme","Morphogramme"],"answer":0},
    {"label":"Valeur de la lettre","options":["Valeur zéro","Valeur de base"],"answer":1}
  ]
  (2 ou 3 axes binaires vérifiés 2 fois, options adaptées au mot analysé !).
- Pour les questions "axes", mets "target": "" (chaîne vide) et le mot analysé dans "sentence".`;

  const modeRules =
    mode === 'natures'
      ? `SUJET DEMANDÉ : 20 questions QCM exclusivement sur LES PHONÈMES ET LA PHONOLOGIE.\n${naturesSpec}`
      : mode === 'phrases'
      ? `SUJET DEMANDÉ : 20 questions exclusivement sur LE SYSTÈME ORTHOGRAPHIQUE (dont 4 questions de type "axes" d'analyse de mot et 16 QCM).\n${phrasesSpec}`
      : `SUJET DEMANDÉ : ÉVALUATION GÉNÉRALE MÉLANGÉE — EXACTEMENT 10 questions sur les phonèmes et la phonologie + EXACTEMENT 10 questions sur le système orthographique (dont 2 à 3 questions de type "axes").\n\n${naturesSpec}\n\n${phrasesSpec}`;

  const systemInstruction = `Tu es un enseignant de français expert en orthographe, phonologie et système orthographique français. Tu crées un sujet d'évaluation inédit de EXACTEMENT 20 questions en français.

${modeRules}

ADAPTATION AU PROFIL :
- Calibrage : ${adaptiveDirective}
- Points faibles à retravailler en priorité : ${weakSummary}
- Erreurs récentes :
${recentErrorsSummary}
- Phrases déjà vues à NE PAS réutiliser : ${avoidList || 'aucune'}

CONTRAINTES ABSOLUES DE FIABILITÉ :
0. QUESTIONS COURTES ET DU COURS UNIQUEMENT : énoncé bref (une phrase courte), options très courtes (1 à 4 mots, jamais de phrases complètes ni d'explications dans les options), uniquement les notions et exemples du cours décrits ci-dessus, rien qui n'y figure pas. L'élève doit pouvoir répondre d'un clic, sans long texte à lire.
1. Retourne UNIQUEMENT un tableau JSON valide de 20 objets (aucun texte avant ou après).
2. Pour un QCM classique, chaque objet contient :
   - "natureId" : une des valeurs exactes suivantes : ${validNatureIds.join(', ')}
   - "sentence" : phrase française naturelle, inédite et sans faute
   - "target" : mot ou groupe exact présent dans sentence (pour morphologie lexicale) ou "" (pour les questions axes)
   - "prompt" : consigne OBLIGATOIRE, explicite et courte, qui nomme l'élément visé et demande exactement ce que les options permettent de trancher (ex. si les options sont « pluriel fautif / pluriel correct », le prompt demande si le pluriel est correct). INTERDITS : les libellés génériques « quelle est la nature précise ou le groupe ? », « quelle est la bonne réponse ? » ou tout énoncé qui ne correspond pas aux options.
   - "options" : tableau de EXACTEMENT 4 choix TOUS DIFFÉRENTS les uns des autres (jamais deux options exactement identiques, jamais deux options qui disent la même chose avec d'autres mots ; des options proches mais réellement différentes restent possibles), courts et parallèles dans leur formulation, sans ambiguïté grammaticale, une seule réponse défendable. Pour une question d'orthographe ou de pluriel, propose 4 graphies différentes et demande laquelle est correcte, plutôt que des phrases « oui car… / non on devrait écrire… ». Évite les cas où deux graphies sont admises (rectifications de 1990, pluriels de composés discutés comme abat-jour/abat-jours) : choisis un exemple sans ambiguïté.
   - "answer" : entier 0, 1, 2 ou 3
   - "hint", "expRight", "expWrong", "testTip"
3. Pour une question "axes" (uniquement sur le système orthographique), chaque objet contient :
   - "type": "axes"
   - "natureId": "decomposition"
   - "sentence", "target": "", "prompt", "axes" (2 ou 3 axes binaires d'analyse du mot)
   - "hint", "expRight", "expWrong", "testTip"`;

  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(cleanKey)}`;
  const payload = {
    contents: [{ role: 'user', parts: [{ text: 'Génère maintenant le tableau JSON de 20 questions inédites.' }] }],
    systemInstruction: { parts: [{ text: systemInstruction + " N'utilise jamais de notation LaTeX (pas de $...$, pas de \\rightarrow) : écris les flèches et symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." }] },
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.75
    }
  };

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  const cleaned = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();

  let parsed = JSON.parse(cleaned);
  if (!Array.isArray(parsed) && Array.isArray(parsed?.questions)) {
    parsed = parsed.questions;
  }
  if (!Array.isArray(parsed)) {
    throw new Error('Format de sujet invalide');
  }

  const validated = [];
  for (const item of parsed) {
    if (!item || typeof item !== 'object') continue;
    const sentence = String(item.sentence || '').trim();
    if (!sentence) continue;

    // Cas question interactive "axes" (4 couples d'opposés + Emphatique)
    if (item.type === 'axes' && Array.isArray(item.axes) && item.axes.length >= 2 && mode !== 'natures') {
      const cleanAxes = [];
      let allAxesValid = true;
      for (const ax of item.axes) {
        const opts = Array.isArray(ax?.options) ? ax.options.map((o) => String(o || '').trim()).filter(Boolean) : [];
        const ans = Number(ax?.answer);
        if (opts.length < 2 || opts.length > 3 || !Number.isInteger(ans) || ans < 0 || ans >= opts.length) {
          allAxesValid = false;
          break;
        }
        cleanAxes.push({
          label: String(ax.label || `Couple ${cleanAxes.length + 1}`).trim(),
          options: opts,
          answer: ans,
          optional: Boolean(ax.optional || opts[0]?.toLowerCase() === 'absente')
        });
      }
      if (allAxesValid && cleanAxes.length >= 2) {
        validated.push({
          type: 'axes',
          natureId: 'grapheme',
          sentence,
          target: '',
          prompt: String(item.prompt || 'Analyse ce mot sur chaque axe :').trim(),
          axes: cleanAxes,
          hint: String(item.hint || 'Repère les graphèmes du mot un par un.').trim(),
          expRight: String(item.expRight || formatAxesSummary(cleanAxes)).trim(),
          expWrong: String(item.expWrong || 'Relis chaque axe de l\'analyse un par un.').trim(),
          testTip: String(item.testTip || 'Lettre, phonème et graphème : trois choses différentes.').trim()
        });
      }
      continue;
    }

    const rawPrompt = String(item.prompt || '').trim();
    if (!rawPrompt || /nature précise|bonne réponse/i.test(rawPrompt)) continue;
    const options = Array.isArray(item.options) ? item.options.map((o) => String(o || '').trim()).filter(Boolean) : [];
    const answer = Number(item.answer);
    if (options.length !== 4 || !Number.isInteger(answer) || answer < 0 || answer > 3) continue;
    if (new Set(options.map((o) => o.toLowerCase().trim())).size !== 4) continue;

    let natureId = validNatureIds.includes(item.natureId) ? item.natureId : '';
    if (!natureId) {
      const guessTopic = mode === 'phrases' ? 'phrases' : mode === 'natures' ? 'natures' : (item.target ? 'natures' : 'phrases');
      const mapped = mapNatureNameToId(item.natureId || options[answer], guessTopic);
      natureId = validNatureIds.includes(mapped) ? mapped : validNatureIds[0];
    }

    const isPhraseQuestion = PHRASES_SHEET_IDS.has(natureId);
    let target = String(item.target || '').trim();
    if (isPhraseQuestion) {
      target = '';
    } else if (target && !sentence.toLowerCase().includes(target.toLowerCase())) {
      continue;
    }

    validated.push({
      natureId,
      sentence,
      target,
      prompt: String(
        item.prompt || (isPhraseQuestion ? 'Analyse ce mot :' : 'Quel est le procédé de formation (ou la notion précise) ?')
      ).trim(),
      options,
      answer,
      hint: String(item.hint || 'Repère les graphèmes du mot un par un.').trim(),
      expRight: String(item.expRight || `La bonne réponse est bien « ${options[answer]} ».`).trim(),
      expWrong: String(item.expWrong || 'Relis bien le mot, graphème par graphème, pour éviter ce piège.').trim(),
      testTip: String(item.testTip || 'Vérifie toujours avec la règle de la fiche liée.').trim()
    });
  }

  if (validated.length < 12) {
    throw new Error('Sujet incomplet');
  }

  if (validated.length < 20) {
    const fallbackPool = buildLocalEvaluationQuestions(mode, 1);
    const existingSentences = new Set(validated.map((q) => q.sentence.toLowerCase()));
    for (const fb of fallbackPool) {
      if (validated.length >= 20) break;
      if (!existingSentences.has(fb.sentence.toLowerCase())) {
        validated.push(fb);
        existingSentences.add(fb.sentence.toLowerCase());
      }
    }
  }

  return validated.slice(0, 20);
}


// ============================================================================
// 6. COMPOSANT PRINCIPAL
// ============================================================================

const EVAL_CATALOG = [
  {
    id: 'natures',
    title: 'Phonèmes et phonologie',
    subtitle: 'Phonèmes, API, syllabes, e caduc et graphies.',
  },
  {
    id: 'phrases',
    title: 'Le système orthographique',
    subtitle: 'Graphèmes, phonogrammes, morphogrammes, logogrammes et erreurs.',
  },
  {
    id: 'general',
    title: 'Évaluation générale',
    subtitle: 'Phonèmes et système orthographique mélangés.'
  }
];

export default function App() {
  const [topic, setTopic] = useState(loadSavedTopic); // 'natures' | 'phrases'
  const [tab, setTab] = useState('parcours'); // 'parcours' | 'fiches' | 'examen'
  const [allProgress, setAllProgress] = useState(loadAllProgress);
  const [activeStepId, setActiveStepId] = useState(null);
  const [examConfig, setExamConfig] = useState(null);
  const [examLoading, setExamLoading] = useState(null); // { mode, title, done } | null
  const [confirmReset, setConfirmReset] = useState(false);
  const [apiKey, setApiKey] = useState(loadApiKey);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const examAbortRef = useRef(null);

  const activeSteps = topic === 'natures' ? STEPS_DATA : PHRASES_STEPS_DATA;
  const progress = allProgress[topic] || DEFAULT_TOPIC_PROGRESS;

  const handleSelectTopic = useCallback((nextTopic) => {
    setTopic(nextTopic);
    setConfirmReset(false);
    try {
      localStorage.setItem(TOPIC_STORAGE_KEY, nextTopic);
    } catch {
      // ignore
    }
  }, []);

  const handleUpdateApiKey = useCallback((newKey) => {
    const trimmed = (newKey || '').trim();
    setApiKey(trimmed);
    saveApiKey(trimmed);
  }, []);

  const [liveContext, setLiveContext] = useState({
    screen: 'Parcours (accueil)',
    exercise: null
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allProgress));
    } catch {
      // ignore
    }
  }, [allProgress]);

  const recordResult = useCallback(
    (natureId, isCorrect, errorMeta = null) => {
      setAllProgress((prevAll) => {
        const targetTopic = NATURES_SHEET_IDS.has(natureId)
          ? 'natures'
          : PHRASES_SHEET_IDS.has(natureId)
          ? 'phrases'
          : topic;
        const prev = prevAll[targetTopic] || DEFAULT_TOPIC_PROGRESS;
        const key = natureId || 'general';
        const current = prev.stats[key] || { right: 0, wrong: 0 };
        const updatedStats = {
          ...prev.stats,
          [key]: {
            right: current.right + (isCorrect ? 1 : 0),
            wrong: current.wrong + (isCorrect ? 0 : 1)
          }
        };
        let updatedErrors = prev.recentErrors;
        if (!isCorrect && errorMeta) {
          updatedErrors = [errorMeta, ...prev.recentErrors].slice(0, 10);
        }
        return {
          ...prevAll,
          [targetTopic]: { ...prev, stats: updatedStats, recentErrors: updatedErrors }
        };
      });
    },
    [topic]
  );

  const markStepDone = useCallback(
    (stepId) => {
      setAllProgress((prevAll) => {
        const prev = prevAll[topic] || DEFAULT_TOPIC_PROGRESS;
        return {
          ...prevAll,
          [topic]: {
            ...prev,
            completedSteps: prev.completedSteps.includes(stepId)
              ? prev.completedSteps
              : [...prev.completedSteps, stepId]
          }
        };
      });
    },
    [topic]
  );

  const saveEvaluationResult = useCallback((mode, score, questions) => {
    setAllProgress((prevAll) => {
      const prevMeta = prevAll.evaluations?.[mode] || { ...DEFAULT_EVAL_META };
      const newSentences = (questions || []).map((q) => q?.sentence).filter(Boolean);
      const mergedSeen = Array.from(new Set([...(prevMeta.seenSentences || []), ...newSentences])).slice(-60);
      const updatedMeta = {
        attempts: (prevMeta.attempts || 0) + 1,
        bestScore: prevMeta.bestScore === null ? score : Math.max(prevMeta.bestScore, score),
        lastScore: score,
        seenSentences: mergedSeen
      };

      const nextAll = {
        ...prevAll,
        evaluations: {
          ...prevAll.evaluations,
          [mode]: updatedMeta
        }
      };

      if (mode === 'natures' || mode === 'phrases') {
        const tProg = prevAll[mode] || DEFAULT_TOPIC_PROGRESS;
        nextAll[mode] = {
          ...tProg,
          bestExamL2: tProg.bestExamL2 === null ? score : Math.max(tProg.bestExamL2, score)
        };
      }

      return nextAll;
    });
  }, []);

  const handleStartEvaluation = useCallback(
    async (mode) => {
      const meta = allProgress.evaluations?.[mode] || DEFAULT_EVAL_META;
      const item = EVAL_CATALOG.find((e) => e.id === mode) || EVAL_CATALOG[0];
      const attempts = meta.attempts || 0;

      // 1re fois : toujours le sujet fixe déjà prêt (fonctionne immédiatement sans clé API)
      if (attempts === 0) {
        const questions = buildLocalEvaluationQuestions(mode, 0);
        setExamConfig({
          mode,
          title: item.title,
          questions,
          isRetryErrors: false
        });
        return;
      }

      // 2e fois et suivantes : si clé API configurée, barre de chargement + création d'un nouveau sujet adapté
      if (apiKey) {
        if (examAbortRef.current) {
          try {
            examAbortRef.current.abort();
          } catch {
            // ignore
          }
        }
        const controller = new AbortController();
        examAbortRef.current = controller;

        setExamLoading({ mode, title: item.title, done: false });

        try {
          const generated = await generateAdaptiveExam({
            mode,
            allProgress,
            evalMeta: meta,
            apiKey,
            signal: controller.signal
          });

          if (controller.signal.aborted) return;
          setExamLoading({ mode, title: item.title, done: true });
          await new Promise((r) => setTimeout(r, 260));
          if (controller.signal.aborted) return;

          setExamLoading(null);
          setExamConfig({
            mode,
            title: item.title,
            questions: generated,
            isRetryErrors: false
          });
          return;
        } catch (err) {
          if (err?.name === 'AbortError') return;
          // Secours silencieux sur la 2e banque locale si erreur réseau/API
          setExamLoading(null);
        }
      }

      // Sans clé API (ou secours réseau) : lance une nouvelle série locale variée
      const fallbackQuestions = buildLocalEvaluationQuestions(mode, attempts);
      setExamConfig({
        mode,
        title: item.title,
        questions: fallbackQuestions,
        isRetryErrors: false
      });
    },
    [allProgress, apiKey]
  );

  const handleCancelExamLoading = useCallback(() => {
    if (examAbortRef.current) {
      try {
        examAbortRef.current.abort();
      } catch {
        // ignore
      }
    }
    setExamLoading(null);
  }, []);

  const handleReset = () => {
    setAllProgress((prevAll) => ({
      ...prevAll,
      [topic]: normalizeTopicProgress(null),
      evaluations: {
        ...prevAll.evaluations,
        [topic]: { ...DEFAULT_EVAL_META }
      }
    }));
    setConfirmReset(false);
  };

  useEffect(() => {
    if (activeStepId === null && examConfig === null && examLoading === null) {
      const topicLabel = topic === 'natures' ? 'Phonèmes et phonologie' : 'Le système orthographique';
      const labels = {
        parcours: `${topicLabel} — Parcours (${activeSteps.length} étapes)`,
        fiches: `${topicLabel} — Fiches de révision`,
        examen: 'Évaluations /20'
      };
      setLiveContext({ screen: labels[tab] || 'Accueil', exercise: null });
    }
  }, [tab, topic, activeStepId, examConfig, examLoading, activeSteps.length]);

  const nextStep = activeSteps.find((s) => !progress.completedSteps.includes(s.id)) || activeSteps[0];

  const assistantProgress = useMemo(() => {
    if (examConfig?.mode === 'general' || tab === 'examen') {
      return {
        ...progress,
        stats: { ...(allProgress.natures?.stats || {}), ...(allProgress.phrases?.stats || {}) },
        recentErrors: [
          ...(allProgress.natures?.recentErrors || []),
          ...(allProgress.phrases?.recentErrors || [])
        ].slice(0, 10)
      };
    }
    return progress;
  }, [allProgress, progress, examConfig, tab]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {activeStepId !== null ? (
        <StepPlayer
          step={activeSteps.find((s) => s.id === activeStepId)}
          totalSteps={activeSteps.length}
          allSteps={activeSteps}
          onClose={() => setActiveStepId(null)}
          onComplete={() => markStepDone(activeStepId)}
          onRecordResult={recordResult}
          onContextChange={setLiveContext}
          onNextStep={
            activeStepId < activeSteps.length
              ? () => setActiveStepId(activeStepId + 1)
              : () => {
                  setActiveStepId(null);
                  setTab('examen');
                }
          }
        />
      ) : examLoading !== null ? (
        <ExamLoadingScreen
          title={examLoading.title}
          done={examLoading.done}
          onCancel={handleCancelExamLoading}
        />
      ) : examConfig !== null ? (
        <ExamPlayer
          mode={examConfig.mode}
          examTitle={examConfig.title}
          initialQuestions={examConfig.questions}
          isRetryErrors={Boolean(examConfig.isRetryErrors)}
          onClose={() => setExamConfig(null)}
          onRecordResult={recordResult}
          onContextChange={setLiveContext}
          onFinish={(score) => {
            if (!examConfig.isRetryErrors) {
              saveEvaluationResult(examConfig.mode, score, examConfig.questions);
            }
          }}
          onRetryErrors={(wrongQs) =>
            setExamConfig({
              ...examConfig,
              questions: wrongQs,
              isRetryErrors: true
            })
          }
          onNewEvaluation={() => {
            const m = examConfig.mode;
            setExamConfig(null);
            handleStartEvaluation(m);
          }}
        />
      ) : (
        <>
          <header className="sticky top-0 z-20 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E7E5E0]">
            <div className="max-w-2xl mx-auto px-4 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-2">
              <button
                onClick={() => setTab('parcours')}
                className="font-bold text-base sm:text-lg tracking-tight text-[#1C1917] shrink-0"
              >
                OrthoMaître
              </button>

              <nav className="hidden sm:flex items-center gap-1">
                {[
                  { id: 'parcours', label: 'Parcours' },
                  { id: 'fiches', label: 'Fiches' },
                  { id: 'examen', label: 'Examen' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setTab(item.id)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition shrink-0 ${
                      tab === item.id
                        ? 'bg-[#1C1917] text-white'
                        : 'text-stone-500 hover:text-[#1C1917] hover:bg-stone-200/60'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="flex items-center gap-0.5 shrink-0">
                <a
                  href="https://valouche-22.github.io/Les-Maitres/"
                  className="p-2 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
                  title="Les Maîtres"
                  aria-label="Retour au menu des Maîtres"
                >
                  <LayoutGrid className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setShowKeyModal(true)}
                  className="p-2 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
                  title="Clé API"
                  aria-label="Paramètres clé API"
                >
                  <Key className="w-4 h-4" />
                </button>
              </div>
            </div>
          </header>

          <main className="max-w-2xl mx-auto px-4 sm:px-5 py-5 sm:py-8 pb-36 sm:pb-24 space-y-6">
            {/* SÉLECTEUR DE CHAPITRE (UNIQUEMENT SUR PARCOURS ET FICHES) */}
            {tab !== 'examen' && (
              <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-stone-200/60 border border-[#E7E5E0]">
                <button
                  type="button"
                  onClick={() => handleSelectTopic('natures')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'natures'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">Phonèmes</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'natures' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.natures.completedSteps.length}/{STEPS_DATA.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTopic('phrases')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'phrases'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">Système orthographique</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'phrases' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.phrases.completedSteps.length}/{PHRASES_STEPS_DATA.length}
                  </span>
                </button>
              </div>
            )}

            {tab === 'parcours' && (
              <div className="space-y-6 sm:space-y-8">
                <div className="space-y-3">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">
                      {topic === 'natures' ? 'Parcours : Phonèmes et phonologie' : 'Parcours : Le système orthographique'}
                    </h1>
                    <p className="text-xs sm:text-sm text-stone-500 mt-1">
                      {topic === 'natures'
                        ? 'Phonèmes, voyelles, consonnes, syllabes, exercices sur ardoise et pièges classiques.'
                        : 'Graphèmes, phonogrammes, morphogrammes, logogrammes et erreurs d\'élèves.'}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-sm text-stone-500">
                    <span>{progress.completedSteps.length} / {activeSteps.length} étapes terminées</span>
                    <span>{Math.round((progress.completedSteps.length / activeSteps.length) * 100)}%</span>
                  </div>
                  <div className="w-full h-2 bg-stone-200/80 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                      style={{ width: `${(progress.completedSteps.length / activeSteps.length) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  {activeSteps.map((s) => {
                    const done = progress.completedSteps.includes(s.id);
                    const isCurrent = s.id === nextStep.id;
                    const exoCount = s.cards.filter((c) => c.type !== 'memo').length;
                    return (
                      <div
                        key={s.id}
                        className={`p-4 sm:p-5 rounded-3xl border transition duration-200 ${
                          isCurrent
                            ? 'bg-white border-indigo-200 shadow-xs'
                            : 'bg-white/80 border-[#E7E5E0] hover:bg-white'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                          <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
                                done
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : isCurrent
                                  ? 'bg-indigo-100 text-indigo-700'
                                  : 'bg-stone-100 text-stone-500'
                              }`}
                            >
                              {done ? <Check className="w-4 h-4" /> : s.id}
                            </div>
                            <div className="min-w-0">
                              <div className="font-semibold text-[#1C1917] text-sm sm:text-base">{s.title}</div>
                              <div className="text-xs text-stone-500 mt-0.5 leading-relaxed">
                                {s.subtitle} · {exoCount} exercices
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => setActiveStepId(s.id)}
                            className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5 ${
                              isCurrent
                                ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                                : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                            }`}
                          >
                            {done ? 'Refaire' : isCurrent && progress.completedSteps.length > 0 ? 'Reprendre' : 'Commencer'}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 text-center">
                  {!confirmReset ? (
                    <button
                      onClick={() => setConfirmReset(true)}
                      className="text-xs text-stone-400 hover:text-stone-600 transition py-2"
                    >
                      Réinitialiser ma progression ({topic === 'natures' ? 'Phonèmes' : 'Système orthographique'})
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-3 bg-white px-4 py-2.5 rounded-2xl border border-[#E7E5E0] text-xs">
                      <span className="text-stone-600">Remettre à zéro ce chapitre ?</span>
                      <button onClick={handleReset} className="font-semibold text-rose-600 hover:underline">
                        Oui
                      </button>
                      <button onClick={() => setConfirmReset(false)} className="text-stone-400 hover:text-stone-600">
                        Annuler
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {tab === 'fiches' && <SheetsView topic={topic} />}

            {tab === 'examen' && (
              <ExamIntroView
                evaluations={allProgress.evaluations}
                onStart={handleStartEvaluation}
              />
            )}
          </main>

          {/* BARRE DE NAVIGATION MOBILE FIXE EN BAS (3 ONGLETS) */}
          <nav
            className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E7E5E0] px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
            aria-label="Navigation mobile"
          >
            <div className="grid grid-cols-3 gap-1 max-w-md mx-auto">
              {[
                { id: 'parcours', label: 'Parcours', Icon: Map },
                { id: 'fiches', label: 'Fiches', Icon: BookOpen },
                { id: 'examen', label: 'Examen', Icon: GraduationCap }
              ].map(({ id, label, Icon }) => {
                const active = tab === id;
                return (
                  <button
                    key={id}
                    onClick={() => setTab(id)}
                    className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl transition active:scale-95 ${
                      active ? 'text-indigo-600 bg-indigo-50/70 font-semibold' : 'text-stone-500'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-[11px] leading-tight">{label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </>
      )}

      {/* MODAL CLÉ API & PARTAGE P2P */}
      {showKeyModal && (
        <ApiKeyP2PModal
          apiKey={apiKey}
          onSaveKey={handleUpdateApiKey}
          onClose={() => setShowKeyModal(false)}
        />
      )}

      {/* ASSISTANT DISCRET */}
      <FloatingAssistant
        topic={examConfig?.mode === 'phrases' ? 'phrases' : examConfig?.mode === 'natures' ? 'natures' : topic}
        liveContext={liveContext}
        progress={assistantProgress}
        onRecordResult={recordResult}
        apiKey={apiKey}
        onOpenKeyModal={() => setShowKeyModal(true)}
      />
    </div>
  );
}


// ============================================================================
// 7. BLOC DE CORRECTION PÉDAGOGIQUE + FICHE INTÉGRÉE
// ============================================================================

function InlineSheetDrawer({ natureId }) {
  const [open, setOpen] = useState(false);
  const sheet = ALL_SHEETS.find((s) => s.id === natureId);
  if (!sheet) return null;

  const categoryLabels = {
    variable: 'Notion du cours',
    invariable: 'Procédé de formation',
    type: 'Système orthographique',
    forme: 'Familles et analyse'
  };

  return (
    <div className="pt-2 border-t border-black/5">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900 transition"
      >
        <BookOpen className="w-3.5 h-3.5" />
        {open ? 'Masquer la fiche liée' : `Voir la fiche liée (${sheet.name})`}
        {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
      </button>

      {open && (
        <div className="mt-3 p-4 rounded-2xl bg-white border border-[#E7E5E0] space-y-3 text-left">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              {categoryLabels[sheet.category] || 'Fiche'} — {sheet.name}
            </div>
            <p className="text-xs text-stone-600 mt-1">{sheet.summary}</p>
          </div>
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {sheet.items.map((it, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs space-y-1">
                <div className="font-semibold text-[#1C1917]">
                  {it.title} <span className="font-normal text-stone-500">— {it.desc}</span>
                </div>
                <div className="font-mono text-[11px] text-stone-700">{it.words}</div>
                <div className="italic text-stone-500">Ex : {it.example}</div>
              </div>
            ))}
          </div>
          {sheet.pitfalls && (
            <div className="text-xs text-amber-900 bg-amber-50/80 border border-amber-200/70 p-2.5 rounded-xl">
              <strong>Piège à éviter :</strong> {sheet.pitfalls}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function FeedbackBlock({ isCorrect, correctLabel, explanationRight, explanationWrong, testTip, natureId, onContinue, continueLabel = 'Continuer (Entrée)' }) {
  return (
    <div
      className={`rounded-3xl p-5 border space-y-3.5 ${
        isCorrect ? 'bg-emerald-50/80 border-emerald-200' : 'bg-amber-50/80 border-amber-200'
      }`}
    >
      <div className="flex items-start gap-3">
        {isCorrect ? (
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        ) : (
          <XCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        )}
        <div className="text-sm space-y-1.5 flex-1">
          <div className={`font-bold ${isCorrect ? 'text-emerald-900' : 'text-amber-950'}`}>
            {isCorrect ? 'Bonne réponse ! Pourquoi tu as eu bon :' : `Pas tout à fait — Bonne réponse : ${correctLabel}`}
          </div>
          {isCorrect ? (
            <p className="text-stone-700 leading-relaxed">{explanationRight}</p>
          ) : (
            <div className="space-y-1.5 text-stone-700 leading-relaxed">
              <p>{explanationWrong}</p>
              <p className="text-stone-800"><strong>Pourquoi « {correctLabel} » :</strong> {explanationRight}</p>
            </div>
          )}
          {testTip && (
            <div className="text-xs font-medium text-stone-700 bg-white/80 px-3 py-2 rounded-xl border border-black/5">
              💡 <strong>Test infaillible :</strong> {testTip}
            </div>
          )}
        </div>
      </div>

      <InlineSheetDrawer natureId={natureId} />

      <button
        onClick={onContinue}
        className={`w-full py-3.5 sm:py-3 rounded-2xl font-semibold text-sm text-white transition active:scale-[0.98] ${
          isCorrect ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-[#1C1917] hover:bg-stone-800'
        }`}
      >
        {continueLabel === 'Continuer (Entrée)' ? (
          <>
            Continuer <span className="hidden sm:inline">(Entrée)</span>
          </>
        ) : (
          continueLabel
        )}
      </button>
    </div>
  );
}



// ============================================================================
// 8. LECTEUR D'ÉTAPE (MODE FOCUS + COUPLES D'OPPOSÉS + ARDOISE + BOUCLE ERREURS)
// ============================================================================


// File d'une étape + réactivation : 2 questions des étapes précédentes
// reviennent dans l'étape en cours pour ancrer les notions avant l'oubli.
function buildStepQueue(step, allSteps) {
  const base = step.cards.map((c, i) => ({ ...shuffleCard(c), _uid: `${step.id}_${i}`, _isRetry: false }));
  if (!allSteps || step.id <= 1) return base;
  const pool = [];
  allSteps
    .filter((s) => s.id < step.id)
    .forEach((s) => {
      s.cards.forEach((c, i) => {
        if (['qcm', 'duel', 'clickword', 'axes'].includes(c.type)) {
          pool.push({ ...shuffleCard(c), _uid: `rev_${s.id}_${i}`, _isRetry: false, _isReview: true, _reviewFrom: s.id, _reviewTitle: s.title });
        }
      });
    });
  if (pool.length === 0) return base;
  // Choix déterministe qui tourne selon l'étape : les rappels changent d'une étape à l'autre
  const picks = [];
  const startIdx = (step.id * 3) % pool.length;
  for (let k = 0; k < pool.length && picks.length < 2; k++) {
    const cand = pool[(startIdx + k * Math.max(1, Math.floor(pool.length / 2))) % pool.length];
    if (!picks.some((x) => x._uid === cand._uid) && !picks.some((x) => x.natureId === cand.natureId)) picks.push(cand);
  }
  for (let k = 0; k < pool.length && picks.length < 2; k++) {
    const cand = pool[(startIdx + k) % pool.length];
    if (!picks.some((x) => x._uid === cand._uid)) picks.push(cand);
  }
  const queue = [...base];
  // Un rappel au tiers du parcours, un autre avant la dernière carte (souvent l'ardoise finale)
  const pos1 = Math.min(3, queue.length - 1);
  queue.splice(pos1, 0, picks[0]);
  if (picks[1]) queue.splice(Math.max(pos1 + 2, queue.length - 1), 0, picks[1]);
  return queue;
}

function StepPlayer({ step, totalSteps, allSteps, onClose, onComplete, onRecordResult, onContextChange, onNextStep }) {
  const [queue, setQueue] = useState(() => buildStepQueue(step, allSteps));
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [axesSelection, setAxesSelection] = useState({});
  const [axesSubmitted, setAxesSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [ardoiseRevealed, setArdoiseRevealed] = useState(false);
  const [ardoiseChecked, setArdoiseChecked] = useState({});
  const [ardoiseTimerOn, setArdoiseTimerOn] = useState(false);
  const [ardoiseSeconds, setArdoiseSeconds] = useState(0);
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [seenIds, setSeenIds] = useState({});

  useEffect(() => {
    setQueue(buildStepQueue(step, allSteps));
    setIndex(0);
    setFinished(false);
    setSelectedOpt(null);
    setAxesSelection({});
    setAxesSubmitted(false);
    setShowHint(false);
    setArdoiseRevealed(false);
    setArdoiseChecked({});
    setArdoiseTimerOn(false);
    setArdoiseSeconds(0);
    setFirstTryCorrect(0);
    setSeenIds({});
  }, [step]);

  const card = queue[index];
  const interactiveTotal = useMemo(() => buildStepQueue(step, allSteps).filter((c) => c.type !== 'memo').length, [step, allSteps]);

  useEffect(() => {
    if (!ardoiseTimerOn || ardoiseRevealed || card?.type !== 'ardoise') return;
    const id = setInterval(() => setArdoiseSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [ardoiseTimerOn, ardoiseRevealed, card]);

  useEffect(() => {
    if (finished || !card) {
      onContextChange({ screen: `Étape ${step.id} terminée (${step.title})`, exercise: null });
      return;
    }
    if (card.type === 'memo') {
      onContextChange({ screen: `Étape ${step.id} : ${step.title} (Mémo)`, exercise: null });
      return;
    }
    if (card.type === 'ardoise') {
      onContextChange({
        screen: `Étape ${step.id} : ${step.title} (Exercice sur ardoise)`,
        exercise: { type: 'ardoise', sentence: card.prompt, target: card.title, prompt: card.prompt, options: card.checklist, userChoice: null, correctAnswer: card.checklist.join(' ; ') }
      });
      return;
    }
    if (card.type === 'axes') {
      const expectedStr = formatAxesSummary(card.axes);
      const userStr = axesSubmitted
        ? formatAxesSummary(card.axes, axesSelection)
        : null;
      onContextChange({
        screen: `Étape ${step.id} : ${step.title}`,
        exercise: {
          type: 'axes',
          sentence: card.sentence || '',
          target: '',
          prompt: card.prompt,
          options: card.axes.map((a) => a.options.join(' / ')),
          userChoice: userStr,
          correctAnswer: expectedStr,
          explanation: card.explanationRight
        }
      });
      return;
    }
    const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
    const optionsList = card.type === 'clickword' ? card.tokens : card.options;
    onContextChange({
      screen: `Étape ${step.id} : ${step.title}`,
      exercise: {
        type: card.type,
        sentence: card.type === 'duel' ? `A : ${card.sentenceA} | B : ${card.sentenceB}` : card.type === 'clickword' ? card.tokens.join(' ') : card.sentence || '',
        target: card.target || card.word || '',
        prompt: card.prompt,
        options: optionsList,
        userChoice: selectedOpt !== null ? optionsList[selectedOpt] : null,
        correctAnswer: optionsList[correctIdx],
        explanation: card.explanationRight
      }
    });
  }, [step, card, finished, selectedOpt, axesSubmitted, axesSelection, onContextChange]);

  const goNext = useCallback(
    (shouldRepeat = false) => {
      let nextQueue = queue;
      if (shouldRepeat && card) {
        nextQueue = [...queue, { ...card, _uid: `${card._uid}_r${queue.length}`, _isRetry: true }];
        setQueue(nextQueue);
      }
      if (index + 1 >= nextQueue.length) {
        setFinished(true);
        onComplete();
      } else {
        setIndex((i) => i + 1);
        setSelectedOpt(null);
        setAxesSelection({});
        setAxesSubmitted(false);
        setShowHint(false);
        setArdoiseRevealed(false);
        setArdoiseChecked({});
        setArdoiseTimerOn(false);
        setArdoiseSeconds(0);
      }
    },
    [queue, card, index, onComplete]
  );

  const handleArdoiseDecision = useCallback(
    (isMastered) => {
      if (!card) return;
      const baseId = card._uid.split('_r')[0];
      if (!seenIds[baseId]) {
        setSeenIds((prev) => ({ ...prev, [baseId]: true }));
        if (isMastered) setFirstTryCorrect((n) => n + 1);
      }
      onRecordResult(
        card.natureId,
        isMastered,
        !isMastered
          ? {
              sentence: card.prompt,
              target: card.title,
              chosen: 'À revoir sur ardoise',
              correct: card.checklist[0] || card.title,
              natureId: card.natureId
            }
          : null
      );
      goNext(!isMastered);
    },
    [card, seenIds, onRecordResult, goNext]
  );

  const handleAnswer = useCallback(
    (choiceIdx) => {
      if (selectedOpt !== null || !card) return;
      setSelectedOpt(choiceIdx);
      const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
      const isRight = choiceIdx === correctIdx;
      const optionsList = card.type === 'clickword' ? card.tokens : card.options;

      const baseId = card._uid.split('_r')[0];
      if (!seenIds[baseId]) {
        setSeenIds((prev) => ({ ...prev, [baseId]: true }));
        if (isRight) setFirstTryCorrect((n) => n + 1);
      }

      onRecordResult(
        card.natureId,
        isRight,
        !isRight
          ? {
              sentence: card.type === 'duel' ? `${card.sentenceA} / ${card.sentenceB}` : card.type === 'clickword' ? card.tokens.join(' ') : card.sentence || card.prompt,
              target: card.target || card.word || '',
              chosen: optionsList[choiceIdx],
              correct: optionsList[correctIdx],
              natureId: card.natureId
            }
          : null
      );
    },
    [selectedOpt, card, seenIds, onRecordResult]
  );

  const allAxesPicked =
    card?.type === 'axes' &&
    Array.isArray(card.axes) &&
    card.axes.every((_, idx) => axesSelection[idx] !== undefined);

  const axesAllRight =
    card?.type === 'axes' &&
    Array.isArray(card.axes) &&
    card.axes.every((ax, idx) => axesSelection[idx] === ax.answer);

  const handleSubmitAxes = useCallback(() => {
    if (!card || card.type !== 'axes' || axesSubmitted || !allAxesPicked) return;
    setAxesSubmitted(true);
    const isRight = card.axes.every((ax, idx) => axesSelection[idx] === ax.answer);

    const baseId = card._uid.split('_r')[0];
    if (!seenIds[baseId]) {
      setSeenIds((prev) => ({ ...prev, [baseId]: true }));
      if (isRight) setFirstTryCorrect((n) => n + 1);
    }

    onRecordResult(
      card.natureId,
      isRight,
      !isRight
        ? {
            sentence: card.sentence,
            target: card.prompt,
            chosen: formatAxesSummary(card.axes, axesSelection),
            correct: formatAxesSummary(card.axes),
            natureId: card.natureId
          }
        : null
    );
  }, [card, axesSubmitted, allAxesPicked, axesSelection, seenIds, onRecordResult]);

  useEffect(() => {
    if (finished || !card) return;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (card.type === 'memo' && e.key === 'Enter') {
        e.preventDefault();
        goNext(false);
        return;
      }
      if (card.type === 'axes') {
        if (e.key.toLowerCase() === 'h' && !axesSubmitted && card.hint) {
          e.preventDefault();
          setShowHint((h) => !h);
          return;
        }
        if (e.key === 'Enter') {
          e.preventDefault();
          if (!axesSubmitted && allAxesPicked) handleSubmitAxes();
          else if (axesSubmitted) goNext(!axesAllRight);
        }
        return;
      }
      if (e.key.toLowerCase() === 'h' && selectedOpt === null && card.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
        return;
      }
      if ((card.type === 'qcm' || card.type === 'duel') && selectedOpt === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < card.options.length) handleAnswer(idx);
      } else if (selectedOpt !== null && e.key === 'Enter') {
        e.preventDefault();
        const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
        goNext(selectedOpt !== correctIdx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, card, selectedOpt, axesSubmitted, allAxesPicked, axesAllRight, goNext, handleAnswer, handleSubmitAxes]);

  const progressPct = finished ? 100 : Math.round((index / queue.length) * 100);
  const correctIdx =
    card && card.type !== 'memo' && card.type !== 'ardoise' && card.type !== 'axes'
      ? card.type === 'clickword' ? card.correctIndex : card.answer
      : -1;
  const optionsList =
    card && card.type !== 'memo' && card.type !== 'ardoise' && card.type !== 'axes'
      ? card.type === 'clickword' ? card.tokens : card.options
      : [];
  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col pb-20">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-3 sm:pb-4 flex items-center gap-3 sm:gap-4">
        <button onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1C1917] transition">
          <X className="w-4 h-4" /> Quitter
        </button>
        <div className="flex-1 h-2 bg-stone-200/80 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-medium text-stone-400 tabular-nums">
          {finished ? queue.length : index + 1}/{queue.length}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          {finished ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-6 shadow-xs">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <Check className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#1C1917]">Étape {step.id} terminée !</h2>
                <p className="text-sm text-stone-500 mt-1">
                  Réussi du premier coup : {firstTryCorrect} / {interactiveTotal}
                </p>
              </div>
              <div className="space-y-2.5 pt-2 max-w-sm mx-auto">
                <button
                  onClick={onNextStep}
                  className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition inline-flex items-center justify-center gap-2"
                >
                  {step.id < totalSteps ? 'Étape suivante' : 'Passer à l\'Examen'}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={onClose} className="w-full py-3 rounded-2xl text-stone-500 hover:bg-stone-100 text-sm font-medium transition">
                  Retour au parcours
                </button>
              </div>
            </div>
          ) : card.type === 'memo' ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-7 sm:p-8 space-y-6 shadow-xs">
              <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                {card.tag}
              </span>
              <h2 className="text-2xl font-bold text-[#1C1917]">{card.title}</h2>
              <p className="text-sm sm:text-base text-stone-700 whitespace-pre-line leading-relaxed">
                {card.body}
              </p>
              {card.tip && (
                <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/70 flex gap-3 text-sm text-amber-900">
                  <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <span>{card.tip}</span>
                </div>
              )}
              <button
                onClick={() => goNext(false)}
                className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold transition inline-flex items-center justify-center gap-2"
              >
                Commencer les exercices <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : card.type === 'ardoise' ? (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit cet exercice sur ardoise pour bien ancrer
                </div>
              )}
              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-6 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                    <PenTool className="w-3.5 h-3.5" /> {card.title}
                  </span>

                  {!ardoiseRevealed && (
                    <button
                      type="button"
                      onClick={() => setArdoiseTimerOn((t) => !t)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition ${
                        ardoiseTimerOn
                          ? 'bg-stone-100 border-stone-300 text-[#1C1917]'
                          : 'bg-white border-[#E7E5E0] text-stone-400 hover:text-stone-600'
                      }`}
                    >
                      <Timer className="w-3.5 h-3.5" />
                      {ardoiseTimerOn ? formatTime(ardoiseSeconds) : 'Chrono'}
                    </button>
                  )}
                </div>

                <p className="text-base sm:text-lg font-medium text-[#1C1917] leading-relaxed whitespace-pre-line">{card.prompt}</p>

                {!ardoiseRevealed ? (
                  <button
                    onClick={() => setArdoiseRevealed(true)}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                  >
                    J'ai écrit sur mon ardoise — Vérifier
                  </button>
                ) : (
                  <div className="space-y-4 pt-2 border-t border-[#E7E5E0]">
                    <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                      Coche ce que tu as bien écrit sur ton ardoise :
                    </div>
                    <div className="space-y-2">
                      {card.checklist.map((item, idx) => {
                        const isChecked = Boolean(ardoiseChecked[idx]);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setArdoiseChecked((c) => ({ ...c, [idx]: !c[idx] }))}
                            className={`w-full text-left p-3.5 rounded-2xl border text-sm transition flex items-start gap-3 ${
                              isChecked
                                ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                                : 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-700 hover:border-stone-300'
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition ${
                                isChecked ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-stone-300'
                              }`}
                            >
                              {isChecked && <Check className="w-3.5 h-3.5" />}
                            </div>
                            <span>{item}</span>
                          </button>
                        );
                      })}
                    </div>

                    {card.tip && (
                      <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                        💡 {card.tip}
                      </div>
                    )}

                    <InlineSheetDrawer natureId={card.natureId} />

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <button
                        onClick={() => handleArdoiseDecision(false)}
                        className="py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-semibold text-sm transition"
                      >
                        À revoir
                      </button>
                      <button
                        onClick={() => handleArdoiseDecision(true)}
                        className="py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                      >
                        C'est bon !
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : card.type === 'axes' ? (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit tes erreurs pour bien ancrer
                </div>
              )}
              {card._isReview && !card._isRetry && (
                <div className="text-center text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  Réactivation — rappel de l'étape {card._reviewFrom} : {card._reviewTitle}
                </div>
              )}

              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 sm:p-8 space-y-5 shadow-xs">
                <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-2 leading-relaxed">
                  {card.sentence}
                </div>

                <p className="text-sm sm:text-base font-semibold text-stone-600 text-center">{card.prompt}</p>

                <div className="space-y-2.5">
                  {card.axes.map((ax, axIdx) => {
                    const picked = axesSelection[axIdx];
                    const cols = ax.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
                    return (
                      <div key={axIdx} className="space-y-1">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 px-1">
                          {ax.label}
                        </div>
                        <div className={`grid ${cols} gap-2`}>
                          {ax.options.map((opt, optIdx) => {
                            const isSelected = picked === optIdx;
                            let cls = isSelected
                              ? 'bg-indigo-600 border-indigo-600 text-white font-semibold shadow-xs'
                              : 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-300 hover:bg-indigo-50/40';
                            if (axesSubmitted) {
                              if (optIdx === ax.answer) {
                                cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                              } else if (isSelected) {
                                cls = 'bg-amber-50 border-amber-400 text-amber-950 line-through';
                              } else {
                                cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-400';
                              }
                            }
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={axesSubmitted}
                                onClick={() => setAxesSelection((prev) => ({ ...prev, [axIdx]: optIdx }))}
                                className={`px-3 py-3 rounded-2xl border text-xs sm:text-sm transition active:scale-[0.98] text-center ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {!axesSubmitted && (
                  <div className="space-y-3 pt-1">
                    <button
                      type="button"
                      disabled={!allAxesPicked}
                      onClick={handleSubmitAxes}
                      className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-35 text-white font-semibold text-sm transition active:scale-[0.98]"
                    >
                      Valider mes choix
                    </button>

                    {card.hint && (
                      <div className="text-center">
                        <button
                          type="button"
                          onClick={() => setShowHint((h) => !h)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          {showHint ? (
                            'Masquer l\'indice'
                          ) : (
                            <>
                              Indice & méthode <span className="hidden sm:inline">(H)</span>
                            </>
                          )}
                        </button>
                        {showHint && (
                          <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                            <strong>Méthode :</strong> {card.hint}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {axesSubmitted && (
                <FeedbackBlock
                  isCorrect={axesAllRight}
                  correctLabel={formatAxesSummary(card.axes)}
                  explanationRight={card.explanationRight}
                  explanationWrong={card.explanationWrong}
                  testTip={card.testTip}
                  natureId={card.natureId}
                  onContinue={() => goNext(!axesAllRight)}
                />
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit tes erreurs pour bien ancrer
                </div>
              )}
              {card._isReview && !card._isRetry && (
                <div className="text-center text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  Réactivation — rappel de l'étape {card._reviewFrom} : {card._reviewTitle}
                </div>
              )}

              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 sm:p-8 space-y-5 sm:space-y-6 shadow-xs">
                {card.type === 'duel' && (
                  <div className="space-y-3">
                    <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600 text-center">
                      Duel de piège{card.word ? ` — Indice : « ${card.word} »` : ''}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-base sm:text-lg text-[#1C1917]">
                      <span className="text-xs font-bold text-stone-400 mr-2">A</span>
                      {renderHighlighted(card.sentenceA, card.word)}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-base sm:text-lg text-[#1C1917]">
                      <span className="text-xs font-bold text-stone-400 mr-2">B</span>
                      {renderHighlighted(card.sentenceB, card.word)}
                    </div>
                  </div>
                )}

                {card.type === 'qcm' && card.sentence && (
                  <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-3 leading-relaxed">
                    {renderHighlighted(card.sentence, card.target)}
                  </div>
                )}

                <p className="text-base font-semibold text-stone-700 text-center">{card.prompt}</p>

                {(card.type === 'qcm' || card.type === 'duel') && (
                  <div className="space-y-2.5">
                    {card.options.map((opt, idx) => {
                      const answered = selectedOpt !== null;
                      let cls = 'bg-white border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400 hover:bg-indigo-50/30';
                      if (answered) {
                        if (idx === card.answer) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                        else if (idx === selectedOpt) cls = 'bg-amber-50 border-amber-400 text-amber-950';
                        else cls = 'bg-white border-[#E7E5E0] text-stone-400';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border text-sm sm:text-base transition active:scale-[0.99] flex items-center justify-between gap-2 ${cls}`}
                        >
                          <span>{opt}</span>
                          <span className="hidden sm:inline text-xs text-stone-400 font-mono">{idx + 1}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {card.type === 'clickword' && (
                  <div className="flex flex-wrap justify-center gap-2.5 py-3">
                    {card.tokens.map((tok, idx) => {
                      const answered = selectedOpt !== null;
                      let cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400 hover:bg-indigo-50';
                      if (answered) {
                        if (idx === card.correctIndex) cls = 'bg-emerald-100 border-emerald-500 text-emerald-900';
                        else if (idx === selectedOpt) cls = 'bg-amber-100 border-amber-400 text-amber-950';
                        else cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-400';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`px-4 py-2.5 rounded-2xl border text-lg font-medium transition ${cls}`}
                        >
                          {tok}
                        </button>
                      );
                    })}
                  </div>
                )}

                {selectedOpt === null && card.hint && (
                  <div className="pt-1 text-center">
                    <button
                      type="button"
                      onClick={() => setShowHint((h) => !h)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      {showHint ? (
                        'Masquer l\'indice'
                      ) : (
                        <>
                          Indice & méthode <span className="hidden sm:inline">(H)</span>
                        </>
                      )}
                    </button>
                    {showHint && (
                      <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                        <strong>Méthode :</strong> {card.hint}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {selectedOpt !== null && (
                <FeedbackBlock
                  isCorrect={selectedOpt === correctIdx}
                  correctLabel={optionsList[correctIdx]}
                  explanationRight={card.explanationRight}
                  explanationWrong={card.explanationWrong}
                  testTip={card.testTip}
                  natureId={card.natureId}
                  onContinue={() => goNext(selectedOpt !== correctIdx)}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// 9. ONGLET FICHES (ACCORDÉON + MODE MASQUER + 4 COUPLES + EMPHATIQUE)
// ============================================================================

const PHRASES_COUPLES_OVERVIEW = [
  { id: '1', left: 'Phonogramme', right: 'transcrit un son' },
  { id: '2', left: 'Morphogramme', right: 'marque genre, nombre, famille' },
  { id: '3', left: 'Logogramme', right: 'distingue les homophones' }
];

function SheetsView({ topic }) {
  const [openId, setOpenId] = useState(null);
  const [hideMode, setHideMode] = useState(false);
  const [revealed, setRevealed] = useState({});

  useEffect(() => {
    setOpenId(null);
    setRevealed({});
  }, [topic]);

  const toggleRow = (key) => {
    if (!hideMode) return;
    setRevealed((r) => ({ ...r, [key]: !r[key] }));
  };

  const sheetsSource = topic === 'natures' ? NATURES_SHEETS : PHRASES_SHEETS;
  const pitfallsSource = topic === 'natures' ? CLASSIC_PITFALLS_MEMO : PHRASES_PITFALLS_MEMO;

  const renderGroup = (title, colorClass, category) => (
    <div className="space-y-3">
      <h2 className={`text-xs font-bold uppercase tracking-wider px-1 ${colorClass}`}>{title}</h2>
      <div className="space-y-2.5">
        {sheetsSource.filter((s) => s.category === category).map((sheet) => {
          const isOpen = openId === sheet.id;
          return (
            <div key={sheet.id} className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
              <button
                onClick={() => setOpenId(isOpen ? null : sheet.id)}
                className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
              >
                <div className="pr-2">
                  <div className="font-semibold text-[#1C1917]">{sheet.name}</div>
                  <div className="text-xs text-stone-500 mt-0.5">{sheet.summary}</div>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4 text-stone-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-stone-400 shrink-0" />}
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-2 border-t border-[#E7E5E0]/70 space-y-2.5">
                  {sheet.items.map((item, idx) => {
                    const rowKey = `${sheet.id}_${idx}`;
                    const isHidden = hideMode && !revealed[rowKey];
                    return (
                      <div
                        key={idx}
                        onClick={() => toggleRow(rowKey)}
                        className={`p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]/80 ${hideMode ? 'cursor-pointer hover:border-indigo-300' : ''}`}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-semibold text-sm text-[#1C1917]">{item.title}</span>
                          <span className="text-xs text-stone-500">{item.desc}</span>
                        </div>
                        {isHidden ? (
                          <div className="mt-2 text-xs text-indigo-600 font-medium">
                            Clique pour révéler la règle et l'exemple...
                          </div>
                        ) : (
                          <div className="mt-2 space-y-1">
                            <div className="text-xs font-mono text-stone-700 bg-white px-2.5 py-1.5 rounded-xl border border-[#E7E5E0]/70">
                              {item.words}
                            </div>
                            <div className="text-xs text-stone-600 italic">Ex : {item.example}</div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                  {sheet.pitfalls && (
                    <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                      <strong>Piège à éviter :</strong> {sheet.pitfalls}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1917]">Fiches de cours</h1>
          <p className="text-sm text-stone-500 mt-1">
            100 % fidèles à ton cours d'orthographe ({topic === 'natures' ? 'Phonèmes et phonologie' : 'Le système orthographique'}).
          </p>
        </div>
        <button
          onClick={() => {
            setHideMode((h) => !h);
            setRevealed({});
          }}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border transition ${
            hideMode
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white text-stone-600 border-[#E7E5E0] hover:border-stone-300'
          }`}
        >
          {hideMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          Mode révision {hideMode ? 'actif' : '(masquer)'}
        </button>
      </div>

      {topic === 'natures' ? (
        <>
          {renderGroup('Phonèmes, voyelles et consonnes', 'text-indigo-600', 'variable')}
          {renderGroup('Syllabes, e caduc et graphies', 'text-emerald-600', 'invariable')}
        </>
      ) : (
        <>
          <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 space-y-4">
            <div className="space-y-2 text-xs sm:text-sm text-stone-700 leading-relaxed">
              <div>
                <strong className="text-[#1C1917]">Phonogramme</strong> : graphème qui transcrit un son.
              </div>
              <div>
                <strong className="text-[#1C1917]">Morphogramme</strong> : marque le genre, le nombre ou la famille du mot. <strong className="text-[#1C1917]">Logogramme</strong> : distingue les homophones.
              </div>
            </div>
            <div className="space-y-1.5 pt-1">
              {PHRASES_COUPLES_OVERVIEW.map((c) => (
                <div
                  key={c.id}
                  className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 py-2 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs font-medium text-[#1C1917]"
                >
                  <span className="text-right">{c.left}</span>
                  <span className="text-indigo-500 font-bold">↔</span>
                  <span className="text-left">{c.right}</span>
                </div>
              ))}
              <div className="flex items-center justify-center gap-2 px-3 py-2 rounded-2xl bg-indigo-50/60 border border-indigo-200/70 text-xs font-medium text-indigo-950">
                <span className="font-semibold">Famille de mots</span>
                <span className="text-indigo-500">·</span>
                <span className="text-stone-600">même radical, sens voisin</span>
              </div>
            </div>
          </div>
          {renderGroup('I. Graphèmes et phonogrammes', 'text-indigo-600', 'type')}
          {renderGroup('II. Morphogrammes, logogrammes et erreurs', 'text-emerald-600', 'forme')}
        </>
      )}

      <div className="space-y-3 pt-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-amber-700 px-1">
          {topic === 'natures'
            ? 'Mémo des pièges classiques (Phonèmes)'
            : 'Mémo des pièges classiques (Système orthographique)'}
        </h2>
        <div className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
          <button
            onClick={() => setOpenId(openId === 'pitfalls' ? null : 'pitfalls')}
            className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
          >
            <div>
              <div className="font-semibold text-[#1C1917]">
                {topic === 'natures' ? 'Les pièges incontournables sur les phonèmes' : 'Les pièges incontournables sur le système orthographique'}
              </div>
              <div className="text-xs text-stone-500 mt-0.5">
                {topic === 'natures'
                  ? 'lettre ou phonème, syllabe graphique ou phonique, sourde ou sonore...'
                  : 'phonogramme ou morphogramme, valeur auxiliaire ou zéro, homophones...'}
              </div>
            </div>
            {openId === 'pitfalls' ? <ChevronUp className="w-4 h-4 text-stone-400" /> : <ChevronDown className="w-4 h-4 text-stone-400" />}
          </button>

          {openId === 'pitfalls' && (
            <div className="px-5 pb-5 pt-2 border-t border-[#E7E5E0]/70 space-y-2.5">
              {pitfallsSource.map((p, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs space-y-1">
                  <div className="font-bold text-indigo-800">{p.word}</div>
                  <div className="text-stone-700">• {p.caseA}</div>
                  <div className="text-stone-700">• {p.caseB}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


// ============================================================================
// 10. ONGLET EXAMEN (3 ÉVALUATIONS SIMPLES + BARRE DE CHARGEMENT)
// ============================================================================

function ExamLoadingScreen({ title, done, onCancel }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (done) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [done]);

  const statusText = done
    ? 'Prêt !'
    : seconds < 8
    ? 'Analyse du parcours…'
    : seconds < 25
    ? 'Création du nouveau questionnaire…'
    : 'Vérification des questions et corrigés…';

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-[#E7E5E0] p-7 sm:p-8 space-y-6 shadow-xs">
        <div className="space-y-1 text-center">
          <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            {title}
          </div>
          <h2 className="text-xl font-bold text-[#1C1917]">
            Préparation de l'évaluation
          </h2>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full border-4 border-stone-200 border-t-indigo-600 animate-spin" />
          <div className="text-xs text-stone-500">
            {statusText}
          </div>
          {!done && seconds >= 30 && (
            <div className="text-[11px] text-stone-400 text-center">
              Ça peut prendre un moment, l'IA rédige et vérifie chaque question.
            </div>
          )}
        </div>

        <div className="text-center pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-2xl text-xs font-medium text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition"
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
}

function ExamIntroView({ evaluations, onStart }) {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">Évaluations /20</h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          20 questions par évaluation, avec correction détaillée et fiches liées.
        </p>
      </div>

      <div className="space-y-3">
        {EVAL_CATALOG.map((item, idx) => {
          const meta = evaluations?.[item.id] || DEFAULT_EVAL_META;
          const doneOnce = (meta.attempts || 0) > 0;
          const isGeneral = item.id === 'general';

          return (
            <div
              key={item.id}
              className={`p-5 rounded-3xl border transition duration-200 ${
                isGeneral
                  ? 'bg-white border-indigo-200 shadow-xs'
                  : 'bg-white/90 border-[#E7E5E0] hover:bg-white'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
                      doneOnce
                        ? 'bg-emerald-100 text-emerald-700'
                        : isGeneral
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-stone-100 text-stone-600'
                    }`}
                  >
                    {doneOnce ? <Check className="w-4 h-4" /> : idx + 1}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-[#1C1917] text-sm sm:text-base">
                        {item.title}
                      </span>
                      {meta.bestScore !== null && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                          Record : {meta.bestScore}/20
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onStart(item.id)}
                  className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5 ${
                    isGeneral
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      : 'bg-[#1C1917] hover:bg-stone-800 text-white'
                  }`}
                >
                  {doneOnce ? 'Nouveau sujet' : 'Commencer'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}



function isExamAnswerCorrect(item, ans) {
  if (!item) return false;
  if (item.type === 'axes') {
    if (!ans || typeof ans !== 'object') return false;
    return item.axes.every((ax, idx) => ans[idx] === ax.answer);
  }
  return ans === item.answer;
}

function ExamPlayer({
  mode,
  examTitle,
  initialQuestions: rawQuestions,
  isRetryErrors,
  onClose,
  onRecordResult,
  onContextChange,
  onFinish,
  onRetryErrors,
  onNewEvaluation
}) {
  const initialQuestions = useMemo(() => (rawQuestions || []).map(shuffleCard), [rawQuestions]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [draftAxes, setDraftAxes] = useState({});
  const [finished, setFinished] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [correctionMode, setCorrectionMode] = useState(null); // 'immediate' | 'end'
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    setIndex(0);
    setAnswers({});
    setDraftAxes({});
    setFinished(false);
    setShowHint(false);
    setCorrectionMode(null);
    setFeedback(null);
  }, [initialQuestions]);

  const q = initialQuestions[index];
  const getQuestionPrompt = useCallback((item) => {
    if (item?.prompt) return item.prompt;
    if (item?.target) return `À propos de « ${item.target} » : quelle est la bonne réponse ?`;
    return 'Quelle est la bonne réponse ?';
  }, []);

  useEffect(() => {
    if (finished || !q) {
      onContextChange({ screen: `Évaluation « ${examTitle} » terminée`, exercise: null });
      return;
    }
    const isAxes = q.type === 'axes';
    onContextChange({
      screen: `Évaluation « ${examTitle} » (Question ${index + 1}/${initialQuestions.length})`,
      exercise: {
        type: isAxes ? 'axes' : 'exam',
        sentence: q.sentence,
        target: q.target || '',
        prompt: getQuestionPrompt(q),
        options: isAxes ? q.axes.map((a) => a.options.join(' / ')) : q.options,
        userChoice: null,
        correctAnswer: isAxes ? formatAxesSummary(q.axes) : q.options[q.answer],
        explanation: q.expRight
      }
    });
  }, [finished, q, index, initialQuestions.length, examTitle, onContextChange, getQuestionPrompt]);

  const advanceWithAnswer = useCallback(
    (recordedAns, isRight, chosenStr, correctStr) => {
      onRecordResult(
        q.natureId,
        isRight,
        !isRight
          ? {
              sentence: q.sentence,
              target: q.target || getQuestionPrompt(q),
              chosen: chosenStr,
              correct: correctStr,
              natureId: q.natureId
            }
          : null
      );
      const updated = { ...answers, [index]: recordedAns };
      setAnswers(updated);
      if (correctionMode === 'immediate') {
        setFeedback({ isRight, chosenStr, correctStr });
        return;
      }
      setDraftAxes({});
      setShowHint(false);
      if (index + 1 >= initialQuestions.length) {
        const finalScore = initialQuestions.reduce(
          (acc, item, i) => acc + (isExamAnswerCorrect(item, updated[i]) ? 1 : 0),
          0
        );
        setFinished(true);
        onFinish(finalScore);
      } else {
        setIndex((i) => i + 1);
      }
    },
    [answers, index, initialQuestions, q, onFinish, onRecordResult, getQuestionPrompt, correctionMode]
  );

  const continueAfterFeedback = useCallback(() => {
    setFeedback(null);
    setDraftAxes({});
    setShowHint(false);
    if (index + 1 >= initialQuestions.length) {
      const finalScore = initialQuestions.reduce(
        (acc, item, i) => acc + (isExamAnswerCorrect(item, answers[i]) ? 1 : 0),
        0
      );
      setFinished(true);
      onFinish(finalScore);
    } else {
      setIndex((i) => i + 1);
    }
  }, [answers, index, initialQuestions, onFinish]);

  const handlePick = useCallback(
    (optIdx) => {
      const isRight = optIdx === q.answer;
      advanceWithAnswer(optIdx, isRight, q.options[optIdx], q.options[q.answer]);
    },
    [q, advanceWithAnswer]
  );

  const allDraftAxesPicked =
    q?.type === 'axes' &&
    Array.isArray(q.axes) &&
    q.axes.every((_, idx) => draftAxes[idx] !== undefined);

  const handleSubmitDraftAxes = useCallback(() => {
    if (!q || q.type !== 'axes' || !allDraftAxesPicked) return;
    const isRight = q.axes.every((ax, idx) => draftAxes[idx] === ax.answer);
    const chosenStr = formatAxesSummary(q.axes, draftAxes);
    const correctStr = formatAxesSummary(q.axes);
    advanceWithAnswer({ ...draftAxes }, isRight, chosenStr, correctStr);
  }, [q, allDraftAxesPicked, draftAxes, advanceWithAnswer]);

  useEffect(() => {
    if (finished || !q || correctionMode === null) return;
    const onKeyDown = (e) => {
      if (feedback) {
        if (e.key === 'Enter') {
          e.preventDefault();
          continueAfterFeedback();
        }
        return;
      }
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key.toLowerCase() === 'h' && q.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
        return;
      }
      if (q.type === 'axes') {
        if (e.key === 'Enter' && allDraftAxesPicked) {
          e.preventDefault();
          handleSubmitDraftAxes();
        }
        return;
      }
      if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < q.options.length) handlePick(idx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, q, allDraftAxesPicked, handlePick, handleSubmitDraftAxes, correctionMode, feedback, continueAfterFeedback]);

  const score = initialQuestions.reduce((acc, item, i) => acc + (isExamAnswerCorrect(item, answers[i]) ? 1 : 0), 0);
  const wrongItems = initialQuestions.filter((item, i) => !isExamAnswerCorrect(item, answers[i]));
  const progressPct = finished ? 100 : Math.round(((index + 1) / initialQuestions.length) * 100);

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col pb-24">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-3 sm:pb-4 flex items-center gap-3 sm:gap-4">
        <button onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1C1917] transition">
          <X className="w-4 h-4" /> Quitter
        </button>
        <div className="flex-1 h-2 bg-stone-200/80 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-medium text-stone-400 tabular-nums">
          {finished ? initialQuestions.length : index + 1}/{initialQuestions.length}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          {finished ? (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-5 shadow-xs">
                <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                  {isRetryErrors ? 'Rattrapage des erreurs' : examTitle}
                </div>
                <div className="text-5xl font-bold text-indigo-600">
                  {score} <span className="text-2xl text-stone-300">/ {initialQuestions.length}</span>
                </div>
                <div className="space-y-2.5 pt-2 max-w-sm mx-auto">
                  {wrongItems.length > 0 && (
                    <button
                      onClick={() => onRetryErrors(wrongItems)}
                      className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition inline-flex items-center justify-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Rejouer uniquement mes erreurs ({wrongItems.length})
                    </button>
                  )}
                  <button
                    onClick={onNewEvaluation}
                    className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition inline-flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Nouvelle évaluation
                  </button>
                  <button onClick={onClose} className="w-full py-2.5 rounded-2xl text-stone-500 hover:text-stone-800 text-sm transition">
                    Retour aux évaluations
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-stone-500 px-1">Correction détaillée</h3>
                {initialQuestions.map((item, i) => {
                  const isOk = isExamAnswerCorrect(item, answers[i]);
                  const isAxes = item.type === 'axes';
                  const userLabel = isAxes
                    ? formatAxesSummary(item.axes, answers[i])
                    : item.options[answers[i]];
                  const correctLabel = isAxes
                    ? formatAxesSummary(item.axes)
                    : item.options[item.answer];
                  return (
                    <div key={i} className="bg-white rounded-3xl border border-[#E7E5E0] p-5 space-y-2.5 text-sm">
                      <div className="flex items-start justify-between gap-3">
                        <div className="font-medium text-[#1C1917]">{renderHighlighted(item.sentence, item.target)}</div>
                        {isOk ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : <XCircle className="w-5 h-5 text-amber-600 shrink-0" />}
                      </div>
                      {item.prompt && <div className="text-xs text-stone-500">{item.prompt}</div>}
                      {!isOk && <div className="text-xs text-amber-800">Ta réponse : {userLabel}</div>}
                      <div className="text-xs font-semibold text-emerald-700">Bonne réponse : {correctLabel}</div>
                      <p className="text-xs text-stone-600">{isOk ? item.expRight : `${item.expWrong} ${item.expRight}`}</p>
                      <div className="text-xs text-stone-500">💡 {item.testTip}</div>
                      <InlineSheetDrawer natureId={item.natureId} />
                    </div>
                  );
                })}
              </div>
            </div>
          ) : correctionMode === null ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-5 shadow-xs text-center">
              <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">{examTitle}</div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1C1917]">Comment veux-tu la correction ?</h2>
              <div className="space-y-2.5 pt-1">
                <button
                  onClick={() => setCorrectionMode('immediate')}
                  className="w-full py-4 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition text-left"
                >
                  Au fur et à mesure
                  <span className="block text-xs font-normal text-indigo-100 mt-0.5">Tu vois la bonne réponse et l'explication après chaque question, pour apprendre de tes erreurs tout de suite.</span>
                </button>
                <button
                  onClick={() => setCorrectionMode('end')}
                  className="w-full py-4 px-5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold transition text-left"
                >
                  À la fin, comme un vrai examen
                  <span className="block text-xs font-normal text-stone-300 mt-0.5">Aucun retour avant la dernière question, puis la correction détaillée complète.</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-6 shadow-xs">
              {mode === 'general' && (
                <div className="text-center">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-500 text-[11px] font-medium">
                    {PHRASES_SHEET_IDS.has(q.natureId) ? 'Système orthographique' : 'Phonèmes'}
                  </span>
                </div>
              )}
              <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-3 leading-relaxed">
                {renderHighlighted(q.sentence, q.target)}
              </div>
              <p className="text-sm font-semibold text-stone-500 text-center">
                {getQuestionPrompt(q)}
              </p>

              {q.type === 'axes' ? (
                <div className="space-y-4">
                  <div className="space-y-2.5">
                    {q.axes.map((ax, axIdx) => {
                      const picked = draftAxes[axIdx];
                      const cols = ax.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
                      return (
                        <div key={axIdx} className="space-y-1">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 px-1">
                            {ax.label}
                          </div>
                          <div className={`grid ${cols} gap-2`}>
                            {ax.options.map((opt, optIdx) => {
                              const isSelected = picked === optIdx;
                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  disabled={!!feedback}
                                  onClick={() => setDraftAxes((prev) => ({ ...prev, [axIdx]: optIdx }))}
                                  className={`px-3 py-3 rounded-2xl border text-xs sm:text-sm transition active:scale-[0.98] text-center ${
                                    feedback && optIdx === ax.answer
                                      ? 'bg-emerald-600 border-emerald-600 text-white font-semibold shadow-xs'
                                      : feedback && isSelected
                                      ? 'bg-amber-500 border-amber-500 text-white font-semibold shadow-xs'
                                      : isSelected
                                      ? 'bg-indigo-600 border-indigo-600 text-white font-semibold shadow-xs'
                                      : 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-300 hover:bg-indigo-50/40'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {!feedback && (
                  <button
                    type="button"
                    disabled={!allDraftAxesPicked}
                    onClick={handleSubmitDraftAxes}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-35 text-white font-semibold text-sm transition active:scale-[0.98]"
                  >
                    Valider mes choix
                  </button>
                  )}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {q.options.map((opt, idx) => (
                    <button
                      key={idx}
                      disabled={!!feedback}
                      onClick={() => handlePick(idx)}
                      className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border text-sm sm:text-base transition flex items-center justify-between gap-2 ${
                        feedback && idx === q.answer
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
                          : feedback && answers[index] === idx
                          ? 'border-amber-500 bg-amber-50 text-amber-900'
                          : 'border-[#E7E5E0] hover:border-indigo-400 hover:bg-indigo-50/40 text-[#1C1917] active:scale-[0.99]'
                      }`}
                    >
                      <span>{opt}</span>
                      <span className="hidden sm:inline text-xs text-stone-400 font-mono">{idx + 1}</span>
                    </button>
                  ))}
                </div>
              )}

              {feedback && (
                <div className={`rounded-2xl border p-4 sm:p-5 space-y-2 text-sm ${feedback.isRight ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
                  <div className={`font-bold ${feedback.isRight ? 'text-emerald-800' : 'text-amber-800'}`}>
                    {feedback.isRight ? 'Exact !' : 'Pas tout à fait.'}
                  </div>
                  {!feedback.isRight && <div className="text-xs text-amber-800">Ta réponse : {feedback.chosenStr}</div>}
                  <div className="text-xs font-semibold text-emerald-700">Bonne réponse : {feedback.correctStr}</div>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">{feedback.isRight ? q.expRight : `${q.expWrong || ''} ${q.expRight || ''}`}</p>
                  {q.testTip && <div className="text-xs text-stone-500">💡 {q.testTip}</div>}
                  <button
                    onClick={continueAfterFeedback}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition inline-flex items-center justify-center gap-2"
                  >
                    {index + 1 >= initialQuestions.length ? 'Voir mon résultat' : 'Question suivante'} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {q.hint && (
                <div className="pt-1 text-center">
                  <button onClick={() => setShowHint((h) => !h)} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition">
                    <HelpCircle className="w-3.5 h-3.5" /> {showHint ? 'Masquer l\'indice' : 'Indice & méthode (H)'}
                  </button>
                  {showHint && (
                    <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                      <strong>Méthode :</strong> {q.hint}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// 11. ASSISTANT DISCRET (GÉNÉRATEUR DE QCM À LA VOLÉE + MARKDOWN PROPRE)
// ============================================================================

function ChatQcmCard({ qcm, onAnswered, onFollowUp }) {
  const [picked, setPicked] = useState(null);

  const handleChoose = (idx) => {
    if (picked !== null) return;
    setPicked(idx);
    onAnswered(idx === qcm.correctIndex, qcm.options[idx]);
  };

  return (
    <div className="mt-2 p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] space-y-2.5 text-xs">
      {qcm.nature && (
        <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
          Exercice sur mesure · {qcm.nature}
        </div>
      )}
      {qcm.phrase && (
        <div className="text-sm font-medium text-[#1C1917] leading-relaxed">
          {renderEqualHighlighted(qcm.phrase)}
        </div>
      )}
      <div className="font-semibold text-stone-700">{renderInlineMarkdown(qcm.question)}</div>
      <div className="space-y-1.5">
        {qcm.options.map((opt, idx) => {
          let cls = 'bg-white border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400';
          if (picked !== null) {
            if (idx === qcm.correctIndex) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
            else if (idx === picked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
            else cls = 'bg-white border-[#E7E5E0] text-stone-400';
          }
          return (
            <button
              key={idx}
              disabled={picked !== null}
              onClick={() => handleChoose(idx)}
              className={`w-full text-left px-3 py-2 rounded-xl border transition ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="space-y-2">
          <div
            className={`p-2.5 rounded-xl border text-[11px] space-y-1 ${
              picked === qcm.correctIndex
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <div className="font-bold">
              {picked === qcm.correctIndex ? 'Bonne réponse !' : `Pas tout à fait — Bonne réponse : ${qcm.options[qcm.correctIndex]}`}
            </div>
            {qcm.explication && <MarkdownText text={qcm.explication} />}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => onFollowUp(`Crée-moi un autre QCM sur ce même point (${qcm.nature}) avec une nouvelle phrase.`)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-indigo-300 text-[11px] text-stone-600 transition"
            >
              Un autre sur ce point
            </button>
            <button
              type="button"
              onClick={() => onFollowUp(`Explique-moi autrement la règle de ce QCM (${qcm.nature}) avec une astuce simple.`)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-indigo-300 text-[11px] text-stone-600 transition"
            >
              Explique autrement
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function FloatingAssistant({ topic, liveContext, progress, onRecordResult, apiKey, onOpenKeyModal }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      rawText: 'Bonjour ! Je suis là si tu bloques sur un exercice d\'orthographe (phonèmes, syllabes, graphèmes), si tu veux comprendre un piège ou t\'entraîner sur un point précis.',
      segments: [{ type: 'text', content: 'Bonjour ! Je suis là si tu bloques sur un exercice d\'orthographe (phonèmes, syllabes, graphèmes), si tu veux comprendre un piège ou t\'entraîner sur un point précis.' }]
    }
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  const buildSystemPrompt = useCallback(() => {
    const activeSteps = topic === 'natures' ? STEPS_DATA : PHRASES_STEPS_DATA;

    const statsEntries = Object.entries(progress.stats).map(([id, s]) => {
      const total = s.right + s.wrong;
      const rate = total > 0 ? Math.round((s.right / total) * 100) : 100;
      const sheet = ALL_SHEETS.find((n) => n.id === id);
      return { id, name: sheet ? sheet.name : id, right: s.right, wrong: s.wrong, rate };
    });
    const weak = statsEntries.filter((e) => e.wrong > 0).sort((a, b) => a.rate - b.rate).slice(0, 3);

    const statsSummary = statsEntries.length
      ? statsEntries.map((e) => `${e.name}: ${e.right}/${e.right + e.wrong} (${e.rate}%)`).join(', ')
      : 'Aucune statistique enregistrée.';

    const weakSummary = weak.length
      ? weak.map((w) => `${w.name} (${w.rate}% de réussite)`).join(', ')
      : 'Aucune lacune détectée pour le moment.';

    const errorsSummary = progress.recentErrors.length
      ? progress.recentErrors
          .map((e, i) => `${i + 1}. "${e.sentence}" (cible: "${e.target}") -> choisi "${e.chosen}", attendu "${e.correct}" (${e.natureId})`)
          .join('\n')
      : 'Aucune erreur récente.';

    const currentExoSummary = liveContext.exercise
      ? `Exercice affiché : "${liveContext.exercise.sentence}" | Cible : "${liveContext.exercise.target}" | Consigne : "${liveContext.exercise.prompt}" | Choix : ${(liveContext.exercise.options || []).join(', ')} | Réponse élève : ${liveContext.exercise.userChoice || 'pas encore répondu'} | Bonne réponse : ${liveContext.exercise.correctAnswer}`
      : 'Aucun exercice affiché à l\'écran.';

    return `Tu es un tuteur d'orthographe française calme, précis, concis et bienveillant intégré dans la plateforme "OrthoMaître".
Tu aides un étudiant de L1 Licence professorat des écoles (ISFEC Bretagne) à réviser l'orthographe pour son partiel, à partir de son cours.

RÉFÉRENTIEL EXACT DU COURS :
- Phonème = plus petit son qui distingue le sens (sac/lac) ; 36 phonèmes ; lettre ≠ phonème.
- API : 16 phonèmes vocaliques (12 oraux, 4 nasaux), consonnes sourdes/sonores, occlusives/constrictives, semi-consonnes [j], [w], [ɥ].
- Syllabe = attaque + noyau + coda ; ouverte/fermée ; syllabes graphiques ≠ phoniques ; e caduc.
- Graphème = unité graphique minimale ; digramme, trigramme, signe diacritique.
- Plurisystème de Catach : phonogrammes, morphogrammes grammaticaux et lexicaux, logogrammes grammaticaux et lexicaux.
- Valeurs des lettres : de base, de position, auxiliaire, zéro. Erreurs d'élèves selon Catach.
- Chapitre actif : ${topic === 'natures' ? 'Phonèmes et phonologie' : 'Le système orthographique'}
- Écran actif : ${liveContext.screen}
- Étapes du parcours terminées dans ce chapitre : ${progress.completedSteps.length}/${activeSteps.length} (${progress.completedSteps.join(', ') || 'aucune'})
- ${currentExoSummary}
- Statistiques : ${statsSummary}
- Notions les plus faibles : ${weakSummary}
- 10 dernières erreurs :
${errorsSummary}

PROTOCOLE DE CRÉATION DE QCM INTERACTIFS :
Dès que l'élève te demande un exercice, un QCM, de s'entraîner, ou que tu estimes utile de tester un point précis sur ses lacunes (dans le chapitre actif par défaut), INVENTE toi-même un QCM original en utilisant STRICTEMENT ce format exact :
[[QCM]]
QUESTION: La consigne courte
PHRASE: La phrase complète avec le mot cible entouré de ==mot== si pertinent (facultatif si question pure de cours ou portant sur toute la phrase)
OPTIONS: Choix 1 | Choix 2 | Choix 3 | Choix 4
REPONSE: 0
NATURE: Nom de la notion travaillée (ex: Phonème, Graphème, Morphogramme...)
EXPLICATION: Explication claire et rigoureuse + test infaillible pour retenir
[[/QCM]]
(REPONSE est l'index 0, 1, 2 ou 3 de la bonne réponse dans OPTIONS. Vérifie toujours que REPONSE correspond exactement au bon choix !)`;
  }, [topic, liveContext, progress]);

  const sendMessage = async (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg = { role: 'user', rawText: trimmed, segments: [{ type: 'text', content: trimmed }] };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const replyRaw = await callGeminiWithBackoff(buildSystemPrompt(), newMessages.slice(-10), apiKey);
      const segments = parseAssistantResponse(replyRaw);
      setMessages((prev) => [...prev, { role: 'assistant', rawText: replyRaw, segments }]);
    } catch (err) {
      const isNoKey = err?.message === 'NO_API_KEY';
      const errText = isNoKey
        ? 'Aucune clé API n\'est configurée. Clique sur l\'icône clé en haut pour en ajouter une.'
        : 'Désolé, je n\'ai pas réussi à joindre l\'assistant pour le moment. Vérifie ta clé ou réessaie dans un instant.';
      setMessages((prev) => [...prev, { role: 'assistant', rawText: errText, segments: [{ type: 'text', content: errText }] }]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-20 right-4 sm:bottom-5 sm:right-5 z-30 inline-flex items-center gap-2 px-4 py-2.5 sm:px-3.5 sm:py-2 rounded-full bg-[#1C1917] sm:bg-white/95 border border-[#1C1917] sm:border-[#E7E5E0] text-white sm:text-stone-600 hover:sm:text-[#1C1917] hover:sm:border-stone-300 shadow-md sm:shadow-xs text-xs font-semibold sm:font-medium transition active:scale-95"
        aria-label="Ouvrir l'assistant d'aide"
      >
        <MessageCircle className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-white/80 sm:text-stone-400" />
        Aide
      </button>
    );
  }

  return (
    <div className="fixed inset-0 sm:inset-auto sm:bottom-5 sm:right-5 z-50 sm:w-[380px] sm:h-[540px] sm:max-h-[82vh] bg-white sm:rounded-3xl sm:border border-[#E7E5E0] shadow-xl flex flex-col overflow-hidden">
      <div className="px-4 py-3.5 sm:py-3 border-b border-[#E7E5E0] flex items-center justify-between bg-[#FAF9F6]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-indigo-600 sm:text-stone-400" />
          <span className="text-sm sm:text-xs font-semibold text-[#1C1917]">Assistant orthographe</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onOpenKeyModal?.()}
            className="p-1.5 sm:p-1 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            title="Clé API"
            aria-label="Configurer la clé API"
          >
            <Key className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
          <button
            onClick={() => setOpen(false)}
            className="p-1.5 sm:p-1 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            aria-label="Fermer"
          >
            <X className="w-5 h-5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>

      {!apiKey && (
        <div className="px-4 py-2 bg-stone-50 border-b border-[#E7E5E0] flex items-center justify-between gap-2 text-xs text-stone-600">
          <span>Clé API non configurée.</span>
          <button
            type="button"
            onClick={() => onOpenKeyModal?.()}
            className="px-2.5 py-1 rounded-xl bg-[#1C1917] text-white font-medium text-[11px] shrink-0 active:scale-95 transition"
          >
            Configurer
          </button>
        </div>
      )}

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
            {m.segments.map((seg, sIdx) =>
              seg.type === 'text' ? (
                <div
                  key={sIdx}
                  className={`max-w-[90%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#1C1917] text-white rounded-br-md'
                      : 'bg-[#FAF9F6] border border-[#E7E5E0] text-[#1C1917] rounded-bl-md'
                  }`}
                >
                  {m.role === 'user' ? seg.content : <MarkdownText text={seg.content} />}
                </div>
              ) : (
                <div key={sIdx} className="w-full">
                  <ChatQcmCard
                    qcm={seg.qcm}
                    onAnswered={(isRight, chosenLabel) => {
                      const natureId = mapNatureNameToId(seg.qcm.nature, topic);
                      onRecordResult(
                        natureId,
                        isRight,
                        !isRight
                          ? {
                              sentence: seg.qcm.phrase || seg.qcm.question,
                              target: seg.qcm.nature,
                              chosen: chosenLabel,
                              correct: seg.qcm.options[seg.qcm.correctIndex],
                              natureId
                            }
                          : null
                      );
                    }}
                    onFollowUp={(msg) => sendMessage(msg)}
                  />
                </div>
              )
            )}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-xs text-stone-400 px-2">
            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Réflexion...
          </div>
        )}
      </div>

      <div className="p-3 border-t border-[#E7E5E0] bg-[#FAF9F6]/70 space-y-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              sendMessage(
                liveContext.exercise
                  ? 'Aide-moi sur l\'exercice affiché sans me donner tout de suite la réponse.'
                  : 'Par quoi me conseilles-tu de commencer dans ce chapitre ?'
              )
            }
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            {liveContext.exercise ? 'Aide sur cet exo' : 'Conseil révision'}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => sendMessage('Quelles sont mes lacunes actuelles d\'après mes erreurs ?')}
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            Mes lacunes
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              sendMessage(
                topic === 'natures'
                  ? 'Crée-moi un QCM sur mesure sur la morphologie lexicale (mes lacunes ou un piège classique).'
                  : 'Crée-moi un QCM sur mesure sur le système orthographique (mes lacunes ou un piège classique).'
              )
            }
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            Crée-moi un QCM
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pose une question ou demande un exercice..."
            className="flex-1 bg-white border border-[#E7E5E0] rounded-2xl px-3.5 py-2 text-xs text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-400"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-2.5 sm:p-2 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white transition"
            aria-label="Envoyer"
          >
            <Send className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}





// ============================================================================
// 13. GESTION CLÉ API + PARTAGE DOUBLE TECHNO (WEBRTC P2P + RELAIS HTTPS E2EE)
// ============================================================================

function ApiKeyP2PModal({ apiKey, onSaveKey, onClose }) {
  const [mode, setMode] = useState('manual'); // 'manual' | 'receive' | 'share'

  // --- État Partage (Host) ---
  const [shareCode, setShareCode] = useState('');
  const [hostStatus, setHostStatus] = useState('idle'); // 'idle' | 'starting' | 'waiting' | 'error'
  const [hostError, setHostError] = useState('');
  const [copied, setCopied] = useState(false);
  const [pendingReq, setPendingReq] = useState(null); // { reqId, deviceName, conn?, via }
  const [sentCount, setSentCount] = useState(0);
  const hostPeerRef = useRef(null);
  const hostEsRef = useRef(null);
  const hostRelayRef = useRef(null); // { topic, cryptoKey, senderId }
  const seenReqIdsRef = useRef(new Set());

  // --- État Réception (Client) ---
  const [codeInput, setCodeInput] = useState('');
  const [clientStatus, setClientStatus] = useState('idle'); // 'idle' | 'connecting' | 'waiting_approval' | 'success' | 'error'
  const [clientMessage, setClientMessage] = useState('');
  const clientPeerRef = useRef(null);
  const clientEsRef = useRef(null);
  const clientTimeoutRef = useRef(null);
  const clientDoneRef = useRef(false);

  // --- État Manuel ---
  const [manualKey, setManualKey] = useState(apiKey || '');
  const [manualSaved, setManualSaved] = useState(false);

  const cleanupHost = useCallback(() => {
    if (hostPeerRef.current) {
      try {
        hostPeerRef.current.destroy();
      } catch {
        // ignore
      }
      hostPeerRef.current = null;
    }
    if (hostEsRef.current) {
      try {
        hostEsRef.current.close();
      } catch {
        // ignore
      }
      hostEsRef.current = null;
    }
    hostRelayRef.current = null;
    seenReqIdsRef.current.clear();
    setPendingReq(null);
    setHostStatus('idle');
    setShareCode('');
  }, []);

  const cleanupClient = useCallback(() => {
    if (clientTimeoutRef.current) {
      clearTimeout(clientTimeoutRef.current);
      clientTimeoutRef.current = null;
    }
    if (clientPeerRef.current) {
      try {
        clientPeerRef.current.destroy();
      } catch {
        // ignore
      }
      clientPeerRef.current = null;
    }
    if (clientEsRef.current) {
      try {
        clientEsRef.current.close();
      } catch {
        // ignore
      }
      clientEsRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cleanupHost();
      cleanupClient();
    };
  }, [cleanupHost, cleanupClient]);

  const switchMode = (nextMode) => {
    if (nextMode !== 'share') cleanupHost();
    if (nextMode !== 'receive') {
      cleanupClient();
      setClientStatus('idle');
      setClientMessage('');
    }
    setMode(nextMode);
  };

  // --- Démarrer le partage (Double techno : WebRTC + Relais HTTPS/SSE E2EE) ---
  const startSharing = async () => {
    if (!apiKey) {
      setHostError('Ajoute d\'abord ta clé API dans l\'onglet « Ma clé ».');
      setHostStatus('error');
      return;
    }
    cleanupHost();
    setHostError('');
    setHostStatus('starting');

    try {
      const code = generateP2PCode(5);
      const senderId = `host_${Math.random().toString(36).slice(2, 10)}`;
      const { topic, cryptoKey } = await deriveRelayContext(code);
      hostRelayRef.current = { topic, cryptoKey, senderId };

      const handleIncomingRequest = (reqId, deviceName, conn = null) => {
        const key = reqId || `${deviceName}_${Date.now()}`;
        if (seenReqIdsRef.current.has(key)) {
          // Si on reçoit la même demande sur le 2e canal, on attache juste la connexion WebRTC si dispo
          if (conn) {
            setPendingReq((curr) => (curr && curr.reqId === key ? { ...curr, conn } : curr));
          }
          return;
        }
        seenReqIdsRef.current.add(key);
        setPendingReq({
          reqId: key,
          deviceName: typeof deviceName === 'string' ? deviceName : 'Un appareil',
          conn
        });
      };

      // Techno 1 : Relais HTTPS/SSE chiffré de bout en bout (fonctionne sur tous les mobiles 4G/5G/iOS/Android)
      subscribeRelay(topic, cryptoKey, (payload) => {
        if (payload.senderId === senderId) return;
        if (payload.type === 'REQUEST_KEY') handleIncomingRequest(payload.reqId, payload.deviceName, null);
      }).then((sub) => { hostEsRef.current = sub; }).catch(() => {});

      // Dès que le canal HTTPS est prêt, on affiche immédiatement le code (pas besoin d'attendre WebRTC)
      setShareCode(code);
      setHostStatus('waiting');

      // Techno 2 : WebRTC P2P direct (en parallèle, silencieux si bloqué par un réseau mobile/pare-feu)
      loadPeerJS()
        .then((Peer) => {
          if (!hostRelayRef.current || hostRelayRef.current.senderId !== senderId) return;
          const peer = new Peer(`${P2P_PREFIX}${code}`, PEER_CONFIG);
          hostPeerRef.current = peer;
          peer.on('connection', (conn) => {
            conn.on('data', (data) => {
              if (data && data.type === 'REQUEST_KEY') {
                handleIncomingRequest(data.reqId, data.deviceName, conn);
              }
            });
          });
          peer.on('error', () => {
            // Silencieux : le relais HTTPS E2EE reste actif
          });
        })
        .catch(() => {
          // Silencieux : le relais HTTPS E2EE reste actif
        });
    } catch (err) {
      setHostError(err?.message || 'Impossible d\'ouvrir le partage.');
      setHostStatus('error');
    }
  };

  const handleApproveRequest = async () => {
    if (!pendingReq) return;
    const req = pendingReq;
    setPendingReq(null);
    let sent = false;

    // Envoi via WebRTC si connecté
    if (req.conn && req.conn.open) {
      try {
        req.conn.send({ type: 'API_KEY', reqId: req.reqId, apiKey });
        sent = true;
        setTimeout(() => {
          try {
            req.conn.close();
          } catch {
            // ignore
          }
        }, 1200);
      } catch {
        // fallback sur relais
      }
    }

    // Envoi via Relais HTTPS E2EE (garantit la réception sur mobile)
    if (hostRelayRef.current) {
      try {
        const { topic, cryptoKey, senderId } = hostRelayRef.current;
        await sendRelayMessage(topic, cryptoKey, {
          type: 'API_KEY',
          reqId: req.reqId,
          senderId,
          apiKey
        });
        sent = true;
      } catch {
        // ignore si WebRTC a déjà envoyé
      }
    }

    if (sent) {
      setSentCount((c) => c + 1);
    } else {
      setHostError('Échec de l\'envoi. Demande à l\'autre appareil de réessayer.');
    }
  };

  const handleRejectRequest = async () => {
    if (!pendingReq) return;
    const req = pendingReq;
    setPendingReq(null);

    if (req.conn && req.conn.open) {
      try {
        req.conn.send({ type: 'REJECTED', reqId: req.reqId });
        setTimeout(() => {
          try {
            req.conn.close();
          } catch {
            // ignore
          }
        }, 400);
      } catch {
        // ignore
      }
    }
    if (hostRelayRef.current) {
      try {
        const { topic, cryptoKey, senderId } = hostRelayRef.current;
        await sendRelayMessage(topic, cryptoKey, {
          type: 'REJECTED',
          reqId: req.reqId,
          senderId
        });
      } catch {
        // ignore
      }
    }
  };

  const handleCopyCode = async () => {
    if (!shareCode) return;
    try {
      await navigator.clipboard.writeText(shareCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  // --- Demander la clé via code (Double techno : Relais HTTPS/SSE E2EE + WebRTC P2P) ---
  const requestKeyByCode = async (e) => {
    if (e) e.preventDefault();
    const cleaned = codeInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (cleaned.length < 4 || cleaned.length > 5) {
      setClientStatus('error');
      setClientMessage('Entre le code de 4 ou 5 caractères affiché sur l\'autre écran.');
      return;
    }

    cleanupClient();
    clientDoneRef.current = false;
    setClientStatus('connecting');
    setClientMessage('Envoi de la demande...');

    const reqId = `req_${Math.random().toString(36).slice(2, 10)}`;
    const senderId = `client_${Math.random().toString(36).slice(2, 10)}`;
    const deviceName = detectDeviceLabel();

    const finishSuccess = (receivedKey) => {
      if (clientDoneRef.current) return;
      clientDoneRef.current = true;
      onSaveKey(receivedKey.trim());
      setManualKey(receivedKey.trim());
      cleanupClient();
      setClientStatus('success');
      setClientMessage('Clé API reçue et enregistrée sur cet appareil.');
    };

    const finishRejected = () => {
      if (clientDoneRef.current) return;
      clientDoneRef.current = true;
      cleanupClient();
      setClientStatus('error');
      setClientMessage('La demande a été refusée par l\'autre appareil.');
    };

    clientTimeoutRef.current = setTimeout(() => {
      if (clientDoneRef.current) return;
      cleanupClient();
      setClientStatus('error');
      setClientMessage('Aucune réponse : vérifie que le code est exact et que l\'autre écran est ouvert sur « Partager ».');
    }, 30000);

    try {
      const { topic, cryptoKey } = await deriveRelayContext(cleaned);

      // Techno 1 : Relais HTTPS/SSE E2EE (écoute d'abord, puis POST de la demande)
      const sub = await subscribeRelay(topic, cryptoKey, (payload) => {
        if (payload.senderId === senderId) return;
        if (payload.reqId && payload.reqId !== reqId) return;
        if (payload.type === 'API_KEY' && typeof payload.apiKey === 'string' && payload.apiKey.trim()) finishSuccess(payload.apiKey);
        else if (payload.type === 'REJECTED') finishRejected();
      });
      clientEsRef.current = sub;

      // Envoie la demande chiffrée sur le relais HTTPS
      await sendRelayMessage(topic, cryptoKey, {
        type: 'REQUEST_KEY',
        reqId,
        senderId,
        deviceName
      });

      if (!clientDoneRef.current) {
        setClientStatus('waiting_approval');
        setClientMessage('Demande envoyée — valide sur l\'autre écran pour recevoir la clé.');
      }

      // Techno 2 : WebRTC P2P en parallèle (silencieux si bloqué sur mobile)
      loadPeerJS()
        .then((Peer) => {
          if (clientDoneRef.current) return;
          const peer = new Peer(PEER_CONFIG);
          clientPeerRef.current = peer;
          peer.on('open', () => {
            if (clientDoneRef.current) return;
            const conn = peer.connect(`${P2P_PREFIX}${cleaned}`, { reliable: true });
            conn.on('open', () => {
              conn.send({ type: 'REQUEST_KEY', reqId, deviceName });
            });
            conn.on('data', (data) => {
              if (data && data.type === 'API_KEY' && typeof data.apiKey === 'string' && data.apiKey.trim()) {
                finishSuccess(data.apiKey);
              } else if (data && data.type === 'REJECTED') {
                finishRejected();
              }
            });
          });
          peer.on('error', () => {
            // Silencieux : le relais HTTPS E2EE gère la transmission
          });
        })
        .catch(() => {
          // Silencieux
        });
    } catch {
      if (!clientDoneRef.current) {
        cleanupClient();
        setClientStatus('error');
        setClientMessage('Impossible d\'envoyer la demande. Vérifie ta connexion internet.');
      }
    }
  };

  const maskedKey = apiKey
    ? `${apiKey.slice(0, 6)}••••••••${apiKey.slice(-4)}`
    : '';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl border border-[#E7E5E0] shadow-xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E7E5E0] bg-[#FAF9F6] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Key className="w-4 h-4 text-stone-500" />
            <h2 className="font-bold text-sm sm:text-base text-[#1C1917]">Clé API</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            aria-label="Fermer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Onglets */}
        <div className="px-4 pt-3 pb-1 bg-white">
          <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-stone-100 text-xs font-semibold">
            <button
              type="button"
              onClick={() => switchMode('manual')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'manual' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Key className="w-3.5 h-3.5" />
              Ma clé
            </button>
            <button
              type="button"
              onClick={() => switchMode('receive')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'receive' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              Recevoir
            </button>
            <button
              type="button"
              onClick={() => switchMode('share')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'share' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
              Partager
            </button>
          </div>
        </div>

        {/* Contenu */}
        <div className="p-5 overflow-y-auto space-y-4">
          {/* ONGLET MA CLÉ (PAR DÉFAUT) */}
          {mode === 'manual' && (
            <div className="space-y-4">
              {apiKey && (
                <div className="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-mono text-emerald-900 truncate">{maskedKey}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSaveKey('');
                      setManualKey('');
                    }}
                    className="p-1.5 rounded-xl text-rose-600 hover:bg-rose-100 transition shrink-0"
                    title="Supprimer la clé"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-stone-700">Clé API Google Gemini</label>
                <input
                  type="password"
                  value={manualKey}
                  onChange={(e) => {
                    setManualKey(e.target.value);
                    setManualSaved(false);
                  }}
                  placeholder="AIzaSy..."
                  className="w-full px-3.5 py-3 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-sm font-mono text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-500"
                />
                <p className="text-[11px] text-stone-500 leading-relaxed">
                  Stockée uniquement dans ton navigateur (localStorage).
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onSaveKey(manualKey);
                  setManualSaved(true);
                  setTimeout(() => setManualSaved(false), 2000);
                }}
                disabled={!manualKey.trim()}
                className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white font-semibold text-sm transition"
              >
                {manualSaved ? 'Clé enregistrée !' : 'Enregistrer'}
              </button>
            </div>
          )}

          {/* ONGLET RECEVOIR */}
          {mode === 'receive' && (
            <div className="space-y-4">
              <div className="text-xs text-stone-600 leading-relaxed">
                Entre le code à 5 caractères affiché sur un autre appareil connecté pour lui demander sa clé.
              </div>

              <form onSubmit={requestKeyByCode} className="space-y-3">
                <input
                  type="text"
                  inputMode="text"
                  autoCapitalize="characters"
                  autoCorrect="off"
                  spellCheck={false}
                  maxLength={5}
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                  placeholder="EX: K7M9P"
                  disabled={clientStatus === 'connecting' || clientStatus === 'waiting_approval'}
                  className="w-full text-center font-mono text-2xl sm:text-3xl font-bold tracking-[0.25em] py-3.5 px-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-[#1C1917] placeholder:text-stone-300 focus:outline-none focus:border-indigo-500 uppercase"
                />

                <button
                  type="submit"
                  disabled={codeInput.trim().length < 4 || clientStatus === 'connecting' || clientStatus === 'waiting_approval'}
                  className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white font-semibold text-sm transition active:scale-[0.98] inline-flex items-center justify-center gap-2"
                >
                  {clientStatus === 'connecting' || clientStatus === 'waiting_approval' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {clientStatus === 'connecting' ? 'Envoi...' : 'En attente de validation...'}
                    </>
                  ) : (
                    'Demander la clé'
                  )}
                </button>
              </form>

              {clientMessage && (
                <div
                  className={`p-3.5 rounded-2xl border text-xs leading-relaxed flex items-start gap-2.5 ${
                    clientStatus === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : clientStatus === 'error'
                      ? 'bg-rose-50 border-rose-200 text-rose-900'
                      : 'bg-indigo-50 border-indigo-200 text-indigo-900'
                  }`}
                >
                  {clientStatus === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : clientStatus === 'error' ? (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  ) : (
                    <Loader2 className="w-4 h-4 text-indigo-600 animate-spin shrink-0 mt-0.5" />
                  )}
                  <span>{clientMessage}</span>
                </div>
              )}

              {clientStatus === 'success' && (
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                >
                  Fermer
                </button>
              )}
            </div>
          )}

          {/* ONGLET PARTAGER */}
          {mode === 'share' && (
            <div className="space-y-4">
              {!apiKey ? (
                <div className="p-4 rounded-2xl bg-stone-50 border border-[#E7E5E0] text-xs text-stone-600 space-y-2.5">
                  <p>Ajoute d'abord ta clé dans l'onglet <strong>Ma clé</strong> pour pouvoir la partager.</p>
                  <button
                    type="button"
                    onClick={() => switchMode('manual')}
                    className="px-3 py-1.5 rounded-xl bg-[#1C1917] text-white font-semibold text-xs"
                  >
                    Aller à Ma clé
                  </button>
                </div>
              ) : (
                <>
                  <div className="text-xs text-stone-600 leading-relaxed">
                    Affiche un code temporaire pour transmettre ta clé de manière chiffrée à un autre appareil (mobile ou PC).
                  </div>

                  {hostStatus === 'idle' || hostStatus === 'error' ? (
                    <button
                      type="button"
                      onClick={startSharing}
                      className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                    >
                      Générer un code
                    </button>
                  ) : hostStatus === 'starting' ? (
                    <div className="py-6 flex flex-col items-center gap-2 text-xs text-stone-500">
                      <Loader2 className="w-5 h-5 animate-spin text-stone-500" />
                      Préparation...
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="p-5 rounded-3xl bg-[#FAF9F6] border border-[#E7E5E0] text-center space-y-2.5">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                          Code à saisir sur l'autre appareil
                        </div>
                        <div className="font-mono text-3xl sm:text-4xl font-bold tracking-[0.28em] text-[#1C1917] select-all pl-2">
                          {shareCode}
                        </div>
                        <div className="flex items-center justify-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={handleCopyCode}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-xs font-medium text-stone-600 transition"
                          >
                            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                            {copied ? 'Copié' : 'Copier'}
                          </button>
                          <button
                            type="button"
                            onClick={cleanupHost}
                            className="px-3 py-1.5 rounded-full bg-white border border-[#E7E5E0] hover:border-rose-200 text-xs font-medium text-stone-500 hover:text-rose-600 transition"
                          >
                            Arrêter
                          </button>
                        </div>
                      </div>

                      {pendingReq ? (
                        <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 space-y-3">
                          <div className="flex items-start gap-2.5">
                            <Smartphone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                            <div className="text-xs text-indigo-950">
                              <div className="font-bold">Demande reçue</div>
                              <p className="mt-0.5">
                                <strong>{pendingReq.deviceName}</strong> demande ta clé API.
                              </p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={handleRejectRequest}
                              className="py-2.5 rounded-xl bg-white border border-stone-200 text-stone-700 font-semibold text-xs hover:bg-stone-50 transition"
                            >
                              Refuser
                            </button>
                            <button
                              type="button"
                              onClick={handleApproveRequest}
                              className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition"
                            >
                              Accepter et envoyer
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-2 text-xs text-stone-500 py-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          En attente d'une demande...
                        </div>
                      )}

                      {sentCount > 0 && (
                        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          Clé transmise ({sentCount} appareil{sentCount > 1 ? 's' : ''}).
                        </div>
                      )}
                    </div>
                  )}

                  {hostError && (
                    <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
                      {hostError}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
