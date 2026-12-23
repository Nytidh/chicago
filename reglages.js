/* ——————————————————————————————————————————————————————————————
   RÉGLAGES DE LA CARTE. C'est le seul fichier que le staff a besoin d'ouvrir.
   —————————————————————————————————————————————————————————————— */
window.DI_CARTE = {

  /* Adresse du forum, sans barre finale, et adresse de la page de la carte. */
  forum: 'https://nytidh-test.forumactif.com',
  page: 'https://nytidh-test.forumactif.com/h2-carte-de-chicago',

  /* Qui tient chaque quartier ? À changer à la main, au fil des intrigues.
     camp : 'ciel', 'enfer' ou 'dispute'. note : une phrase facultative, montrée dans la fiche du quartier. */
  territoires: {
    loop:      { camp: 'dispute', note: '' },
    north:     { camp: 'dispute', note: '' },
    northwest: { camp: 'dispute', note: '' },
    west:      { camp: 'dispute', note: '' },
    south:     { camp: 'dispute', note: '' },
    yards:     { camp: 'dispute', note: '' },
    calumet:   { camp: 'dispute', note: '' }
  },

  /* Zones d'influence des gangs, en 1921. Tracé approximatif, à ajuster librement.
     zone : des points « est,nord » en mètres depuis le carrefour State et Madison. */
  gangs: [
    { nom: 'La bande de Dean O’Banion', couleur: '#5E9C7A', note: 'Ils volent, ils vendent de l’alcool et ils ne supportent pas les Genna. O’Banion refuse de toucher à la prostitution.', zone: '-300,900 750,950 800,2300 300,4300 -1600,4300 -1900,3250 -1560,3150 -330,3100 -330,1500' },
    { nom: 'La Main noire de Little Sicily', couleur: '#B4483C', note: 'Une lettre anonyme, une menace, une somme à payer. Presque tout le monde paie.', zone: '-1560,3150 -330,3100 -330,1500 -1150,1480 -1500,2200' },
    { nom: 'Les frères Genna', couleur: '#D08A3A', note: 'Six frères, et un alambic dans une cuisine sur deux de Taylor Street.', zone: '-3500,-620 -1180,-620 -1180,-1960 -3500,-1960' },
    { nom: 'Valley Gang', couleur: '#8C7BB8', note: 'Terry Druggan et Frankie Lake vendent de la bière et sont devenus riches en un an.', zone: '-3500,-1960 -1000,-1960 -1000,-2900 -3500,-3100' },
    { nom: 'Johnny Torrio', couleur: '#C9A04A', note: 'Il a repris les affaires de Colosimo en 1920. Il parle doucement, ne boit pas, et un certain Al Capone travaille pour lui.', zone: '-640,-1500 700,-1500 1000,-3000 1150,-4700 -640,-4700' },
    { nom: 'Les rois du policy', couleur: '#4E8FB0', note: 'Ils tiennent la loterie clandestine de la Black Belt. On mise quelques cents, et tout le quartier joue.', zone: '-300,-4700 1150,-4700 1400,-6200 1500,-8200 -300,-8200' },
    { nom: 'Ragen’s Colts', couleur: '#6FA24C', note: 'Un club sportif irlandais. Il casse aussi des jambes, sur commande.', zone: '-1500,-6000 -300,-6000 -300,-8600 -1500,-8600' },
    { nom: 'Saltis et McErlane', couleur: '#A9618A', note: 'Joe Saltis et Frank McErlane fournissent en bière les bars à l’ouest des abattoirs, même ceux qui n’ont rien demandé.', zone: '-5600,-6600 -2600,-6600 -2600,-9600 -5600,-9600' },
    { nom: 'Les O’Donnell du West Side', couleur: '#5C79B5', note: 'Klondike O’Donnell et ses frères tiennent les bars autour de Madison Street.', zone: '-9300,1400 -5200,1400 -5200,-1600 -9300,-1600' }
  ],

  /* Scènes à signaler à la main, par exemple un sujet ouvert à tous.
     { lieu: 'navypier', titre: 'Le bal du pavillon', lien: '/t42-le-bal-du-pavillon', qui: 'Ouvert à tous' } */
  scenes: []
};
