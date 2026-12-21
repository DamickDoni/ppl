// Trainingsplan – hier Übungen, Sätze und Pausen anpassen.
const PLAN = [
  {
    "key": "push",
    "title": "Push",
    "exercises": [
      {
        "id": "chest-press-machine",
        "name": "Brustpresse (Maschine / konvergierend)",
        "sets": "3 × 8–12",
        "maxSets": 3,
        "rpe": "7–8",
        "rest": "2–3 Min.",
        "how": "Sitz so einstellen, dass die Griffe auf Brusthöhe sind. Rücken am Polster, nach vorn drücken, langsam zurück.",
        "links": [
          "https://workoutgen.app/de/programs/push-pull-legs/",
          "https://de.myprotein.com/thezone/training/push-pull-legs-trainingsplan-maximaler-muskelaufbau/",
          "https://www.youtube.com/shorts/PSy7gzQ9MLc"
        ]
      },
      {
        "id": "smith-machine-incline-bench-press",
        "name": "Schrägbankdrücken (Multipresse)",
        "sets": "3 × 8–12",
        "maxSets": 3,
        "rpe": "7–8",
        "rest": "2–3 Min.",
        "how": "Bank auf 30–45° stellen. Stange kontrolliert zur oberen Brust senken, dann hochdrücken.",
        "links": []
      },
      {
        "id": "machine-shoulder-press",
        "name": "Schulterdrücken (Maschine)",
        "sets": "3 × 8–12",
        "maxSets": 3,
        "rpe": "8",
        "rest": "2 Min.",
        "how": "Griffe auf Schulterhöhe, Rumpf anspannen. Nach oben drücken, kontrolliert bis Schulterhöhe senken.",
        "links": [
          "https://www.bodybuilding-depot.de/magazin/push-pull-legs-trainingsplan-split"
        ]
      },
      {
        "id": "pec-deck",
        "name": "Butterfly / Pec Deck (Maschine)",
        "sets": "2–3 × 12–15",
        "maxSets": 3,
        "rpe": "8–9",
        "rest": "90 Sek.",
        "how": "Ellbogen leicht gebeugt. Griffe vor der Brust zusammenführen, kurz halten, langsam öffnen.",
        "links": [
          "https://www.youtube.com/shorts/PSy7gzQ9MLc"
        ]
      },
      {
        "id": "cable-lateral-raise",
        "name": "Seitheben (Kabelzug)",
        "sets": "3–4 × 12–15",
        "maxSets": 4,
        "rpe": "8–9",
        "rest": "60–90 Sek.",
        "how": "Seitlich zum unteren Kabel stehen, Arm bis Schulterhöhe heben, ohne Schwung. Beide Seiten.",
        "links": [
          "https://workoutgen.app/de/programs/push-pull-legs/",
          "https://www.youtube.com/shorts/PSy7gzQ9MLc"
        ]
      },
      {
        "id": "tricep-pushdown",
        "name": "Trizepsdrücken (Kabelzug)",
        "sets": "3 × 10–15",
        "maxSets": 3,
        "rpe": "8–9",
        "rest": "60–90 Sek.",
        "how": "Ellbogen fest am Körper. Arme ganz strecken, langsam zurück.",
        "links": [
          "https://www.instagram.com/reel/DGJOEN5NYGI/?hl=de",
          "https://www.bodybuilding-depot.de/magazin/push-pull-legs-trainingsplan-split",
          "https://www.youtube.com/shorts/PSy7gzQ9MLc"
        ]
      }
    ]
  },
  {
    "key": "pull",
    "title": "Pull",
    "exercises": [
      {
        "id": "lat-pulldown",
        "name": "Latzug (Maschine / Kabelturm)",
        "sets": "3 × 8–12",
        "maxSets": 3,
        "rpe": "7–8",
        "rest": "2–3 Min.",
        "how": "Oberschenkel fixieren. Stange zur oberen Brust ziehen, Ellbogen nach unten führen.",
        "links": [
          "https://www.youtube.com/watch?v=rGCt2pCLzRo",
          "https://www.bodybuilding-depot.de/magazin/push-pull-legs-trainingsplan-split",
          "https://www.youtube.com/shorts/PSy7gzQ9MLc"
        ]
      },
      {
        "id": "seated-cable-row",
        "name": "Rudern sitzend (Kabelzug, eng / neutral)",
        "sets": "3 × 8–12",
        "maxSets": 3,
        "rpe": "7–8",
        "rest": "2–3 Min.",
        "how": "Aufrecht sitzen. Griff zum Bauch ziehen, Schulterblätter zusammen, Arme kontrolliert strecken.",
        "links": [
          "https://workoutgen.app/de/programs/push-pull-legs/",
          "https://www.bodybuilding-depot.de/magazin/push-pull-legs-trainingsplan-split",
          "https://www.youtube.com/shorts/PSy7gzQ9MLc"
        ]
      },
      {
        "id": "chest-supported-machine-row",
        "name": "Brustgestütztes Rudern / T-Bar-Maschine (breiter Griff)",
        "sets": "2–3 × 10–12",
        "maxSets": 3,
        "rpe": "8",
        "rest": "2 Min.",
        "how": "Brust bleibt am Polster. Ellbogen nach hinten außen ziehen, langsam zurück.",
        "links": [
          "https://www.youtube.com/watch?v=rGCt2pCLzRo",
          "https://www.youtube.com/shorts/PSy7gzQ9MLc"
        ]
      },
      {
        "id": "machine-reverse-fly",
        "name": "Reverse Butterfly (Maschine)",
        "sets": "3 × 12–15",
        "maxSets": 3,
        "rpe": "8–9",
        "rest": "60–90 Sek.",
        "how": "Mit der Brust zum Polster sitzen. Arme fast gestreckt nach hinten führen.",
        "links": [
          "https://www.bodybuilding-depot.de/magazin/push-pull-legs-trainingsplan-split",
          "https://www.youtube.com/shorts/PSy7gzQ9MLc"
        ]
      },
      {
        "id": "cable-curl",
        "name": "Bizepscurls (Kabelzug)",
        "sets": "3 × 10–15",
        "maxSets": 3,
        "rpe": "8–9",
        "rest": "60–90 Sek.",
        "how": "Ellbogen am Körper. Stange zu den Schultern curlen, langsam senken.",
        "links": [
          "https://www.bodybuilding-depot.de/magazin/push-pull-legs-trainingsplan-split",
          "https://www.youtube.com/shorts/PSy7gzQ9MLc"
        ]
      },
      {
        "id": "cable-hammer-curl",
        "name": "Hammercurls (Kabelzug, Seil) – Ergänzung",
        "sets": "2–3 × 10–12",
        "maxSets": 3,
        "rpe": "8–9",
        "rest": "60–90 Sek.",
        "how": "Seil mit neutralem Griff (Daumen oben) hochziehen, Ellbogen bleiben am Körper.",
        "links": []
      }
    ]
  },
  {
    "key": "beine",
    "title": "Beine",
    "exercises": [
      {
        "id": "leg-press",
        "name": "Beinpresse (45° / Schlitten)",
        "sets": "3 × 8–12",
        "maxSets": 3,
        "rpe": "7–8",
        "rest": "2–3 Min.",
        "how": "Füße schulterbreit. Tief senken, solange der untere Rücken anliegt. Knie oben nicht durchdrücken.",
        "links": [
          "https://www.bodybuilding-depot.de/magazin/push-pull-legs-trainingsplan-split",
          "https://www.youtube.com/shorts/PSy7gzQ9MLc"
        ]
      },
      {
        "id": "seated-leg-curl",
        "name": "Beinbeuger sitzend (Maschine)",
        "sets": "3 × 10–12",
        "maxSets": 3,
        "rpe": "8",
        "rest": "90–120 Sek.",
        "how": "Knie auf Höhe der Drehachse. Fersen nach unten hinten ziehen, langsam zurück.",
        "links": [
          "https://www.mcfit.com/fitness-blog/articles/training/push-pull-beine-trainingsplan",
          "https://www.bodybuilding-depot.de/magazin/push-pull-legs-trainingsplan-split",
          "https://www.youtube.com/shorts/PSy7gzQ9MLc"
        ]
      },
      {
        "id": "hack-squat",
        "name": "Hackenschmidt-Kniebeuge",
        "sets": "2–3 × 8–12",
        "maxSets": 3,
        "rpe": "7–8",
        "rest": "2–3 Min.",
        "how": "Rücken und Schultern am Polster. Kontrolliert tief beugen, über den ganzen Fuß hochdrücken.",
        "links": [
          "https://www.mcfit.com/fitness-blog/articles/training/push-pull-beine-trainingsplan",
          "https://www.youtube.com/watch?v=VdlTFZj_kIg&t=327"
        ]
      },
      {
        "id": "leg-extension",
        "name": "Beinstrecker (Maschine)",
        "sets": "3 × 12–15",
        "maxSets": 3,
        "rpe": "8–9",
        "rest": "90 Sek.",
        "how": "Knie auf Höhe der Drehachse. Beine strecken, oben kurz halten.",
        "links": [
          "https://www.mcfit.com/fitness-blog/articles/training/push-pull-beine-trainingsplan",
          "https://www.youtube.com/watch?v=-78zimSRPaE&t=384",
          "https://www.youtube.com/shorts/PSy7gzQ9MLc"
        ]
      },
      {
        "id": "machine-calf-raise",
        "name": "Wadenheben (Maschine stehend)",
        "sets": "3–4 × 10–15",
        "maxSets": 4,
        "rpe": "8–9",
        "rest": "60–90 Sek.",
        "how": "Fußballen auf der Kante. Fersen tief senken, dann so hoch wie möglich.",
        "links": [
          "https://www.mcfit.com/fitness-blog/articles/training/push-pull-beine-trainingsplan",
          "https://www.youtube.com/watch?v=-78zimSRPaE&t=384",
          "https://www.bodybuilding-depot.de/magazin/push-pull-legs-trainingsplan-split",
          "https://www.youtube.com/shorts/PSy7gzQ9MLc"
        ]
      },
      {
        "id": "cable-crunch",
        "name": "Cable Crunch",
        "sets": "3 × 10–15",
        "maxSets": 3,
        "rpe": "8",
        "rest": "60–90 Sek.",
        "how": "Kniend, Seil an der Stirn. Wirbelsäule einrollen, Hüfte bleibt still.",
        "links": [
          "https://www.instagram.com/reel/DGJOEN5NYGI/?hl=de",
          "https://www.youtube.com/shorts/PSy7gzQ9MLc"
        ]
      }
    ]
  }
];
