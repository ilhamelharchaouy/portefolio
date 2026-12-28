import { useState } from 'react';
import ilhamCollectionImg from '../assets/images/project_ilham_collection_1798026677841.jpg';
import color4youImg from '../assets/images/project_color4you_1798026679616.jpg';
import easycolocImg from '../assets/images/project_easycoloc_1798026679338.jpg';
import type { Locale, ProjectItem } from '../data/portfolio';

interface ProjectArtworkProps {
  projectId: ProjectItem['id'];
  locale: Locale;
  featured?: boolean;
}

const PROJECT_MEDIA: Record<
  ProjectItem['id'],
  { src: string; altFr: string; altEn: string; labelFr: string; labelEn: string }
> = {
  'ilham-collection': {
    src: ilhamCollectionImg,
    altFr: 'Caftan marocain en soie brodée et parure de mariage pour le projet IlhamCollection',
    altEn: 'Embroidered Moroccan silk caftan and bridal jewelry for the IlhamCollection project',
    labelFr: 'Catalogue · Location de caftans',
    labelEn: 'Catalog · Caftan rental',
  },
  color4you: {
    src: color4youImg,
    altFr: 'Bibliothèque contemporaine lumineuse illustrant l’application de gestion Color4You',
    altEn: 'Modern bright library interior illustrating the Color4You management app',
    labelFr: 'Bibliothèque · Réservations',
    labelEn: 'Library · Reservations',
  },
  easycoloc: {
    src: easycolocImg,
    altFr: 'Espace de colocation moderne et épuré illustrant l’application EasyColoc',
    altEn: 'Minimalist modern shared apartment space illustrating the EasyColoc app',
    labelFr: 'Colocation · Dépenses partagées',
    labelEn: 'Shared housing · Expenses',
  },
};

export function ProjectArtwork({ projectId, locale, featured = false }: ProjectArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const media = PROJECT_MEDIA[projectId];
  const isFr = locale === 'fr';
  const alt = isFr ? media.altFr : media.altEn;
  const caption = isFr ? media.labelFr : media.labelEn;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl bg-navy-900 ${
        featured ? 'aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px]' : 'aspect-[16/10]'
      }`}
    >
      {!imgFailed ? (
        <img
          src={media.src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={featured ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.035]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-navy-900 to-navy-700 p-6 text-center">
          <span className="font-display text-lg font-semibold text-white">{caption}</span>
        </div>
      )}

      {/* Voile mesuré assurant la lisibilité du libellé en bas de visuel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy-950/75 via-navy-950/30 to-transparent"
      />
      <p className="pointer-events-none absolute bottom-3 left-4 font-mono text-[11px] font-medium text-white/90">
        {caption}
      </p>
    </div>
  );
}
