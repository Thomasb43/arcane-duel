// Alpha 4.9: 234 permanent regional side quests. Main quests are unchanged.
export const sideQuests=[
 {
  "id": "human-01",
  "zone": "human",
  "name": "Spuren in Sonnenhain",
  "type": "explore",
  "count": 2,
  "description": "Markiere zwei sichere Wege für Aldrens Grenzpatrouille.",
  "index": 0
 },
 {
  "id": "human-02",
  "zone": "human",
  "name": "Waldkräuter für die Heiler",
  "type": "collect",
  "count": 3,
  "description": "Sammle Waldkräuter an drei markierten Stellen.",
  "index": 1
 },
 {
  "id": "human-03",
  "zone": "human",
  "name": "Ein verlorener Vorrat",
  "type": "treasure",
  "count": 1,
  "description": "Finde eine verlorene Versorgungskiste.",
  "index": 2
 },
 {
  "id": "human-04",
  "zone": "human",
  "name": "Gefahr am Wegesrand",
  "type": "hunt",
  "count": 4,
  "description": "Sichere die Wege für Aldrens Grenzpatrouille.",
  "kind": "wolf",
  "index": 3
 },
 {
  "id": "human-05",
  "zone": "human",
  "name": "Bote für Aldrens Grenzpatrouille",
  "type": "delivery",
  "count": 1,
  "description": "Überbringe die Nachricht an den wartenden Boten.",
  "index": 4
 },
 {
  "id": "human-06",
  "zone": "human",
  "name": "Die Suche nach Waldhüter",
  "type": "rescue",
  "count": 1,
  "description": "Finde den vermissten Waldhüter und versorge ihn.",
  "index": 5
 },
 {
  "id": "human-07",
  "zone": "human",
  "name": "verlorene Holzmarken für die Werkstatt",
  "type": "collect",
  "count": 3,
  "description": "Berge drei Proben: verlorene Holzmarken.",
  "index": 6
 },
 {
  "id": "human-08",
  "zone": "human",
  "name": "Grenzsteine von Sonnenhain",
  "type": "explore",
  "count": 3,
  "description": "Untersuche drei Grenzmarkierungen.",
  "index": 7
 },
 {
  "id": "human-09",
  "zone": "human",
  "name": "Die gestohlene Lieferung",
  "type": "hunt",
  "count": 3,
  "description": "Besiege die Gegner, die den Nachschub bedrohen.",
  "kind": "bandit",
  "index": 8
 },
 {
  "id": "human-10",
  "zone": "human",
  "name": "Zeugnisse der Vergangenheit",
  "type": "collect",
  "count": 2,
  "description": "Berge alte Sonnenmünzen an zwei Fundorten.",
  "index": 9
 },
 {
  "id": "human-11",
  "zone": "human",
  "name": "Ein Zeichen für die Wache",
  "type": "delivery",
  "count": 2,
  "description": "Übergib zwei versiegelte Nachrichten an die Außenposten.",
  "index": 10
 },
 {
  "id": "human-12",
  "zone": "human",
  "name": "Jäger und Gejagte",
  "type": "hunt",
  "count": 3,
  "description": "Vertreibe die gefährlichen Kreaturen in der Umgebung.",
  "kind": "boar",
  "index": 11
 },
 {
  "id": "human-13",
  "zone": "human",
  "name": "Ein zweiter Vermisster",
  "type": "rescue",
  "count": 1,
  "description": "Finde einen weiteren vermissten Angehörigen von Aldrens Grenzpatrouille.",
  "index": 12
 },
 {
  "id": "human-14",
  "zone": "human",
  "name": "Das Geheimnis von Sonnenhain I – Die Spur",
  "type": "explore",
  "count": 3,
  "description": "Untersuche Wegzeichen der Krone und finde die Spur des alten Relikts.",
  "index": 13
 },
 {
  "id": "human-15",
  "zone": "human",
  "name": "Das Geheimnis von Sonnenhain II – Der Schlüssel",
  "type": "collect",
  "count": 3,
  "description": "Sammle die drei Schlüsselfragmente.",
  "requires": "human-14",
  "index": 14
 },
 {
  "id": "human-16",
  "zone": "human",
  "name": "Das Geheimnis von Sonnenhain III – Sonnenhain-Siegel",
  "type": "treasure",
  "count": 1,
  "description": "Berge das Relikt und bringe es zurück.",
  "requires": "human-15",
  "reward": "sideRelic_human",
  "index": 15
 },
 {
  "id": "human-17",
  "zone": "human",
  "name": "Auftrag der Aldrens Grenzpatrouille",
  "type": "hunt",
  "count": 5,
  "description": "Erledige den letzten Kopfgeldauftrag der Region.",
  "kind": "bandit",
  "index": 16
 },
 {
  "id": "dwarf-01",
  "zone": "dwarf",
  "name": "Spuren in Eisenfels",
  "type": "explore",
  "count": 2,
  "description": "Markiere zwei sichere Wege für Brokks Bergwacht.",
  "index": 0
 },
 {
  "id": "dwarf-02",
  "zone": "dwarf",
  "name": "Frostflechten für die Heiler",
  "type": "collect",
  "count": 3,
  "description": "Sammle Frostflechten an drei markierten Stellen.",
  "index": 1
 },
 {
  "id": "dwarf-03",
  "zone": "dwarf",
  "name": "Ein verlorener Vorrat",
  "type": "treasure",
  "count": 1,
  "description": "Finde eine verlorene Versorgungskiste.",
  "index": 2
 },
 {
  "id": "dwarf-04",
  "zone": "dwarf",
  "name": "Gefahr am Wegesrand",
  "type": "hunt",
  "count": 4,
  "description": "Sichere die Wege für Brokks Bergwacht.",
  "kind": "frostwolf",
  "index": 3
 },
 {
  "id": "dwarf-05",
  "zone": "dwarf",
  "name": "Bote für Brokks Bergwacht",
  "type": "delivery",
  "count": 1,
  "description": "Überbringe die Nachricht an den wartenden Boten.",
  "index": 4
 },
 {
  "id": "dwarf-06",
  "zone": "dwarf",
  "name": "Die Suche nach Bergmann",
  "type": "rescue",
  "count": 1,
  "description": "Finde den vermissten Bergmann und versorge ihn.",
  "index": 5
 },
 {
  "id": "dwarf-07",
  "zone": "dwarf",
  "name": "Erzproben für die Werkstatt",
  "type": "collect",
  "count": 3,
  "description": "Berge drei Proben: Erzproben.",
  "index": 6
 },
 {
  "id": "dwarf-08",
  "zone": "dwarf",
  "name": "Grenzsteine von Eisenfels",
  "type": "explore",
  "count": 3,
  "description": "Untersuche drei Grenzmarkierungen.",
  "index": 7
 },
 {
  "id": "dwarf-09",
  "zone": "dwarf",
  "name": "Die gestohlene Lieferung",
  "type": "hunt",
  "count": 3,
  "description": "Besiege die Gegner, die den Nachschub bedrohen.",
  "kind": "minebandit",
  "index": 8
 },
 {
  "id": "dwarf-10",
  "zone": "dwarf",
  "name": "Zeugnisse der Vergangenheit",
  "type": "collect",
  "count": 2,
  "description": "Berge verschüttete Runentafeln an zwei Fundorten.",
  "index": 9
 },
 {
  "id": "dwarf-11",
  "zone": "dwarf",
  "name": "Ein Zeichen für die Wache",
  "type": "delivery",
  "count": 2,
  "description": "Übergib zwei versiegelte Nachrichten an die Außenposten.",
  "index": 10
 },
 {
  "id": "dwarf-12",
  "zone": "dwarf",
  "name": "Jäger und Gejagte",
  "type": "hunt",
  "count": 3,
  "description": "Vertreibe die gefährlichen Kreaturen in der Umgebung.",
  "kind": "snowboar",
  "index": 11
 },
 {
  "id": "dwarf-13",
  "zone": "dwarf",
  "name": "Ein zweiter Vermisster",
  "type": "rescue",
  "count": 1,
  "description": "Finde einen weiteren vermissten Angehörigen von Brokks Bergwacht.",
  "index": 12
 },
 {
  "id": "dwarf-14",
  "zone": "dwarf",
  "name": "Das Geheimnis von Eisenfels I – Die Spur",
  "type": "explore",
  "count": 3,
  "description": "Untersuche Steinmetzzeichen und finde die Spur des alten Relikts.",
  "index": 13
 },
 {
  "id": "dwarf-15",
  "zone": "dwarf",
  "name": "Das Geheimnis von Eisenfels II – Der Schlüssel",
  "type": "collect",
  "count": 3,
  "description": "Sammle die drei Schlüsselfragmente.",
  "requires": "dwarf-14",
  "index": 14
 },
 {
  "id": "dwarf-16",
  "zone": "dwarf",
  "name": "Das Geheimnis von Eisenfels III – Eisenfels-Rune",
  "type": "treasure",
  "count": 1,
  "description": "Berge das Relikt und bringe es zurück.",
  "requires": "dwarf-15",
  "reward": "sideRelic_dwarf",
  "index": 15
 },
 {
  "id": "dwarf-17",
  "zone": "dwarf",
  "name": "Auftrag der Brokks Bergwacht",
  "type": "hunt",
  "count": 5,
  "description": "Erledige den letzten Kopfgeldauftrag der Region.",
  "kind": "minebandit",
  "index": 16
 },
 {
  "id": "orc-01",
  "zone": "orc",
  "name": "Spuren in Rotfelsmark",
  "type": "explore",
  "count": 2,
  "description": "Markiere zwei sichere Wege für Gromaks Kundschafter.",
  "index": 0
 },
 {
  "id": "orc-02",
  "zone": "orc",
  "name": "Glutwurzeln für die Heiler",
  "type": "collect",
  "count": 3,
  "description": "Sammle Glutwurzeln an drei markierten Stellen.",
  "index": 1
 },
 {
  "id": "orc-03",
  "zone": "orc",
  "name": "Ein verlorener Vorrat",
  "type": "treasure",
  "count": 1,
  "description": "Finde eine verlorene Versorgungskiste.",
  "index": 2
 },
 {
  "id": "orc-04",
  "zone": "orc",
  "name": "Gefahr am Wegesrand",
  "type": "hunt",
  "count": 4,
  "description": "Sichere die Wege für Gromaks Kundschafter.",
  "kind": "emberwolf",
  "index": 3
 },
 {
  "id": "orc-05",
  "zone": "orc",
  "name": "Bote für Gromaks Kundschafter",
  "type": "delivery",
  "count": 1,
  "description": "Überbringe die Nachricht an den wartenden Boten.",
  "index": 4
 },
 {
  "id": "orc-06",
  "zone": "orc",
  "name": "Die Suche nach Kundschafter",
  "type": "rescue",
  "count": 1,
  "description": "Finde den vermissten Kundschafter und versorge ihn.",
  "index": 5
 },
 {
  "id": "orc-07",
  "zone": "orc",
  "name": "Obsidianstücke für die Werkstatt",
  "type": "collect",
  "count": 3,
  "description": "Berge drei Proben: Obsidianstücke.",
  "index": 6
 },
 {
  "id": "orc-08",
  "zone": "orc",
  "name": "Grenzsteine von Rotfelsmark",
  "type": "explore",
  "count": 3,
  "description": "Untersuche drei Grenzmarkierungen.",
  "index": 7
 },
 {
  "id": "orc-09",
  "zone": "orc",
  "name": "Die gestohlene Lieferung",
  "type": "hunt",
  "count": 3,
  "description": "Besiege die Gegner, die den Nachschub bedrohen.",
  "kind": "ashraider",
  "index": 8
 },
 {
  "id": "orc-10",
  "zone": "orc",
  "name": "Zeugnisse der Vergangenheit",
  "type": "collect",
  "count": 2,
  "description": "Berge alte Kriegsabzeichen an zwei Fundorten.",
  "index": 9
 },
 {
  "id": "orc-11",
  "zone": "orc",
  "name": "Ein Zeichen für die Wache",
  "type": "delivery",
  "count": 2,
  "description": "Übergib zwei versiegelte Nachrichten an die Außenposten.",
  "index": 10
 },
 {
  "id": "orc-12",
  "zone": "orc",
  "name": "Jäger und Gejagte",
  "type": "hunt",
  "count": 3,
  "description": "Vertreibe die gefährlichen Kreaturen in der Umgebung.",
  "kind": "rockboar",
  "index": 11
 },
 {
  "id": "orc-13",
  "zone": "orc",
  "name": "Ein zweiter Vermisster",
  "type": "rescue",
  "count": 1,
  "description": "Finde einen weiteren vermissten Angehörigen von Gromaks Kundschafter.",
  "index": 12
 },
 {
  "id": "orc-14",
  "zone": "orc",
  "name": "Das Geheimnis von Rotfelsmark I – Die Spur",
  "type": "explore",
  "count": 3,
  "description": "Untersuche Schlachtzeichen und finde die Spur des alten Relikts.",
  "index": 13
 },
 {
  "id": "orc-15",
  "zone": "orc",
  "name": "Das Geheimnis von Rotfelsmark II – Der Schlüssel",
  "type": "collect",
  "count": 3,
  "description": "Sammle die drei Schlüsselfragmente.",
  "requires": "orc-14",
  "index": 14
 },
 {
  "id": "orc-16",
  "zone": "orc",
  "name": "Das Geheimnis von Rotfelsmark III – Rotfels-Talisman",
  "type": "treasure",
  "count": 1,
  "description": "Berge das Relikt und bringe es zurück.",
  "requires": "orc-15",
  "reward": "sideRelic_orc",
  "index": 15
 },
 {
  "id": "orc-17",
  "zone": "orc",
  "name": "Auftrag der Gromaks Kundschafter",
  "type": "hunt",
  "count": 5,
  "description": "Erledige den letzten Kopfgeldauftrag der Region.",
  "kind": "ashraider",
  "index": 16
 },
 {
  "id": "leonari-01",
  "zone": "leonari",
  "name": "Spuren in Sonnensteppe",
  "type": "explore",
  "count": 2,
  "description": "Markiere zwei sichere Wege für Aramis' Sonnenwache.",
  "index": 0
 },
 {
  "id": "leonari-02",
  "zone": "leonari",
  "name": "Goldgräser für die Heiler",
  "type": "collect",
  "count": 3,
  "description": "Sammle Goldgräser an drei markierten Stellen.",
  "index": 1
 },
 {
  "id": "leonari-03",
  "zone": "leonari",
  "name": "Ein verlorener Vorrat",
  "type": "treasure",
  "count": 1,
  "description": "Finde eine verlorene Versorgungskiste.",
  "index": 2
 },
 {
  "id": "leonari-04",
  "zone": "leonari",
  "name": "Gefahr am Wegesrand",
  "type": "hunt",
  "count": 4,
  "description": "Sichere die Wege für Aramis' Sonnenwache.",
  "kind": "sandwolf",
  "index": 3
 },
 {
  "id": "leonari-05",
  "zone": "leonari",
  "name": "Bote für Aramis' Sonnenwache",
  "type": "delivery",
  "count": 1,
  "description": "Überbringe die Nachricht an den wartenden Boten.",
  "index": 4
 },
 {
  "id": "leonari-06",
  "zone": "leonari",
  "name": "Die Suche nach Pilger",
  "type": "rescue",
  "count": 1,
  "description": "Finde den vermissten Pilger und versorge ihn.",
  "index": 5
 },
 {
  "id": "leonari-07",
  "zone": "leonari",
  "name": "Sonnensteine für die Werkstatt",
  "type": "collect",
  "count": 3,
  "description": "Berge drei Proben: Sonnensteine.",
  "index": 6
 },
 {
  "id": "leonari-08",
  "zone": "leonari",
  "name": "Grenzsteine von Sonnensteppe",
  "type": "explore",
  "count": 3,
  "description": "Untersuche drei Grenzmarkierungen.",
  "index": 7
 },
 {
  "id": "leonari-09",
  "zone": "leonari",
  "name": "Die gestohlene Lieferung",
  "type": "hunt",
  "count": 3,
  "description": "Besiege die Gegner, die den Nachschub bedrohen.",
  "kind": "duneRaider",
  "index": 8
 },
 {
  "id": "leonari-10",
  "zone": "leonari",
  "name": "Zeugnisse der Vergangenheit",
  "type": "collect",
  "count": 2,
  "description": "Berge verlorene Pilgerzeichen an zwei Fundorten.",
  "index": 9
 },
 {
  "id": "leonari-11",
  "zone": "leonari",
  "name": "Ein Zeichen für die Wache",
  "type": "delivery",
  "count": 2,
  "description": "Übergib zwei versiegelte Nachrichten an die Außenposten.",
  "index": 10
 },
 {
  "id": "leonari-12",
  "zone": "leonari",
  "name": "Jäger und Gejagte",
  "type": "hunt",
  "count": 3,
  "description": "Vertreibe die gefährlichen Kreaturen in der Umgebung.",
  "kind": "sunboar",
  "index": 11
 },
 {
  "id": "leonari-13",
  "zone": "leonari",
  "name": "Ein zweiter Vermisster",
  "type": "rescue",
  "count": 1,
  "description": "Finde einen weiteren vermissten Angehörigen von Aramis' Sonnenwache.",
  "index": 12
 },
 {
  "id": "leonari-14",
  "zone": "leonari",
  "name": "Das Geheimnis von Sonnensteppe I – Die Spur",
  "type": "explore",
  "count": 3,
  "description": "Untersuche Sonnensäulen und finde die Spur des alten Relikts.",
  "index": 13
 },
 {
  "id": "leonari-15",
  "zone": "leonari",
  "name": "Das Geheimnis von Sonnensteppe II – Der Schlüssel",
  "type": "collect",
  "count": 3,
  "description": "Sammle die drei Schlüsselfragmente.",
  "requires": "leonari-14",
  "index": 14
 },
 {
  "id": "leonari-16",
  "zone": "leonari",
  "name": "Das Geheimnis von Sonnensteppe III – Sonnensteppe-Siegel",
  "type": "treasure",
  "count": 1,
  "description": "Berge das Relikt und bringe es zurück.",
  "requires": "leonari-15",
  "reward": "sideRelic_leonari",
  "index": 15
 },
 {
  "id": "leonari-17",
  "zone": "leonari",
  "name": "Auftrag der Aramis' Sonnenwache",
  "type": "hunt",
  "count": 5,
  "description": "Erledige den letzten Kopfgeldauftrag der Region.",
  "kind": "duneRaider",
  "index": 16
 },
 {
  "id": "silver-01",
  "zone": "silver",
  "name": "Spuren in Silberwald",
  "type": "explore",
  "count": 2,
  "description": "Markiere zwei sichere Wege für Lyras Waldhüter.",
  "index": 0
 },
 {
  "id": "silver-02",
  "zone": "silver",
  "name": "Mondblüten für die Heiler",
  "type": "collect",
  "count": 3,
  "description": "Sammle Mondblüten an drei markierten Stellen.",
  "index": 1
 },
 {
  "id": "silver-03",
  "zone": "silver",
  "name": "Ein verlorener Vorrat",
  "type": "treasure",
  "count": 1,
  "description": "Finde eine verlorene Versorgungskiste.",
  "index": 2
 },
 {
  "id": "silver-04",
  "zone": "silver",
  "name": "Gefahr am Wegesrand",
  "type": "hunt",
  "count": 4,
  "description": "Sichere die Wege für Lyras Waldhüter.",
  "kind": "silverWolf",
  "index": 3
 },
 {
  "id": "silver-05",
  "zone": "silver",
  "name": "Bote für Lyras Waldhüter",
  "type": "delivery",
  "count": 1,
  "description": "Überbringe die Nachricht an den wartenden Boten.",
  "index": 4
 },
 {
  "id": "silver-06",
  "zone": "silver",
  "name": "Die Suche nach Späher",
  "type": "rescue",
  "count": 1,
  "description": "Finde den vermissten Späher und versorge ihn.",
  "index": 5
 },
 {
  "id": "silver-07",
  "zone": "silver",
  "name": "Silberrinde für die Werkstatt",
  "type": "collect",
  "count": 3,
  "description": "Berge drei Proben: Silberrinde.",
  "index": 6
 },
 {
  "id": "silver-08",
  "zone": "silver",
  "name": "Grenzsteine von Silberwald",
  "type": "explore",
  "count": 3,
  "description": "Untersuche drei Grenzmarkierungen.",
  "index": 7
 },
 {
  "id": "silver-09",
  "zone": "silver",
  "name": "Die gestohlene Lieferung",
  "type": "hunt",
  "count": 3,
  "description": "Besiege die Gegner, die den Nachschub bedrohen.",
  "kind": "mistRaider",
  "index": 8
 },
 {
  "id": "silver-10",
  "zone": "silver",
  "name": "Zeugnisse der Vergangenheit",
  "type": "collect",
  "count": 2,
  "description": "Berge vergessene Waldamulette an zwei Fundorten.",
  "index": 9
 },
 {
  "id": "silver-11",
  "zone": "silver",
  "name": "Ein Zeichen für die Wache",
  "type": "delivery",
  "count": 2,
  "description": "Übergib zwei versiegelte Nachrichten an die Außenposten.",
  "index": 10
 },
 {
  "id": "silver-12",
  "zone": "silver",
  "name": "Jäger und Gejagte",
  "type": "hunt",
  "count": 3,
  "description": "Vertreibe die gefährlichen Kreaturen in der Umgebung.",
  "kind": "thornBoar",
  "index": 11
 },
 {
  "id": "silver-13",
  "zone": "silver",
  "name": "Ein zweiter Vermisster",
  "type": "rescue",
  "count": 1,
  "description": "Finde einen weiteren vermissten Angehörigen von Lyras Waldhüter.",
  "index": 12
 },
 {
  "id": "silver-14",
  "zone": "silver",
  "name": "Das Geheimnis von Silberwald I – Die Spur",
  "type": "explore",
  "count": 3,
  "description": "Untersuche Mondzeichen und finde die Spur des alten Relikts.",
  "index": 13
 },
 {
  "id": "silver-15",
  "zone": "silver",
  "name": "Das Geheimnis von Silberwald II – Der Schlüssel",
  "type": "collect",
  "count": 3,
  "description": "Sammle die drei Schlüsselfragmente.",
  "requires": "silver-14",
  "index": 14
 },
 {
  "id": "silver-16",
  "zone": "silver",
  "name": "Das Geheimnis von Silberwald III – Silberwald-Kristall",
  "type": "treasure",
  "count": 1,
  "description": "Berge das Relikt und bringe es zurück.",
  "requires": "silver-15",
  "reward": "sideRelic_silver",
  "index": 15
 },
 {
  "id": "silver-17",
  "zone": "silver",
  "name": "Auftrag der Lyras Waldhüter",
  "type": "hunt",
  "count": 5,
  "description": "Erledige den letzten Kopfgeldauftrag der Region.",
  "kind": "mistRaider",
  "index": 16
 },
 {
  "id": "emerald-01",
  "zone": "emerald",
  "name": "Spuren in Smaragdauen",
  "type": "explore",
  "count": 2,
  "description": "Markiere zwei sichere Wege für Selinas Auenwacht.",
  "index": 0
 },
 {
  "id": "emerald-02",
  "zone": "emerald",
  "name": "Smaragdblätter für die Heiler",
  "type": "collect",
  "count": 3,
  "description": "Sammle Smaragdblätter an drei markierten Stellen.",
  "index": 1
 },
 {
  "id": "emerald-03",
  "zone": "emerald",
  "name": "Ein verlorener Vorrat",
  "type": "treasure",
  "count": 1,
  "description": "Finde eine verlorene Versorgungskiste.",
  "index": 2
 },
 {
  "id": "emerald-04",
  "zone": "emerald",
  "name": "Gefahr am Wegesrand",
  "type": "hunt",
  "count": 4,
  "description": "Sichere die Wege für Selinas Auenwacht.",
  "kind": "emeraldWolf",
  "index": 3
 },
 {
  "id": "emerald-05",
  "zone": "emerald",
  "name": "Bote für Selinas Auenwacht",
  "type": "delivery",
  "count": 1,
  "description": "Überbringe die Nachricht an den wartenden Boten.",
  "index": 4
 },
 {
  "id": "emerald-06",
  "zone": "emerald",
  "name": "Die Suche nach Kräutersammler",
  "type": "rescue",
  "count": 1,
  "description": "Finde den vermissten Kräutersammler und versorge ihn.",
  "index": 5
 },
 {
  "id": "emerald-07",
  "zone": "emerald",
  "name": "Quellsteine für die Werkstatt",
  "type": "collect",
  "count": 3,
  "description": "Berge drei Proben: Quellsteine.",
  "index": 6
 },
 {
  "id": "emerald-08",
  "zone": "emerald",
  "name": "Grenzsteine von Smaragdauen",
  "type": "explore",
  "count": 3,
  "description": "Untersuche drei Grenzmarkierungen.",
  "index": 7
 },
 {
  "id": "emerald-09",
  "zone": "emerald",
  "name": "Die gestohlene Lieferung",
  "type": "hunt",
  "count": 3,
  "description": "Besiege die Gegner, die den Nachschub bedrohen.",
  "kind": "marshRaider",
  "index": 8
 },
 {
  "id": "emerald-10",
  "zone": "emerald",
  "name": "Zeugnisse der Vergangenheit",
  "type": "collect",
  "count": 2,
  "description": "Berge verlorene Auenmünzen an zwei Fundorten.",
  "index": 9
 },
 {
  "id": "emerald-11",
  "zone": "emerald",
  "name": "Ein Zeichen für die Wache",
  "type": "delivery",
  "count": 2,
  "description": "Übergib zwei versiegelte Nachrichten an die Außenposten.",
  "index": 10
 },
 {
  "id": "emerald-12",
  "zone": "emerald",
  "name": "Jäger und Gejagte",
  "type": "hunt",
  "count": 3,
  "description": "Vertreibe die gefährlichen Kreaturen in der Umgebung.",
  "kind": "meadowBoar",
  "index": 11
 },
 {
  "id": "emerald-13",
  "zone": "emerald",
  "name": "Ein zweiter Vermisster",
  "type": "rescue",
  "count": 1,
  "description": "Finde einen weiteren vermissten Angehörigen von Selinas Auenwacht.",
  "index": 12
 },
 {
  "id": "emerald-14",
  "zone": "emerald",
  "name": "Das Geheimnis von Smaragdauen I – Die Spur",
  "type": "explore",
  "count": 3,
  "description": "Untersuche Quellzeichen und finde die Spur des alten Relikts.",
  "index": 13
 },
 {
  "id": "emerald-15",
  "zone": "emerald",
  "name": "Das Geheimnis von Smaragdauen II – Der Schlüssel",
  "type": "collect",
  "count": 3,
  "description": "Sammle die drei Schlüsselfragmente.",
  "requires": "emerald-14",
  "index": 14
 },
 {
  "id": "emerald-16",
  "zone": "emerald",
  "name": "Das Geheimnis von Smaragdauen III – Smaragdherz",
  "type": "treasure",
  "count": 1,
  "description": "Berge das Relikt und bringe es zurück.",
  "requires": "emerald-15",
  "reward": "sideRelic_emerald",
  "index": 15
 },
 {
  "id": "emerald-17",
  "zone": "emerald",
  "name": "Auftrag der Selinas Auenwacht",
  "type": "hunt",
  "count": 5,
  "description": "Erledige den letzten Kopfgeldauftrag der Region.",
  "kind": "marshRaider",
  "index": 16
 },
 {
  "id": "moor-01",
  "zone": "moor",
  "name": "Spuren in Nebelmoor",
  "type": "explore",
  "count": 2,
  "description": "Markiere zwei sichere Wege für Maeras Moorwache.",
  "index": 0
 },
 {
  "id": "moor-02",
  "zone": "moor",
  "name": "Nebelpilze für die Heiler",
  "type": "collect",
  "count": 3,
  "description": "Sammle Nebelpilze an drei markierten Stellen.",
  "index": 1
 },
 {
  "id": "moor-03",
  "zone": "moor",
  "name": "Ein verlorener Vorrat",
  "type": "treasure",
  "count": 1,
  "description": "Finde eine verlorene Versorgungskiste.",
  "index": 2
 },
 {
  "id": "moor-04",
  "zone": "moor",
  "name": "Gefahr am Wegesrand",
  "type": "hunt",
  "count": 4,
  "description": "Sichere die Wege für Maeras Moorwache.",
  "kind": "mireCrawler",
  "index": 3
 },
 {
  "id": "moor-05",
  "zone": "moor",
  "name": "Bote für Maeras Moorwache",
  "type": "delivery",
  "count": 1,
  "description": "Überbringe die Nachricht an den wartenden Boten.",
  "index": 4
 },
 {
  "id": "moor-06",
  "zone": "moor",
  "name": "Die Suche nach Sammler",
  "type": "rescue",
  "count": 1,
  "description": "Finde den vermissten Sammler und versorge ihn.",
  "index": 5
 },
 {
  "id": "moor-07",
  "zone": "moor",
  "name": "Moorbernstein für die Werkstatt",
  "type": "collect",
  "count": 3,
  "description": "Berge drei Proben: Moorbernstein.",
  "index": 6
 },
 {
  "id": "moor-08",
  "zone": "moor",
  "name": "Grenzsteine von Nebelmoor",
  "type": "explore",
  "count": 3,
  "description": "Untersuche drei Grenzmarkierungen.",
  "index": 7
 },
 {
  "id": "moor-09",
  "zone": "moor",
  "name": "Die gestohlene Lieferung",
  "type": "hunt",
  "count": 3,
  "description": "Besiege die Gegner, die den Nachschub bedrohen.",
  "kind": "drownedGuard",
  "index": 8
 },
 {
  "id": "moor-10",
  "zone": "moor",
  "name": "Zeugnisse der Vergangenheit",
  "type": "collect",
  "count": 2,
  "description": "Berge versunkene Anhänger an zwei Fundorten.",
  "index": 9
 },
 {
  "id": "moor-11",
  "zone": "moor",
  "name": "Ein Zeichen für die Wache",
  "type": "delivery",
  "count": 2,
  "description": "Übergib zwei versiegelte Nachrichten an die Außenposten.",
  "index": 10
 },
 {
  "id": "moor-12",
  "zone": "moor",
  "name": "Jäger und Gejagte",
  "type": "hunt",
  "count": 3,
  "description": "Vertreibe die gefährlichen Kreaturen in der Umgebung.",
  "kind": "bogSlime",
  "index": 11
 },
 {
  "id": "moor-13",
  "zone": "moor",
  "name": "Ein zweiter Vermisster",
  "type": "rescue",
  "count": 1,
  "description": "Finde einen weiteren vermissten Angehörigen von Maeras Moorwache.",
  "index": 12
 },
 {
  "id": "moor-14",
  "zone": "moor",
  "name": "Das Geheimnis von Nebelmoor I – Die Spur",
  "type": "explore",
  "count": 3,
  "description": "Untersuche Moorlaternen und finde die Spur des alten Relikts.",
  "index": 13
 },
 {
  "id": "moor-15",
  "zone": "moor",
  "name": "Das Geheimnis von Nebelmoor II – Der Schlüssel",
  "type": "collect",
  "count": 3,
  "description": "Sammle die drei Schlüsselfragmente.",
  "requires": "moor-14",
  "index": 14
 },
 {
  "id": "moor-16",
  "zone": "moor",
  "name": "Das Geheimnis von Nebelmoor III – Nebelmoor-Amulett",
  "type": "treasure",
  "count": 1,
  "description": "Berge das Relikt und bringe es zurück.",
  "requires": "moor-15",
  "reward": "sideRelic_moor",
  "index": 15
 },
 {
  "id": "moor-17",
  "zone": "moor",
  "name": "Auftrag der Maeras Moorwache",
  "type": "hunt",
  "count": 5,
  "description": "Erledige den letzten Kopfgeldauftrag der Region.",
  "kind": "drownedGuard",
  "index": 16
 },
 {
  "id": "thorn-01",
  "zone": "thorn",
  "name": "Spuren in Dornwälder",
  "type": "explore",
  "count": 2,
  "description": "Markiere zwei sichere Wege für Kaelens Dornwacht.",
  "index": 0
 },
 {
  "id": "thorn-02",
  "zone": "thorn",
  "name": "Dornblüten für die Heiler",
  "type": "collect",
  "count": 3,
  "description": "Sammle Dornblüten an drei markierten Stellen.",
  "index": 1
 },
 {
  "id": "thorn-03",
  "zone": "thorn",
  "name": "Ein verlorener Vorrat",
  "type": "treasure",
  "count": 1,
  "description": "Finde eine verlorene Versorgungskiste.",
  "index": 2
 },
 {
  "id": "thorn-04",
  "zone": "thorn",
  "name": "Gefahr am Wegesrand",
  "type": "hunt",
  "count": 4,
  "description": "Sichere die Wege für Kaelens Dornwacht.",
  "kind": "thornSpider",
  "index": 3
 },
 {
  "id": "thorn-05",
  "zone": "thorn",
  "name": "Bote für Kaelens Dornwacht",
  "type": "delivery",
  "count": 1,
  "description": "Überbringe die Nachricht an den wartenden Boten.",
  "index": 4
 },
 {
  "id": "thorn-06",
  "zone": "thorn",
  "name": "Die Suche nach Jäger",
  "type": "rescue",
  "count": 1,
  "description": "Finde den vermissten Jäger und versorge ihn.",
  "index": 5
 },
 {
  "id": "thorn-07",
  "zone": "thorn",
  "name": "Harzperlen für die Werkstatt",
  "type": "collect",
  "count": 3,
  "description": "Berge drei Proben: Harzperlen.",
  "index": 6
 },
 {
  "id": "thorn-08",
  "zone": "thorn",
  "name": "Grenzsteine von Dornwälder",
  "type": "explore",
  "count": 3,
  "description": "Untersuche drei Grenzmarkierungen.",
  "index": 7
 },
 {
  "id": "thorn-09",
  "zone": "thorn",
  "name": "Die gestohlene Lieferung",
  "type": "hunt",
  "count": 3,
  "description": "Besiege die Gegner, die den Nachschub bedrohen.",
  "kind": "webRaider",
  "index": 8
 },
 {
  "id": "thorn-10",
  "zone": "thorn",
  "name": "Zeugnisse der Vergangenheit",
  "type": "collect",
  "count": 2,
  "description": "Berge verlorene Jagdabzeichen an zwei Fundorten.",
  "index": 9
 },
 {
  "id": "thorn-11",
  "zone": "thorn",
  "name": "Ein Zeichen für die Wache",
  "type": "delivery",
  "count": 2,
  "description": "Übergib zwei versiegelte Nachrichten an die Außenposten.",
  "index": 10
 },
 {
  "id": "thorn-12",
  "zone": "thorn",
  "name": "Jäger und Gejagte",
  "type": "hunt",
  "count": 3,
  "description": "Vertreibe die gefährlichen Kreaturen in der Umgebung.",
  "kind": "brambleBeast",
  "index": 11
 },
 {
  "id": "thorn-13",
  "zone": "thorn",
  "name": "Ein zweiter Vermisster",
  "type": "rescue",
  "count": 1,
  "description": "Finde einen weiteren vermissten Angehörigen von Kaelens Dornwacht.",
  "index": 12
 },
 {
  "id": "thorn-14",
  "zone": "thorn",
  "name": "Das Geheimnis von Dornwälder I – Die Spur",
  "type": "explore",
  "count": 3,
  "description": "Untersuche Dornenzeichen und finde die Spur des alten Relikts.",
  "index": 13
 },
 {
  "id": "thorn-15",
  "zone": "thorn",
  "name": "Das Geheimnis von Dornwälder II – Der Schlüssel",
  "type": "collect",
  "count": 3,
  "description": "Sammle die drei Schlüsselfragmente.",
  "requires": "thorn-14",
  "index": 14
 },
 {
  "id": "thorn-16",
  "zone": "thorn",
  "name": "Das Geheimnis von Dornwälder III – Dornwald-Siegel",
  "type": "treasure",
  "count": 1,
  "description": "Berge das Relikt und bringe es zurück.",
  "requires": "thorn-15",
  "reward": "sideRelic_thorn",
  "index": 15
 },
 {
  "id": "thorn-17",
  "zone": "thorn",
  "name": "Auftrag der Kaelens Dornwacht",
  "type": "hunt",
  "count": 5,
  "description": "Erledige den letzten Kopfgeldauftrag der Region.",
  "kind": "webRaider",
  "index": 16
 },
 {
  "id": "shadow-01",
  "zone": "shadow",
  "name": "Spuren in Schattenkamm",
  "type": "explore",
  "count": 2,
  "description": "Markiere zwei sichere Wege für Veyras Nachtwache.",
  "index": 0
 },
 {
  "id": "shadow-02",
  "zone": "shadow",
  "name": "Schattenmoos für die Heiler",
  "type": "collect",
  "count": 3,
  "description": "Sammle Schattenmoos an drei markierten Stellen.",
  "index": 1
 },
 {
  "id": "shadow-03",
  "zone": "shadow",
  "name": "Ein verlorener Vorrat",
  "type": "treasure",
  "count": 1,
  "description": "Finde eine verlorene Versorgungskiste.",
  "index": 2
 },
 {
  "id": "shadow-04",
  "zone": "shadow",
  "name": "Gefahr am Wegesrand",
  "type": "hunt",
  "count": 4,
  "description": "Sichere die Wege für Veyras Nachtwache.",
  "kind": "shadowHound",
  "index": 3
 },
 {
  "id": "shadow-05",
  "zone": "shadow",
  "name": "Bote für Veyras Nachtwache",
  "type": "delivery",
  "count": 1,
  "description": "Überbringe die Nachricht an den wartenden Boten.",
  "index": 4
 },
 {
  "id": "shadow-06",
  "zone": "shadow",
  "name": "Die Suche nach Späher",
  "type": "rescue",
  "count": 1,
  "description": "Finde den vermissten Späher und versorge ihn.",
  "index": 5
 },
 {
  "id": "shadow-07",
  "zone": "shadow",
  "name": "Dämmersteine für die Werkstatt",
  "type": "collect",
  "count": 3,
  "description": "Berge drei Proben: Dämmersteine.",
  "index": 6
 },
 {
  "id": "shadow-08",
  "zone": "shadow",
  "name": "Grenzsteine von Schattenkamm",
  "type": "explore",
  "count": 3,
  "description": "Untersuche drei Grenzmarkierungen.",
  "index": 7
 },
 {
  "id": "shadow-09",
  "zone": "shadow",
  "name": "Die gestohlene Lieferung",
  "type": "hunt",
  "count": 3,
  "description": "Besiege die Gegner, die den Nachschub bedrohen.",
  "kind": "fallenKnight",
  "index": 8
 },
 {
  "id": "shadow-10",
  "zone": "shadow",
  "name": "Zeugnisse der Vergangenheit",
  "type": "collect",
  "count": 2,
  "description": "Berge zerbrochene Siegel an zwei Fundorten.",
  "index": 9
 },
 {
  "id": "shadow-11",
  "zone": "shadow",
  "name": "Ein Zeichen für die Wache",
  "type": "delivery",
  "count": 2,
  "description": "Übergib zwei versiegelte Nachrichten an die Außenposten.",
  "index": 10
 },
 {
  "id": "shadow-12",
  "zone": "shadow",
  "name": "Jäger und Gejagte",
  "type": "hunt",
  "count": 3,
  "description": "Vertreibe die gefährlichen Kreaturen in der Umgebung.",
  "kind": "shadeWraith",
  "index": 11
 },
 {
  "id": "shadow-13",
  "zone": "shadow",
  "name": "Ein zweiter Vermisster",
  "type": "rescue",
  "count": 1,
  "description": "Finde einen weiteren vermissten Angehörigen von Veyras Nachtwache.",
  "index": 12
 },
 {
  "id": "shadow-14",
  "zone": "shadow",
  "name": "Das Geheimnis von Schattenkamm I – Die Spur",
  "type": "explore",
  "count": 3,
  "description": "Untersuche Nachtzeichen und finde die Spur des alten Relikts.",
  "index": 13
 },
 {
  "id": "shadow-15",
  "zone": "shadow",
  "name": "Das Geheimnis von Schattenkamm II – Der Schlüssel",
  "type": "collect",
  "count": 3,
  "description": "Sammle die drei Schlüsselfragmente.",
  "requires": "shadow-14",
  "index": 14
 },
 {
  "id": "shadow-16",
  "zone": "shadow",
  "name": "Das Geheimnis von Schattenkamm III – Schattenkamm-Rune",
  "type": "treasure",
  "count": 1,
  "description": "Berge das Relikt und bringe es zurück.",
  "requires": "shadow-15",
  "reward": "sideRelic_shadow",
  "index": 15
 },
 {
  "id": "shadow-17",
  "zone": "shadow",
  "name": "Auftrag der Veyras Nachtwache",
  "type": "hunt",
  "count": 5,
  "description": "Erledige den letzten Kopfgeldauftrag der Region.",
  "kind": "fallenKnight",
  "index": 16
 },
 {
  "id": "desert-01",
  "zone": "desert",
  "name": "Spuren in Sonnenwüste",
  "type": "explore",
  "count": 2,
  "description": "Markiere zwei sichere Wege für Samiras Karawane.",
  "index": 0
 },
 {
  "id": "desert-02",
  "zone": "desert",
  "name": "Oasenkräuter für die Heiler",
  "type": "collect",
  "count": 3,
  "description": "Sammle Oasenkräuter an drei markierten Stellen.",
  "index": 1
 },
 {
  "id": "desert-03",
  "zone": "desert",
  "name": "Ein verlorener Vorrat",
  "type": "treasure",
  "count": 1,
  "description": "Finde eine verlorene Versorgungskiste.",
  "index": 2
 },
 {
  "id": "desert-04",
  "zone": "desert",
  "name": "Gefahr am Wegesrand",
  "type": "hunt",
  "count": 4,
  "description": "Sichere die Wege für Samiras Karawane.",
  "kind": "duneScorpion",
  "index": 3
 },
 {
  "id": "desert-05",
  "zone": "desert",
  "name": "Bote für Samiras Karawane",
  "type": "delivery",
  "count": 1,
  "description": "Überbringe die Nachricht an den wartenden Boten.",
  "index": 4
 },
 {
  "id": "desert-06",
  "zone": "desert",
  "name": "Die Suche nach Karawanenführer",
  "type": "rescue",
  "count": 1,
  "description": "Finde den vermissten Karawanenführer und versorge ihn.",
  "index": 5
 },
 {
  "id": "desert-07",
  "zone": "desert",
  "name": "Sonnenkristalle für die Werkstatt",
  "type": "collect",
  "count": 3,
  "description": "Berge drei Proben: Sonnenkristalle.",
  "index": 6
 },
 {
  "id": "desert-08",
  "zone": "desert",
  "name": "Grenzsteine von Sonnenwüste",
  "type": "explore",
  "count": 3,
  "description": "Untersuche drei Grenzmarkierungen.",
  "index": 7
 },
 {
  "id": "desert-09",
  "zone": "desert",
  "name": "Die gestohlene Lieferung",
  "type": "hunt",
  "count": 3,
  "description": "Besiege die Gegner, die den Nachschub bedrohen.",
  "kind": "sandMarauder",
  "index": 8
 },
 {
  "id": "desert-10",
  "zone": "desert",
  "name": "Zeugnisse der Vergangenheit",
  "type": "collect",
  "count": 2,
  "description": "Berge alte Grabmünzen an zwei Fundorten.",
  "index": 9
 },
 {
  "id": "desert-11",
  "zone": "desert",
  "name": "Ein Zeichen für die Wache",
  "type": "delivery",
  "count": 2,
  "description": "Übergib zwei versiegelte Nachrichten an die Außenposten.",
  "index": 10
 },
 {
  "id": "desert-12",
  "zone": "desert",
  "name": "Jäger und Gejagte",
  "type": "hunt",
  "count": 3,
  "description": "Vertreibe die gefährlichen Kreaturen in der Umgebung.",
  "kind": "tombMummy",
  "index": 11
 },
 {
  "id": "desert-13",
  "zone": "desert",
  "name": "Ein zweiter Vermisster",
  "type": "rescue",
  "count": 1,
  "description": "Finde einen weiteren vermissten Angehörigen von Samiras Karawane.",
  "index": 12
 },
 {
  "id": "desert-14",
  "zone": "desert",
  "name": "Das Geheimnis von Sonnenwüste I – Die Spur",
  "type": "explore",
  "count": 3,
  "description": "Untersuche Sandsteintafeln und finde die Spur des alten Relikts.",
  "index": 13
 },
 {
  "id": "desert-15",
  "zone": "desert",
  "name": "Das Geheimnis von Sonnenwüste II – Der Schlüssel",
  "type": "collect",
  "count": 3,
  "description": "Sammle die drei Schlüsselfragmente.",
  "requires": "desert-14",
  "index": 14
 },
 {
  "id": "desert-16",
  "zone": "desert",
  "name": "Das Geheimnis von Sonnenwüste III – Sonnenwüsten-Siegel",
  "type": "treasure",
  "count": 1,
  "description": "Berge das Relikt und bringe es zurück.",
  "requires": "desert-15",
  "reward": "sideRelic_desert",
  "index": 15
 },
 {
  "id": "desert-17",
  "zone": "desert",
  "name": "Auftrag der Samiras Karawane",
  "type": "hunt",
  "count": 5,
  "description": "Erledige den letzten Kopfgeldauftrag der Region.",
  "kind": "sandMarauder",
  "index": 16
 },
 {
  "id": "north-01",
  "zone": "north",
  "name": "Spuren in Nordfrost",
  "type": "explore",
  "count": 2,
  "description": "Markiere zwei sichere Wege für Haldors Frostwacht.",
  "index": 0
 },
 {
  "id": "north-02",
  "zone": "north",
  "name": "Eisblumen für die Heiler",
  "type": "collect",
  "count": 3,
  "description": "Sammle Eisblumen an drei markierten Stellen.",
  "index": 1
 },
 {
  "id": "north-03",
  "zone": "north",
  "name": "Ein verlorener Vorrat",
  "type": "treasure",
  "count": 1,
  "description": "Finde eine verlorene Versorgungskiste.",
  "index": 2
 },
 {
  "id": "north-04",
  "zone": "north",
  "name": "Gefahr am Wegesrand",
  "type": "hunt",
  "count": 4,
  "description": "Sichere die Wege für Haldors Frostwacht.",
  "kind": "frostWarg",
  "index": 3
 },
 {
  "id": "north-05",
  "zone": "north",
  "name": "Bote für Haldors Frostwacht",
  "type": "delivery",
  "count": 1,
  "description": "Überbringe die Nachricht an den wartenden Boten.",
  "index": 4
 },
 {
  "id": "north-06",
  "zone": "north",
  "name": "Die Suche nach Bergkundschafter",
  "type": "rescue",
  "count": 1,
  "description": "Finde den vermissten Bergkundschafter und versorge ihn.",
  "index": 5
 },
 {
  "id": "north-07",
  "zone": "north",
  "name": "Frostkristalle für die Werkstatt",
  "type": "collect",
  "count": 3,
  "description": "Berge drei Proben: Frostkristalle.",
  "index": 6
 },
 {
  "id": "north-08",
  "zone": "north",
  "name": "Grenzsteine von Nordfrost",
  "type": "explore",
  "count": 3,
  "description": "Untersuche drei Grenzmarkierungen.",
  "index": 7
 },
 {
  "id": "north-09",
  "zone": "north",
  "name": "Die gestohlene Lieferung",
  "type": "hunt",
  "count": 3,
  "description": "Besiege die Gegner, die den Nachschub bedrohen.",
  "kind": "iceRevenant",
  "index": 8
 },
 {
  "id": "north-10",
  "zone": "north",
  "name": "Zeugnisse der Vergangenheit",
  "type": "collect",
  "count": 2,
  "description": "Berge verlorene Wachabzeichen an zwei Fundorten.",
  "index": 9
 },
 {
  "id": "north-11",
  "zone": "north",
  "name": "Ein Zeichen für die Wache",
  "type": "delivery",
  "count": 2,
  "description": "Übergib zwei versiegelte Nachrichten an die Außenposten.",
  "index": 10
 },
 {
  "id": "north-12",
  "zone": "north",
  "name": "Jäger und Gejagte",
  "type": "hunt",
  "count": 3,
  "description": "Vertreibe die gefährlichen Kreaturen in der Umgebung.",
  "kind": "snowTroll",
  "index": 11
 },
 {
  "id": "north-13",
  "zone": "north",
  "name": "Ein zweiter Vermisster",
  "type": "rescue",
  "count": 1,
  "description": "Finde einen weiteren vermissten Angehörigen von Haldors Frostwacht.",
  "index": 12
 },
 {
  "id": "north-14",
  "zone": "north",
  "name": "Das Geheimnis von Nordfrost I – Die Spur",
  "type": "explore",
  "count": 3,
  "description": "Untersuche Frostzeichen und finde die Spur des alten Relikts.",
  "index": 13
 },
 {
  "id": "north-15",
  "zone": "north",
  "name": "Das Geheimnis von Nordfrost II – Der Schlüssel",
  "type": "collect",
  "count": 3,
  "description": "Sammle die drei Schlüsselfragmente.",
  "requires": "north-14",
  "index": 14
 },
 {
  "id": "north-16",
  "zone": "north",
  "name": "Das Geheimnis von Nordfrost III – Nordfrost-Herz",
  "type": "treasure",
  "count": 1,
  "description": "Berge das Relikt und bringe es zurück.",
  "requires": "north-15",
  "reward": "sideRelic_north",
  "index": 15
 },
 {
  "id": "dragon-01",
  "zone": "dragon",
  "name": "Spuren in Drachenhöhen",
  "type": "explore",
  "count": 2,
  "description": "Markiere zwei sichere Wege für Lyssaras Himmelswacht.",
  "index": 0
 },
 {
  "id": "dragon-02",
  "zone": "dragon",
  "name": "Wolkenkraut für die Heiler",
  "type": "collect",
  "count": 3,
  "description": "Sammle Wolkenkraut an drei markierten Stellen.",
  "index": 1
 },
 {
  "id": "dragon-03",
  "zone": "dragon",
  "name": "Ein verlorener Vorrat",
  "type": "treasure",
  "count": 1,
  "description": "Finde eine verlorene Versorgungskiste.",
  "index": 2
 },
 {
  "id": "dragon-04",
  "zone": "dragon",
  "name": "Gefahr am Wegesrand",
  "type": "hunt",
  "count": 4,
  "description": "Sichere die Wege für Lyssaras Himmelswacht.",
  "kind": "skyDrake",
  "index": 3
 },
 {
  "id": "dragon-05",
  "zone": "dragon",
  "name": "Bote für Lyssaras Himmelswacht",
  "type": "delivery",
  "count": 1,
  "description": "Überbringe die Nachricht an den wartenden Boten.",
  "index": 4
 },
 {
  "id": "dragon-06",
  "zone": "dragon",
  "name": "Die Suche nach Drachenforscher",
  "type": "rescue",
  "count": 1,
  "description": "Finde den vermissten Drachenforscher und versorge ihn.",
  "index": 5
 },
 {
  "id": "dragon-07",
  "zone": "dragon",
  "name": "Schuppenfragmente für die Werkstatt",
  "type": "collect",
  "count": 3,
  "description": "Berge drei Proben: Schuppenfragmente.",
  "index": 6
 },
 {
  "id": "dragon-08",
  "zone": "dragon",
  "name": "Grenzsteine von Drachenhöhen",
  "type": "explore",
  "count": 3,
  "description": "Untersuche drei Grenzmarkierungen.",
  "index": 7
 },
 {
  "id": "dragon-09",
  "zone": "dragon",
  "name": "Die gestohlene Lieferung",
  "type": "hunt",
  "count": 3,
  "description": "Besiege die Gegner, die den Nachschub bedrohen.",
  "kind": "dragonCultist",
  "index": 8
 },
 {
  "id": "dragon-10",
  "zone": "dragon",
  "name": "Zeugnisse der Vergangenheit",
  "type": "collect",
  "count": 2,
  "description": "Berge alte Flugmarken an zwei Fundorten.",
  "index": 9
 },
 {
  "id": "dragon-11",
  "zone": "dragon",
  "name": "Ein Zeichen für die Wache",
  "type": "delivery",
  "count": 2,
  "description": "Übergib zwei versiegelte Nachrichten an die Außenposten.",
  "index": 10
 },
 {
  "id": "dragon-12",
  "zone": "dragon",
  "name": "Jäger und Gejagte",
  "type": "hunt",
  "count": 3,
  "description": "Vertreibe die gefährlichen Kreaturen in der Umgebung.",
  "kind": "cliffWyvern",
  "index": 11
 },
 {
  "id": "dragon-13",
  "zone": "dragon",
  "name": "Ein zweiter Vermisster",
  "type": "rescue",
  "count": 1,
  "description": "Finde einen weiteren vermissten Angehörigen von Lyssaras Himmelswacht.",
  "index": 12
 },
 {
  "id": "dragon-14",
  "zone": "dragon",
  "name": "Das Geheimnis von Drachenhöhen I – Die Spur",
  "type": "explore",
  "count": 3,
  "description": "Untersuche Himmelsrunen und finde die Spur des alten Relikts.",
  "index": 13
 },
 {
  "id": "dragon-15",
  "zone": "dragon",
  "name": "Das Geheimnis von Drachenhöhen II – Der Schlüssel",
  "type": "collect",
  "count": 3,
  "description": "Sammle die drei Schlüsselfragmente.",
  "requires": "dragon-14",
  "index": 14
 },
 {
  "id": "dragon-16",
  "zone": "dragon",
  "name": "Das Geheimnis von Drachenhöhen III – Drachenhöhen-Siegel",
  "type": "treasure",
  "count": 1,
  "description": "Berge das Relikt und bringe es zurück.",
  "requires": "dragon-15",
  "reward": "sideRelic_dragon",
  "index": 15
 },
 {
  "id": "fire-01",
  "zone": "fire",
  "name": "Spuren in Feuerbrand",
  "type": "explore",
  "count": 2,
  "description": "Markiere zwei sichere Wege für Ragnors Glutwacht.",
  "index": 0
 },
 {
  "id": "fire-02",
  "zone": "fire",
  "name": "Aschenblüten für die Heiler",
  "type": "collect",
  "count": 3,
  "description": "Sammle Aschenblüten an drei markierten Stellen.",
  "index": 1
 },
 {
  "id": "fire-03",
  "zone": "fire",
  "name": "Ein verlorener Vorrat",
  "type": "treasure",
  "count": 1,
  "description": "Finde eine verlorene Versorgungskiste.",
  "index": 2
 },
 {
  "id": "fire-04",
  "zone": "fire",
  "name": "Gefahr am Wegesrand",
  "type": "hunt",
  "count": 4,
  "description": "Sichere die Wege für Ragnors Glutwacht.",
  "kind": "magmaHound",
  "index": 3
 },
 {
  "id": "fire-05",
  "zone": "fire",
  "name": "Bote für Ragnors Glutwacht",
  "type": "delivery",
  "count": 1,
  "description": "Überbringe die Nachricht an den wartenden Boten.",
  "index": 4
 },
 {
  "id": "fire-06",
  "zone": "fire",
  "name": "Die Suche nach Erzsucher",
  "type": "rescue",
  "count": 1,
  "description": "Finde den vermissten Erzsucher und versorge ihn.",
  "index": 5
 },
 {
  "id": "fire-07",
  "zone": "fire",
  "name": "Lavakristalle für die Werkstatt",
  "type": "collect",
  "count": 3,
  "description": "Berge drei Proben: Lavakristalle.",
  "index": 6
 },
 {
  "id": "fire-08",
  "zone": "fire",
  "name": "Grenzsteine von Feuerbrand",
  "type": "explore",
  "count": 3,
  "description": "Untersuche drei Grenzmarkierungen.",
  "index": 7
 },
 {
  "id": "fire-09",
  "zone": "fire",
  "name": "Die gestohlene Lieferung",
  "type": "hunt",
  "count": 3,
  "description": "Besiege die Gegner, die den Nachschub bedrohen.",
  "kind": "ashKnight",
  "index": 8
 },
 {
  "id": "fire-10",
  "zone": "fire",
  "name": "Zeugnisse der Vergangenheit",
  "type": "collect",
  "count": 2,
  "description": "Berge verlorene Schmiedemarken an zwei Fundorten.",
  "index": 9
 },
 {
  "id": "fire-11",
  "zone": "fire",
  "name": "Ein Zeichen für die Wache",
  "type": "delivery",
  "count": 2,
  "description": "Übergib zwei versiegelte Nachrichten an die Außenposten.",
  "index": 10
 },
 {
  "id": "fire-12",
  "zone": "fire",
  "name": "Jäger und Gejagte",
  "type": "hunt",
  "count": 3,
  "description": "Vertreibe die gefährlichen Kreaturen in der Umgebung.",
  "kind": "flameElemental",
  "index": 11
 },
 {
  "id": "fire-13",
  "zone": "fire",
  "name": "Ein zweiter Vermisster",
  "type": "rescue",
  "count": 1,
  "description": "Finde einen weiteren vermissten Angehörigen von Ragnors Glutwacht.",
  "index": 12
 },
 {
  "id": "fire-14",
  "zone": "fire",
  "name": "Das Geheimnis von Feuerbrand I – Die Spur",
  "type": "explore",
  "count": 3,
  "description": "Untersuche Glutzeichen und finde die Spur des alten Relikts.",
  "index": 13
 },
 {
  "id": "fire-15",
  "zone": "fire",
  "name": "Das Geheimnis von Feuerbrand II – Der Schlüssel",
  "type": "collect",
  "count": 3,
  "description": "Sammle die drei Schlüsselfragmente.",
  "requires": "fire-14",
  "index": 14
 },
 {
  "id": "fire-16",
  "zone": "fire",
  "name": "Das Geheimnis von Feuerbrand III – Feuerbrand-Kern",
  "type": "treasure",
  "count": 1,
  "description": "Berge das Relikt und bringe es zurück.",
  "requires": "fire-15",
  "reward": "sideRelic_fire",
  "index": 15
 },
 {
  "id": "storm-01",
  "zone": "storm",
  "name": "Spuren in Sturminseln",
  "type": "explore",
  "count": 2,
  "description": "Markiere zwei sichere Wege für Aeris' Sturmwache.",
  "index": 0
 },
 {
  "id": "storm-02",
  "zone": "storm",
  "name": "Küstenkräuter für die Heiler",
  "type": "collect",
  "count": 3,
  "description": "Sammle Küstenkräuter an drei markierten Stellen.",
  "index": 1
 },
 {
  "id": "storm-03",
  "zone": "storm",
  "name": "Ein verlorener Vorrat",
  "type": "treasure",
  "count": 1,
  "description": "Finde eine verlorene Versorgungskiste.",
  "index": 2
 },
 {
  "id": "storm-04",
  "zone": "storm",
  "name": "Gefahr am Wegesrand",
  "type": "hunt",
  "count": 4,
  "description": "Sichere die Wege für Aeris' Sturmwache.",
  "kind": "stormWolf",
  "index": 3
 },
 {
  "id": "storm-05",
  "zone": "storm",
  "name": "Bote für Aeris' Sturmwache",
  "type": "delivery",
  "count": 1,
  "description": "Überbringe die Nachricht an den wartenden Boten.",
  "index": 4
 },
 {
  "id": "storm-06",
  "zone": "storm",
  "name": "Die Suche nach Küstenkundschafter",
  "type": "rescue",
  "count": 1,
  "description": "Finde den vermissten Küstenkundschafter und versorge ihn.",
  "index": 5
 },
 {
  "id": "storm-07",
  "zone": "storm",
  "name": "Donnersplitter für die Werkstatt",
  "type": "collect",
  "count": 3,
  "description": "Berge drei Proben: Donnersplitter.",
  "index": 6
 },
 {
  "id": "storm-08",
  "zone": "storm",
  "name": "Grenzsteine von Sturminseln",
  "type": "explore",
  "count": 3,
  "description": "Untersuche drei Grenzmarkierungen.",
  "index": 7
 },
 {
  "id": "storm-09",
  "zone": "storm",
  "name": "Die gestohlene Lieferung",
  "type": "hunt",
  "count": 3,
  "description": "Besiege die Gegner, die den Nachschub bedrohen.",
  "kind": "thunderGuard",
  "index": 8
 },
 {
  "id": "storm-10",
  "zone": "storm",
  "name": "Zeugnisse der Vergangenheit",
  "type": "collect",
  "count": 2,
  "description": "Berge gestrandete Schiffsmarken an zwei Fundorten.",
  "index": 9
 },
 {
  "id": "storm-11",
  "zone": "storm",
  "name": "Ein Zeichen für die Wache",
  "type": "delivery",
  "count": 2,
  "description": "Übergib zwei versiegelte Nachrichten an die Außenposten.",
  "index": 10
 },
 {
  "id": "storm-12",
  "zone": "storm",
  "name": "Jäger und Gejagte",
  "type": "hunt",
  "count": 3,
  "description": "Vertreibe die gefährlichen Kreaturen in der Umgebung.",
  "kind": "stormElemental",
  "index": 11
 },
 {
  "id": "storm-13",
  "zone": "storm",
  "name": "Ein zweiter Vermisster",
  "type": "rescue",
  "count": 1,
  "description": "Finde einen weiteren vermissten Angehörigen von Aeris' Sturmwache.",
  "index": 12
 },
 {
  "id": "storm-14",
  "zone": "storm",
  "name": "Das Geheimnis von Sturminseln I – Die Spur",
  "type": "explore",
  "count": 3,
  "description": "Untersuche Sturmsiegel und finde die Spur des alten Relikts.",
  "index": 13
 },
 {
  "id": "storm-15",
  "zone": "storm",
  "name": "Das Geheimnis von Sturminseln II – Der Schlüssel",
  "type": "collect",
  "count": 3,
  "description": "Sammle die drei Schlüsselfragmente.",
  "requires": "storm-14",
  "index": 14
 },
 {
  "id": "storm-16",
  "zone": "storm",
  "name": "Das Geheimnis von Sturminseln III – Sturminseln-Herz",
  "type": "treasure",
  "count": 1,
  "description": "Berge das Relikt und bringe es zurück.",
  "requires": "storm-15",
  "reward": "sideRelic_storm",
  "index": 15
 }
];
export const sideQuestTypes=Object.freeze({explore:'Erkundung',collect:'Sammeln',treasure:'Schatzsuche',hunt:'Jagd',delivery:'Botengang',rescue:'Rettung'});
export function normalizeSideProgress(raw){let out={};if(!raw||typeof raw!=='object')return out;for(let q of sideQuests){let v=raw[q.id];if(!v||typeof v!=='object')continue;let count=Math.max(0,Math.min(q.count,Math.floor(Number(v.count)||0)));out[q.id]={count,done:v.done===true&&count===q.count};}return out;}
export function normalizeSideActive(raw,progress){let out={};if(!raw||typeof raw!=='object')return out;for(let q of sideQuests)if(raw[q.zone]===q.id&&progress[q.id]&&!progress[q.id].done&&(!q.requires||progress[q.requires]?.done))out[q.zone]=q.id;return out;}
