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

  /* Les gangs de l'annexe La pègre. couleur : celle de leurs zones sur la carte. note : une phrase, montrée dans l'onglet Territoires. */
  gangs: [
    { id: 'southside', nom: 'Le gang du South Side', couleur: '#C9A04A', note: 'Il a repris les affaires de Colosimo : les maisons closes, les salles de jeu et la bière.' },
    { id: 'northside', nom: 'Le gang du North Side', couleur: '#5E9C7A', note: 'Il vit de l’alcool, des cambriolages et des élections. Il ne touche pas à la prostitution.' },
    { id: 'genna', nom: 'Les frères Genna', couleur: '#D08A3A', note: 'Des familles du quartier distillent pour eux à la maison, contre quinze dollars par jour.' },
    { id: 'valley', nom: 'Le Valley Gang', couleur: '#8C7BB8', note: 'Une vieille bande de voleurs qui vend de la bière depuis la Prohibition.' },
    { id: 'odonnell', nom: 'Les O’Donnell', couleur: '#5C79B5', note: 'Ils fournissent en bière les bars de leur secteur et n’y veulent pas de concurrents.' },
    { id: 'ragen', nom: 'Ragen’s Colts', couleur: '#6FA24C', note: 'Un club sportif que des politiciens font venir les jours de vote pour truquer les résultats.' },
    { id: 'saltis', nom: 'Saltis et McErlane', couleur: '#A9618A', note: 'Ils obligent les bars du quartier à acheter leur bière.' },
    { id: 'policy', nom: 'Les rois du policy', couleur: '#4E8FB0', note: 'Leurs coureurs ramassent de porte en porte les mises de la loterie clandestine.' },
    { id: 'tongs', nom: 'Les tongs', couleur: '#3FA79B', note: 'On Leong et Hip Sing, deux associations chinoises rivales qui gagnent de l’argent avec le jeu.' },
    { id: 'mainnoire', nom: 'La Main noire', couleur: '#B4483C', note: 'Des maîtres chanteurs qui signent leurs lettres d’une main noire.' },
    { id: 'riverrats', nom: 'Les River Rats', couleur: '#D3C36A', note: 'D’anciens vendeurs de journaux. Ils versent une part au gang du North Side, et la trouvent trop grosse.' }
  ],

  /* Qui tient chaque zone ? gang : l'identifiant d'un gang ci-dessus, ou '' si personne ne la tient.
     trace : des points « est,nord » en mètres depuis le carrefour State et Madison. Tracé approximatif, à ajuster librement. */
  zones: [
    { nom: 'Sud du Loop', gang: 'southside', trace: '-640,-640 320,-640 420,-1609 -640,-1609' },
    { nom: 'Le Levee', gang: 'southside', trace: '-640,-1609 420,-1609 960,-3000 1150,-4700 -640,-4700 -640,-3760 -130,-3760 -130,-3020 -640,-3020' },
    { nom: 'Chinatown', gang: 'tongs', trace: '-640,-3020 -130,-3020 -130,-3760 -640,-3760' },
    { nom: 'Near North Side', gang: 'northside', trace: '-330,900 750,950 640,1960 -330,1960' },
    { nom: 'Gold Coast', gang: 'northside', trace: '-330,1960 640,1960 420,2300 220,3219 -330,3219' },
    { nom: 'Lincoln Park', gang: 'northside', trace: '-1609,3219 220,3219 40,4828 -1609,4828' },
    { nom: 'Uptown', gang: 'northside', trace: '-3300,8850 -1300,8850 -1500,10460 -3300,10460' },
    { nom: 'Little Hell', gang: 'mainnoire', trace: '-1560,3219 -330,3219 -330,1500 -1150,1480 -1500,2200' },
    { nom: 'Goose Island', gang: 'riverrats', trace: '-2560,3219 -1560,3219 -1500,2200 -1300,1700 -1700,1780 -2080,2300' },
    { nom: 'Clybourn Avenue', gang: 'riverrats', trace: '-2420,3219 -1609,3219 -1609,4828 -3300,4828 -2900,4100' },
    { nom: 'Little Italy', gang: 'genna', trace: '-3500,-620 -1180,-620 -1180,-1960 -3500,-1960' },
    { nom: 'Maxwell Street', gang: 'valley', trace: '-3500,-1960 -1000,-1960 -1000,-2900 -3500,-3100' },
    { nom: 'Madison Street, à l’ouest', gang: 'odonnell', trace: '-9300,1400 -5200,1400 -5200,-1600 -9300,-1600' },
    { nom: 'Black Belt', gang: 'policy', trace: '-300,-4700 1150,-4700 1400,-6200 1500,-8200 -300,-8200' },
    { nom: 'Canaryville', gang: 'ragen', trace: '-1500,-6000 -300,-6000 -300,-8600 -1500,-8600' },
    { nom: 'Back of the Yards', gang: 'saltis', trace: '-5600,-6600 -2600,-6600 -2600,-9600 -5600,-9600' }
  ],

  /* Le sujet du forum où le staff colle les territoires, par exemple '/t45-territoires'. La carte lit son premier message à chaque ouverture, et il remplace alors les réglages ci-dessus.
     Les visiteurs doivent pouvoir le lire, et le staff doit être le seul à pouvoir y écrire. Vide : seuls les réglages ci-dessus comptent. */
  sujetTerritoires: '',

  /* Le bottin des habitations, par exemple '/t45-habitations' : un message du staff au modèle « Par sections », une ligne par logement, « Uptown » ou « Pension Dolan · Uptown ».
     La fiche d'un lieu habité montre alors ses habitants. Vide : rien ne s'affiche. Le profil a le même réglage dans la Régie, habitations.sujet. */
  sujetHabitations: '/t45-habitations',

  /* RPs à signaler à la main, par exemple un sujet ouvert à tous.
     { lieu: 'navypier', titre: 'Le bal du pavillon', lien: '/t42-le-bal-du-pavillon', qui: 'Ouvert à tous' } */
  scenes: []
};
