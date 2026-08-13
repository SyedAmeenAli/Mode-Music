import type { Genre } from '../types/broadcast';

export const mockGenres: Genre[] = [
  {
    id: 'house',
    slug: 'house',
    name: 'HOUSE',
    description: 'The rhythmic pulse. Deep grooves, 4/4 structures, and emotional frequencies built for endurance.',
    visualMode: 'breathing'
  },
  {
    id: 'techno',
    slug: 'techno',
    name: 'TECHNO',
    description: 'Relentless forward momentum. Industrial textures, rigid grids, and heavy kick modulation.',
    visualMode: 'grid'
  },
  {
    id: 'breaks',
    slug: 'breaks',
    name: 'BREAKS',
    description: 'Syncopated rhythms and fractured loops. Drum patterns disassembled and rebuilt for maximum physical impact.',
    visualMode: 'split'
  },
  {
    id: 'bass',
    slug: 'bass',
    name: 'BASS',
    description: 'Sub-woofer devastation. Low-end manipulation where frequency pressure matters more than melody.',
    visualMode: 'distortion'
  },
  {
    id: 'ambient',
    slug: 'ambient',
    name: 'AMBIENT',
    description: 'Suspended time. Textural exploration, drone harmonics, and atmospheric drift.',
    visualMode: 'blur'
  },
  {
    id: 'dnb',
    slug: 'drum-and-bass',
    name: 'DRUM & BASS',
    description: 'Hyper-kinetic tempo. Breakneck percussive structures and dense sub-bass lines.',
    visualMode: 'vibration'
  },
  {
    id: 'ukg',
    slug: 'uk-garage',
    name: 'UK GARAGE',
    description: 'Shuffle and swing. Cut-up vocals, tight snares, and heavily syncopated basslines.',
    visualMode: 'split'
  },
  {
    id: 'disco',
    slug: 'disco',
    name: 'DISCO',
    description: 'The original groove. Live instrumentation, driving basslines, and euphoric strings.',
    visualMode: 'breathing'
  },
  {
    id: 'leftfield',
    slug: 'leftfield',
    name: 'LEFTFIELD',
    description: 'Out of bounds. Genre-agnostic sonic experimentation ignoring traditional club structures.',
    visualMode: 'asymmetric'
  },
  {
    id: 'psytrance',
    slug: 'psytrance',
    name: 'PSYTRANCE',
    description: 'High-speed synthetic transcendence. Rolling basslines and complex psychedelic sound design.',
    visualMode: 'radial'
  },
  {
    id: 'experimental',
    slug: 'experimental',
    name: 'EXPERIMENTAL',
    description: 'Sonic deconstruction. The breaking of conventions and re-assembly of noise.',
    visualMode: 'asymmetric'
  }
];

export const getGenreById = (id: string) => mockGenres.find(g => g.id === id);
export const getGenreBySlug = (slug: string) => mockGenres.find(g => g.slug === slug);
export const getAllGenres = () => [...mockGenres];
