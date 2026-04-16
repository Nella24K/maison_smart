export type MurVideoTechId = 'smd' | 'gob' | 'cob';

export interface MurVideoTechContent {
  id: MurVideoTechId;
  name: string;
  abbrTitle: string;
  intro: string;
  interior: string;
  exterior: string;
}

export const MUR_VIDEO_TECH_CONTENT: Record<MurVideoTechId, MurVideoTechContent> = {
  smd: {
    id: 'smd',
    name: 'SMD',
    abbrTitle: 'Surface Mounted Device',
    intro:
      'La technologie SMD assemble les diodes directement sur la carte : c’est la base la plus répandue des murs LED modulaires. Elle offre un excellent compromis entre finesse de pas de pixel, luminosité et maintenance sur site, avant de choisir un contexte intérieur ou extérieur.',
    interior:
      'En intérieur, le SMD brille dans les salons home cinéma, salles de réunion et espaces retail : luminosité maîtrisée, rendu précis et intégration discrète derrière un cadre sur mesure.',
    exterior:
      'En extérieur, le SMD demande un habillage étanche (caisson, façade ventilée ou série IP adaptée) et une luminosité élevée pour lutter contre le soleil. Nous dimensionnons le mur pour tenir dans le temps face aux intempéries.'
  },
  gob: {
    id: 'gob',
    name: 'GOB',
    abbrTitle: 'Glue On Board',
    intro:
      'Le GOB ajoute une couche de résine sur la face d’affichage pour protéger les LED. C’est une réponse idéale aux environnements exposés aux chocs, à la poussière ou aux manipulations, tout en conservant une base type SMD performante.',
    interior:
      'En intérieur, le GOB sécurise les zones à fort passage (hall, musées, lieux événementiels) : surface lissée, nettoyage facilité et meilleure résistance aux micro-rayures du quotidien.',
    exterior:
      'En extérieur, la résine complète une étanchéité sérieuse du module : elle limite l’infiltration et protège les soudures face aux projections. Nous calibrons toujours le flux lumineux et la ventilation pour une tenue longue durée.'
  },
  cob: {
    id: 'cob',
    name: 'COB',
    abbrTitle: 'Chip On Board',
    intro:
      'Le COB colle les puces LED sur le substrat puis les encapsule : le rendu est très homogène, avec une surface qui paraît continue et des angles de vision larges — particulièrement apprécié sur les pas de pixel très fins.',
    interior:
      'En intérieur, le COB sublime les murs premium et les espaces où l’on regarde de près : moins de « grille » visible, image douce et élégante pour showrooms, suites hôtelières ou résidences haut de gamme.',
    exterior:
      'En extérieur, le COB impose une conception rigoureuse (dissipation thermique, protection UV, étanchéité). Nous sélectionnons des intégrations conçues pour l’open air afin de garder homogénéité et fiabilité.'
  }
};

export function isMurVideoTechId(value: string | null): value is MurVideoTechId {
  return value === 'smd' || value === 'gob' || value === 'cob';
}
