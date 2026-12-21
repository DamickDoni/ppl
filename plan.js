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
        ],
        "free": {
          "id": "db-bench-press",
          "name": "Kurzhantel-Bankdrücken",
          "how": "Flach auf der Bank, Füße fest am Boden. Hanteln neben die Brust senken, dann hochdrücken."
        },
        "alt": {
          "id": "hammer-chest-press",
          "name": "Brustpresse mit Scheiben (Hammer Strength, sitzend oder liegend)",
          "photos": [
            [
              "hammer-chest-press-seated",
              "Sitzend"
            ],
            [
              "hammer-chest-press-flat",
              "Liegend"
            ]
          ],
          "how": "Scheiben auf beiden Seiten gleich laden. Schulterblätter ans Polster, Griffe hochdrücken bzw. nach vorn drücken und langsam zurückführen."
        }
      },
      {
        "id": "smith-machine-incline-bench-press",
        "name": "Schrägbankdrücken (Multipresse)",
        "sets": "3 × 8–12",
        "maxSets": 3,
        "rpe": "7–8",
        "rest": "2–3 Min.",
        "how": "Bank auf 30–45° stellen. Stange kontrolliert zur oberen Brust senken, dann hochdrücken.",
        "links": [],
        "free": {
          "id": "incline-db-press",
          "name": "Kurzhantel-Schrägbankdrücken",
          "how": "Bank auf 30–45°. Hanteln kontrolliert zur oberen Brust senken und hochdrücken."
        },
        "alt": {
          "id": "assisted-dips",
          "name": "Dips an der Dip-Maschine (assistiert)",
          "how": "Leicht nach vorn lehnen, beugen und hochdrücken. Trifft eher die untere Brust als Schrägbankdrücken."
        }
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
        ],
        "free": {
          "id": "seated-db-press",
          "name": "Kurzhantel-Schulterdrücken sitzend",
          "how": "Lehne fast senkrecht. Hanteln von Schulterhöhe nach oben drücken, ohne ins Hohlkreuz zu gehen."
        },
        "alt": {
          "id": "smith-machine-shoulder-press",
          "name": "Schulterdrücken an der Multipresse",
          "how": "Stange von Schulterhöhe nach oben drücken, Rumpf anspannen."
        }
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
        ],
        "free": {
          "id": "db-fly",
          "name": "Fliegende mit Kurzhanteln",
          "how": "Flach auf der Bank, Ellbogen leicht gebeugt. Arme weit öffnen, bis die Brust dehnt, dann im Bogen schließen."
        },
        "alt": {
          "id": "cable-fly",
          "name": "Fliegende am Kabelzug",
          "how": "Ellbogen leicht gebeugt, Griffe im Bogen vor dem Körper zusammenführen."
        }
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
        ],
        "free": {
          "id": "lateral-raise",
          "name": "Seitheben mit Kurzhanteln",
          "how": "Beide Arme seitlich bis Schulterhöhe heben, ohne Schwung. Langsam senken."
        },
        "alt": {
          "id": "plate-loaded-lateral-raise",
          "name": "Seithebe-Maschine",
          "how": "Arme seitlich bis Schulterhöhe heben, langsam senken."
        }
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
        ],
        "free": {
          "id": "seated-dumbbell-tricep-extension",
          "name": "Trizepsdrücken über Kopf (Kurzhantel)",
          "how": "Sitzend die Hantel mit beiden Händen hinter den Kopf senken, Ellbogen nach oben, dann strecken."
        },
        "alt": {
          "id": "machine-triceps-extension",
          "name": "Trizepsmaschine",
          "how": "Oberarme auf dem Polster lassen, Arme strecken, langsam zurück."
        }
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
        ],
        "free": {
          "id": "pull-up",
          "name": "Klimmzüge (Körpergewicht)",
          "how": "Aus dem Hang hochziehen, bis das Kinn über der Stange ist. Zu schwer: Klimmzugmaschine oder Band nutzen."
        },
        "alt": {
          "id": "v-bar-lat-pulldown",
          "name": "Latzug mit engem Griff (V-Griff)",
          "how": "V-Griff zur oberen Brust ziehen, Ellbogen nah am Körper."
        }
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
        ],
        "free": {
          "id": "bent-over-db-row",
          "name": "Vorgebeugtes Kurzhantelrudern",
          "how": "Hüfte beugen, Rücken gerade. Hanteln zur Hüfte ziehen, langsam senken."
        },
        "alt": {
          "id": "chest-supported-smith-machine-row",
          "name": "Brustgestütztes Rudern an der Multipresse",
          "how": "Brust auf der Schrägbank, Stange zum Bauch ziehen."
        }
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
        ],
        "free": {
          "id": "chest-supported-db-row",
          "name": "Brustgestütztes Kurzhantelrudern",
          "how": "Bäuchlings auf die Schrägbank. Ellbogen nach hinten außen ziehen."
        },
        "alt": {
          "id": "wide-grip-seated-cable-row",
          "name": "Rudern am Kabelzug mit breitem Griff",
          "how": "Aufrecht sitzen, breite Stange zum Oberbauch ziehen."
        }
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
        ],
        "free": {
          "id": "dumbbell-reverse-fly",
          "name": "Vorgebeugtes Seitheben (Reverse Fly)",
          "how": "Oberkörper weit vorbeugen. Arme fast gestreckt zur Seite heben, leichtes Gewicht."
        },
        "alt": {
          "id": "face-pull",
          "name": "Face Pulls am Kabelzug",
          "how": "Seil zum Gesicht ziehen und die Enden auseinanderführen, Ellbogen hoch."
        }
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
        ],
        "free": {
          "id": "ez-bar-curl",
          "name": "SZ-Stangen-Curls",
          "how": "Ellbogen am Körper. Stange ohne Schwung zu den Schultern curlen."
        },
        "alt": {
          "id": "machine-bicep-curl",
          "name": "Bizepsmaschine",
          "how": "Oberarme auf dem Polster, curlen und langsam senken."
        }
      },
      {
        "id": "cable-hammer-curl",
        "name": "Hammercurls (Kabelzug, Seil) – Ergänzung",
        "sets": "2–3 × 10–12",
        "maxSets": 3,
        "rpe": "8–9",
        "rest": "60–90 Sek.",
        "how": "Seil mit neutralem Griff (Daumen oben) hochziehen, Ellbogen bleiben am Körper.",
        "links": [],
        "free": {
          "id": "hammer-curl",
          "name": "Hammercurls mit Kurzhanteln",
          "how": "Daumen zeigen nach oben. Hanteln hochcurlen, Ellbogen bleiben am Körper."
        },
        "alt": {
          "id": "machine-preacher-curl",
          "name": "Scott-Curl-Maschine",
          "how": "Oberarme flach auf dem Polster, ohne Schwung curlen."
        }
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
        ],
        "free": {
          "id": "squat",
          "name": "Kniebeuge mit Langhantel",
          "how": "Stange auf dem oberen Rücken. Tief beugen, Rücken gerade, Knie in Richtung der Zehen."
        },
        "alt": {
          "id": "horizontal-leg-press",
          "name": "Horizontale Beinpresse",
          "how": "Füße schulterbreit, tief beugen, Knie nicht durchdrücken."
        }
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
        ],
        "free": {
          "id": "dumbbell-romanian-deadlift",
          "name": "Rumänisches Kreuzheben (Kurzhanteln)",
          "how": "Knie leicht gebeugt, Hüfte nach hinten schieben, Rücken gerade, dann aufrichten. Trainiert ebenfalls die Beinrückseite."
        },
        "alt": {
          "id": "leg-curl",
          "name": "Beinbeuger liegend",
          "how": "Hüfte bleibt auf dem Polster, Fersen Richtung Gesäß ziehen."
        }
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
        ],
        "free": {
          "id": "front-squat",
          "name": "Frontkniebeuge mit Langhantel",
          "how": "Stange vorne auf den Schultern, Ellbogen hoch, aufrecht tief beugen."
        },
        "alt": {
          "id": "smith-machine-squat",
          "name": "Kniebeuge an der Multipresse",
          "how": "Stange auf dem oberen Rücken, kontrolliert tief beugen."
        }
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
        ],
        "free": {
          "id": "reverse-nordic-curl",
          "name": "Reverse Nordic Curl (Körpergewicht)",
          "how": "Kniend den Körper gestreckt nach hinten neigen, so weit du es kontrollierst, dann zurück."
        },
        "alt": {
          "id": "single-leg-extension",
          "name": "Beinstrecker einbeinig",
          "how": "Jedes Bein einzeln strecken, oben kurz halten."
        }
      },
      {
        "id": "plate-loaded-glute-drive",
        "name": "Po: Hip Thrust (Maschine)",
        "sets": "3 × 8–12",
        "maxSets": 3,
        "rpe": "8",
        "rest": "90–120 Sek.",
        "how": "Polster über die Hüfte, Füße schulterbreit. Hüfte hochdrücken, oben den Po 1 Sek. anspannen.",
        "links": [],
        "alt": {
          "id": "cable-kickback",
          "name": "Kickbacks am Kabelzug",
          "how": "Manschette ans Fußgelenk, Bein nach hinten führen, ohne ins Hohlkreuz zu gehen. Beide Seiten."
        },
        "free": {
          "id": "hip-thrust",
          "name": "Hip Thrust mit Langhantel",
          "how": "Schultern auf der Bank, Stange über der Hüfte. Hochdrücken, bis der Körper eine Linie bildet."
        }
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
        ],
        "free": {
          "id": "dumbbell-calf-raise",
          "name": "Wadenheben mit Kurzhanteln",
          "how": "Fußballen auf eine Stufe. Fersen tief senken, dann hoch auf die Zehen."
        },
        "alt": {
          "id": "seated-calf-raise",
          "name": "Wadenheben sitzend",
          "how": "Polster auf den Oberschenkeln, Fersen tief senken und hoch drücken."
        }
      },
      {
        "id": "machine-seated-crunch",
        "name": "Bauchmaschine (Crunch)",
        "sets": "3 × 10–15",
        "maxSets": 3,
        "rpe": "8",
        "rest": "60–90 Sek.",
        "how": "Sitz und Polster passend einstellen. Oberkörper mit den Bauchmuskeln einrollen, kurz halten, langsam zurück.",
        "links": [
          "https://www.instagram.com/reel/DGJOEN5NYGI/?hl=de",
          "https://www.youtube.com/shorts/PSy7gzQ9MLc"
        ],
        "free": {
          "id": "decline-crunch",
          "name": "Crunch auf der Negativbank",
          "how": "Oberkörper einrollen. Für mehr Widerstand eine Hantelscheibe vor die Brust halten."
        },
        "alt": {
          "id": "captains-chair-knee-raise",
          "name": "Knieheben an der Beinhebestation",
          "how": "Unterarme aufstützen, Knie zur Brust ziehen und das Becken einrollen."
        }
      }
    ]
  }
];
