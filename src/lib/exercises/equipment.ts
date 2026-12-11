import type { Lang } from '../i18n/languages';

/**
 * The Equipment hubs (GLOSSARY.md): the app's ~80 equipment values grouped
 * the way people search ("dumbbell exercises"). This is the one place that
 * maps them. A value mapped to `null` is an accessory (a bench, a rack, a
 * pull-up bar…) that doesn't make a group of its own; an exercise with no
 * value in any group is a bodyweight one.
 */

export const GROUPS = [
	'dumbbell',
	'barbell',
	'kettlebell',
	'cable',
	'machine',
	'smith-machine',
	'bands',
	'bodyweight',
	'suspension-trainer',
	'ez-bar',
	'stability-ball',
	'medicine-ball',
	'plates'
] as const;

export type Group = (typeof GROUPS)[number];

/** Each group's slug in the other Site languages (the English one is its id). */
export const GROUP_SLUGS: Record<Group, Record<Exclude<Lang, 'en'>, string>> = {
	dumbbell: { uk: 'z-hanteliamy', de: 'kurzhantel', es: 'mancuernas', fr: 'halteres', pt: 'halteres' },
	barbell: { uk: 'zi-shtanhoiu', de: 'langhantel', es: 'barra', fr: 'barre', pt: 'barra' },
	kettlebell: { uk: 'z-hyreiu', de: 'kettlebell', es: 'kettlebell', fr: 'kettlebell', pt: 'kettlebell' },
	cable: { uk: 'na-blokakh', de: 'kabelzug', es: 'polea', fr: 'poulie', pt: 'polia' },
	machine: { uk: 'na-trenazherakh', de: 'geraete', es: 'maquina', fr: 'machine', pt: 'maquina' },
	'smith-machine': {
		uk: 'v-mashyni-smita',
		de: 'smith-maschine',
		es: 'maquina-smith',
		fr: 'machine-smith',
		pt: 'maquina-de-smith'
	},
	bands: {
		uk: 'z-humovymy-strichkamy',
		de: 'fitnessbaender',
		es: 'bandas-elasticas',
		fr: 'elastique',
		pt: 'bandas-elasticas'
	},
	bodyweight: {
		uk: 'z-vlasnoiu-vahoiu',
		de: 'koerpergewicht',
		es: 'peso-corporal',
		fr: 'poids-du-corps',
		pt: 'peso-do-corpo'
	},
	'suspension-trainer': {
		uk: 'na-petliakh',
		de: 'schlingentrainer',
		es: 'suspension',
		fr: 'sangles-de-suspension',
		pt: 'fitas-de-suspensao'
	},
	'ez-bar': { uk: 'z-ez-shtanhoiu', de: 'ez-stange', es: 'barra-ez', fr: 'barre-ez', pt: 'barra-ez' },
	'stability-ball': {
		uk: 'z-fitbolom',
		de: 'gymnastikball',
		es: 'fitball',
		fr: 'ballon-de-stabilite',
		pt: 'bola-de-estabilidade'
	},
	'medicine-ball': {
		uk: 'z-medbolom',
		de: 'medizinball',
		es: 'balon-medicinal',
		fr: 'ballon-medicinal',
		pt: 'bola-medicinal'
	},
	plates: { uk: 'z-mlyntsiamy', de: 'hantelscheiben', es: 'discos', fr: 'disques', pt: 'discos' }
};

/** The path segment the Equipment hubs sit under, after the hub's own. */
export const EQUIPMENT_PREFIX: Record<Exclude<Lang, 'en'>, string> = {
	uk: '/obladnannia',
	de: '/ausruestung',
	es: '/material',
	fr: '/materiel',
	pt: '/equipamento'
};

const NAMED: Record<string, Group | null> = {
	Dumbbells: 'dumbbell',
	Barbell: 'barbell',
	'Trap Bar': 'barbell',
	'Ez Bar': 'ez-bar',
	Kettlebell: 'kettlebell',
	Bands: 'bands',
	'Loop Bands': 'bands',
	'Suspension Trainer': 'suspension-trainer',
	'Smith Machine': 'smith-machine',
	'Stability Ball': 'stability-ball',
	'Medicine Ball': 'medicine-ball',
	Plates: 'plates',
	Elliptical: 'machine',
	'Assault Bike': 'machine'
};

/** The group one of the app's equipment values belongs to, or null for an accessory. */
export function groupOf(value: string): Group | null {
	if (value in NAMED) return NAMED[value];
	if (/Cable (Machine|Attachment)$/.test(value)) return 'cable';
	if (/Machine\b/.test(value)) return 'machine';
	return null;
}

/**
 * Every group an exercise belongs to. Plates count only when nothing else
 * carries them (a barbell's plates make it a barbell exercise), and an
 * exercise in no group is a bodyweight one.
 */
export function groupsOf(equipment: string[]): Group[] {
	const groups = new Set(equipment.map(groupOf).filter((g): g is Group => g !== null));
	if (groups.size > 1) groups.delete('plates');
	if (!groups.size) groups.add('bodyweight');
	return GROUPS.filter((g) => groups.has(g));
}

/** An Equipment hub's English path. */
export const groupPath = (g: Group) => `/exercises/equipment/${g}`;
