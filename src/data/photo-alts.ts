// Description de chaque photo (ce que l'on voit), utilisée pour le texte
// alternatif des images : accessibilité et référencement (Google Images).
// La page ajoute le contexte (réalisation ou domaine) à la suite.
// Une photo sans description reçoit un texte générique : en ajouter une ici
// pour chaque nouvelle photo.

export const photoAlts: Record<string, string> = {
  // Accueil
  "accueil-couverture": "Pelle mécanique au pied d'une falaise, au bord d'un terrain de football en Valais",

  // Chalet à Ausserberg
  "chantier-chalet-ausserberg-couverture": "Vue aérienne du chalet sous échafaudage, avec ses murs en béton",
  "chantier-chalet-ausserberg-1": "Camion pompe à béton et camions malaxeurs dans le village, vue de drone",
  "chantier-chalet-ausserberg-2": "Pelle araignée dans la fouille, coffrages des murs au milieu des chalets",
  "chantier-chalet-ausserberg-3": "Pelle mécanique sur pneus terrassant la fouille à côté d'un chalet en bois",
  "chantier-chalet-ausserberg-4": "Grand coffrage de mur en béton étayé dans la pente",
  "chantier-chalet-ausserberg-5": "Mur en béton décoffré au bord de la fouille, vue de drone",
  "chantier-chalet-ausserberg-6": "Murs en béton armé et coffrages dans la fouille",
  "chantier-chalet-ausserberg-7": "Maçons coffrant un mur en béton, mini pelle en arrière plan",
  "chantier-chalet-ausserberg-8": "Deux ouvriers portant des panneaux de coffrage devant les murs en béton",
  "chantier-chalet-ausserberg-9": "Murs en béton décoffrés contre le vieux chalet, ouvrier sur le chantier",

  // Chalet à La Tzoumaz
  "chantier-chalet-la-tzoumaz-couverture": "Camion pompe à béton au coucher du soleil sur le chantier du chalet",
  "chantier-chalet-la-tzoumaz-1": "Murs en béton armé et coffrages face aux montagnes enneigées",
  "chantier-chalet-la-tzoumaz-2": "Pelle mécanique sur le terrain terrassé avant le radier",
  "chantier-chalet-la-tzoumaz-3": "Radier en béton avec instrument de mesure et pelle mécanique",
  "chantier-chalet-la-tzoumaz-4": "Bétonnage à la pompe vu de drone, au milieu des chalets",
  "chantier-chalet-la-tzoumaz-5": "Armatures de la dalle avant bétonnage, vue de drone",
  "chantier-chalet-la-tzoumaz-6": "Mur en béton décoffré et remblai, au soleil couchant",
  "chantier-chalet-la-tzoumaz-7": "Escalier extérieur en béton le long du chalet",
  "chantier-chalet-la-tzoumaz-8": "Chalet terminé avec son mur de soutènement et sa terrasse",

  // Chambre de captage d'Ovronnaz
  "chantier-chambre-captage-ovronnaz-couverture": "Tranchée de conduite et pelle mécanique dans l'alpage, sous les falaises",
  "chantier-chambre-captage-ovronnaz-1": "Tranchée de conduite à flanc de coteau, vue de drone",
  "chantier-chambre-captage-ovronnaz-2": "Pelle araignée avec godet cribleur dans la pente",
  "chantier-chambre-captage-ovronnaz-3": "Coffrage des murs de la chambre de captage dans la fouille",
  "chantier-chambre-captage-ovronnaz-4": "Ouvriers dans le coffrage de la chambre de captage, vue de dessus",
  "chantier-chambre-captage-ovronnaz-5": "Hélicoptère au dessus de la tranchée et de la fouille de la chambre",
  "chantier-chambre-captage-ovronnaz-6": "Hélicoptère héliportant du matériel vers le chantier de montagne",
  "chantier-chambre-captage-ovronnaz-7": "Bétonnage par hélicoptère avec benne à béton, ouvriers en orange",
  "chantier-chambre-captage-ovronnaz-8": "Intérieur de la chambre de captage en béton avec armatures",
  "chantier-chambre-captage-ovronnaz-9": "Murs en béton décoffrés de la chambre de captage",
  "chantier-chambre-captage-ovronnaz-10": "Chambre de captage en béton terminée, vue de dessus",
  "chantier-chambre-captage-ovronnaz-11": "Tranchée de conduite remblayée dans l'alpage, vue de drone",
  "chantier-chambre-captage-ovronnaz-12": "Pose des tuyaux dans la tranchée rocheuse, en montagne",

  // Halle Favre
  "chantier-halle-favre-couverture": "Halle terminée et place en enrobé neuf",
  "chantier-halle-favre-1": "Plateforme terrassée et chargeuse devant la halle",
  "chantier-halle-favre-2": "Halle en construction et engins de chantier, vue de drone",
  "chantier-halle-favre-3": "Halle et place terrassée au pied des montagnes",
  "chantier-halle-favre-4": "Halle et sa place vues de drone, au milieu des vergers",
  "chantier-halle-favre-5": "Halle terminée et place en enrobé, vue de drone",

  // Padel de Riddes
  "chantier-padel-riddes-couverture": "Bétonnage de la dalle du padel à la pompe, vue de drone",
  "chantier-padel-riddes-1": "Pelle mécanique décapant le terrain du futur padel",
  "chantier-padel-riddes-2": "Terrassement du terrain près de l'autoroute, vue de drone",
  "chantier-padel-riddes-3": "Pelle mécanique sur la grave compactée",
  "chantier-padel-riddes-4": "Plateforme en grave et pelle mécanique, vue de drone",
  "chantier-padel-riddes-5": "Armatures de la dalle vues de dessus",
  "chantier-padel-riddes-6": "Camion pompe et camions malaxeurs bétonnant la dalle",
  "chantier-padel-riddes-7": "Bras de la pompe à béton au dessus de la dalle armée",
  "chantier-padel-riddes-8": "Dalle en béton terminée, vue de drone",

  // Terrain de football d'Isérables
  "chantier-terrain-de-football-iserables-couverture": "Enrochement terminé le long du terrain de football",
  "chantier-terrain-de-football-iserables-1": "Pelle mécanique et blocs d'enrochement au bord du terrain",
  "chantier-terrain-de-football-iserables-2": "Talus en cours de terrassement au dessus du terrain, vue de drone",
  "chantier-terrain-de-football-iserables-3": "Pelle mécanique et dumper sur chenilles dans le talus",
  "chantier-terrain-de-football-iserables-4": "Deux engins de terrassement travaillant dans la pente",
  "chantier-terrain-de-football-iserables-5": "Terrassement du talus sous le village, vue de drone",
  "chantier-terrain-de-football-iserables-6": "Pelles mécaniques dans le talus au bord du terrain de football",
  "chantier-terrain-de-football-iserables-7": "Pelles mécaniques sur le talus terrassé, vue de drone",
  "chantier-terrain-de-football-iserables-8": "Pelle mécanique devant la paroi rocheuse",
  "chantier-terrain-de-football-iserables-9": "Pelle mécanique au pied de la falaise, terrain de football au premier plan",
  "chantier-terrain-de-football-iserables-10": "Mur d'enrochement terminé au pied du talus",
  "chantier-terrain-de-football-iserables-11": "Enrochement terminé et pelouse du terrain de football",

  // Aménagements extérieurs
  "domaine-amenagements-exterieurs-couverture": "Mur en pierres sèches le long d'une route, chalet en arrière plan",
  "domaine-amenagements-exterieurs-1": "Escalier en dalles de pierre et murets fleuris devant un chalet",
  "domaine-amenagements-exterieurs-2": "Murs en pierre et terrasses autour d'un chalet neuf",
  "domaine-amenagements-exterieurs-3": "Angle d'un mur en pierres sèches le long d'un chemin",
  "domaine-amenagements-exterieurs-4": "Pelle avec pince posant des blocs de pierre sur un mur",
  "domaine-amenagements-exterieurs-5": "Long mur en pierres naturelles devant une maison",
  "domaine-amenagements-exterieurs-6": "Ouvriers montant un mur en pierres sèches dans la pente",
  "domaine-amenagements-exterieurs-7": "Pince de pelle déposant de la terre dans un massif circulaire en pierre",
  "domaine-amenagements-exterieurs-8": "Mur de soutènement en pierre sous une villa moderne",
  "domaine-amenagements-exterieurs-9": "Ouvrier posant des marches en pierre massive",
  "domaine-amenagements-exterieurs-10": "Machiniste souriant aux commandes d'une mini pelle",

  // Démolition
  "domaine-demolition-couverture": "Démolition d'un chalet à la pelle mécanique, tri du bois sur place",
  "domaine-demolition-1": "Démolition d'un bâtiment, pelles et camion chargé de bois",
  "domaine-demolition-2": "Pelle mécanique de démolition équipée d'une pince",
  "domaine-demolition-3": "Terrain dégagé après démolition, vue de drone",

  // Déneigement
  "domaine-deneigement-couverture": "Fraise à neige dégageant une route de montagne",
  "domaine-deneigement-1": "Chargeuse évacuant la neige au bord d'une route",
  "domaine-deneigement-2": "Chargeuse équipée d'une lame à neige orange",
  "domaine-deneigement-3": "Camion Guy Monnet & Fils sur une route enneigée",
  "domaine-deneigement-4": "Deux camions rouges Guy Monnet & Fils dans la neige",
  "domaine-deneigement-5": "Village de montagne sous la neige, vue de drone",

  // Génie civil
  "domaine-genie-civil-couverture": "Chantier de giratoire et tuyaux en béton, vue de drone",
  "domaine-genie-civil-1": "Chantier de route forestière dans les mélèzes, vue de drone",
  "domaine-genie-civil-2": "Camion Guy Monnet & Fils chargé par une fraiseuse",
  "domaine-genie-civil-3": "Giratoire en construction le long de la voie ferrée",
  "domaine-genie-civil-4": "Pose de conduites et gaines sous la route, vue de drone",
  "domaine-genie-civil-5": "Deux pelles mécaniques construisant un mur de soutènement en forêt",
  "domaine-genie-civil-6": "Mur de soutènement en construction le long d'une route forestière",
  "domaine-genie-civil-7": "Rouleaux compresseurs sur un parking en construction",
  "domaine-genie-civil-8": "Tranchée de conduites le long d'une bordure de giratoire",
  "domaine-genie-civil-9": "Pelle sur pneus chargeant des gravats sur un chantier routier",
  "domaine-genie-civil-10": "Giratoire en travaux, vue de drone",
  "domaine-genie-civil-11": "Route forestière en construction, pelle et engins dans la pente",
  "domaine-genie-civil-12": "Chantier de génie civil en ville, vue de drone",
  "domaine-genie-civil-13": "Pelle mécanique au bout d'un mur de soutènement terminé",
  "domaine-genie-civil-14": "Route forestière et mur de soutènement terminés",
  "domaine-genie-civil-15": "Giratoire et parking terminés, rouleaux en finition",
  "domaine-genie-civil-16": "Rouleaux compresseurs sur l'enrobé neuf d'un parking",
  "domaine-genie-civil-17": "Ouvrier réglant une bordure en béton au bord de la route",

  // Maçonnerie
  "domaine-maconnerie-couverture": "Murs en béton armé et coffrages face aux montagnes enneigées",
  "domaine-maconnerie-1": "Maçon coffrant une semelle en béton, visseuse en main",
  "domaine-maconnerie-2": "Maçonne guidant le tuyau de la pompe à béton dans le coffrage",
  "domaine-maconnerie-3": "Deux ouvriers portant des panneaux de coffrage devant des murs en béton",
  "domaine-maconnerie-4": "Grand coffrage de mur en béton étayé dans la pente",

  // Pelles araignées
  "domaine-pelles-araignees-couverture": "Pelle araignée terrassant une pente raide, vue de drone",
  "domaine-pelles-araignees-1": "Pelle araignée rouge sur un terrain en pente près d'un chalet",
  "domaine-pelles-araignees-2": "Machiniste dans la cabine d'une pelle araignée",

  // Revalorisation des matériaux
  "domaine-revalorisation-materiaux-couverture": "Crible mobile et tas de gravier au centre de Riddes",
  "domaine-revalorisation-materiaux-1": "Concasseur, crible et chargeuse au centre de revalorisation",
  "domaine-revalorisation-materiaux-2": "Crible mobile jaune et tas de matériaux triés",
  "domaine-revalorisation-materiaux-3": "Installations de tri et chargeuse, vue d'ensemble",
  "domaine-revalorisation-materiaux-4": "Chargeuse et engin sur chenilles au centre de tri",
  "domaine-revalorisation-materiaux-5": "Chargeuse sur chenilles rouge au milieu des matériaux",

  // Terrassement
  "domaine-terrassement-couverture": "Pelle mécanique Hitachi sur un terrain en pente, vallée du Rhône en arrière plan",
  "domaine-terrassement-1": "Fouille de bâtiment terrassée, vue de drone",
  "domaine-terrassement-2": "Grande fouille en pente au milieu d'un village, vue de drone",
  "domaine-terrassement-3": "Pelle mécanique dans une fouille entre les maisons",
  "domaine-terrassement-4": "Pelle mécanique Hitachi équipée d'une pince devant des chalets",
  "domaine-terrassement-5": "Fouille et installations de chantier, vue de drone",
  "domaine-terrassement-6": "Pelle mécanique terrassant au milieu des immeubles",
  "domaine-terrassement-7": "Pelle mécanique Kobelco dans un terrain décapé",
  "domaine-terrassement-8": "Fouille de bâtiment au bord d'une route, vue de drone",
  "domaine-terrassement-9": "Grande fouille de bâtiment et pelle mécanique",
  "domaine-terrassement-10": "Pelle mécanique chargeant des déblais près d'un chalet",
  "domaine-terrassement-11": "Terrain décapé avant construction, vue de drone",
  "domaine-terrassement-12": "Pelle araignée terrassant une pente raide, vue de drone",
  "domaine-terrassement-13": "Plateforme terrassée et chargeuse devant une halle",

  // Transport
  "domaine-transport-couverture": "Rangée de camions rouges Guy Monnet & Fils au dépôt",
  "domaine-transport-1": "Deux camions chargés de big bags sur une route de montagne",
  "domaine-transport-2": "Camion Guy Monnet & Fils chargé par une fraiseuse",
  "domaine-transport-3": "Camions rouges alignés sous le hangar du dépôt",
  "domaine-transport-4": "Camions chargés de big bags sur une piste d'alpage",
};
