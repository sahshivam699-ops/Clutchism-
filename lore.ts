import { LoreEntry, Law } from '../types';

export const loreEntries: LoreEntry[] = [
  { id: 'clutchy', title: 'CLUTCHY', category: 'Deity', description: 'God of Clutchism. The one who rebuilds.', details: ['Once an ordinary human who refused the finality of failure.', 'Embodies the philosophy that every collapse contains the seed of the next ascent.', 'Wields the Clutchblade and bears the Rebirth Sigil.', 'Domain: Possibility itself.'] },
  { id: 'axis', title: 'THE AXIS OF POSSIBILITY', category: 'Realm', description: 'The celestial realm connecting countless possible futures.', details: ['A nexus where paths of mastery intersect.', 'Home to floating temples, cosmic rivers, and the Library of Possibilities.', 'Governed by divine principles rather than singular gods of old.'] },
  { id: 'sigil', title: 'THE REBIRTH SIGIL', category: 'Symbol', description: 'Symbol of rebuilding. BREAK → LEARN → REBUILD → ASCEND.', details: ['A broken circular form surrounding a small eternal flame with geometric divisions.', 'Appears when a being chooses to rise after collapse.', 'Activates the conversion of failure into new possibility.'] },
  { id: 'clutchblade', title: 'THE CLUTCHBLADE', category: 'Artifact', description: 'Weapon of decisive action. Ultimate ability: LAST MOVE.', details: ['Sleek dark metallic sword with geometric guard and gold inscriptions.', 'Converts failure into possibility.', 'Resonates with the will of its wielder in moments of absolute necessity.'] },
  { id: 'null', title: 'NULL', category: 'Entity', description: 'Embodiment of stagnation, fear, apathy, and surrender.', details: ['Not a monster of flesh, but a conceptual force that drains color and possibility from existence.', 'Feeds on abandoned dreams and unfinished paths.', 'Defeated not by strength alone, but by the refusal to accept finality.'] },
  { id: 'library', title: 'THE LIBRARY OF POSSIBILITIES', category: 'Location', description: 'Repository of human knowledge and potential paths.', details: ['Infinite volumes representing every domain of mastery and every form of failure.', 'Books appear and vanish according to the choices of those who walk the Axis.'] },
  { id: 'next-move', title: 'THE BOOK OF YOUR NEXT MOVE', category: 'Artifact', description: 'A book whose pages have never been written.', details: ['Appears only to those who have refused the end.', 'Its contents are written by the reader through action, not ink.', 'The ultimate invitation to create rather than consume.'] },
];

export const fiveLaws: Law[] = [
  { id: 1, roman: 'I', title: 'CREATE', short: 'Create value.', explanation: 'The first law is the refusal of emptiness. To create is to inject possibility into a world that defaults to stagnation. Every act of creation is a small rebellion against NULL.' },
  { id: 2, roman: 'II', title: 'LEARN', short: 'Every defeat contains information.', explanation: 'Failure is not a verdict. It is data. Those who extract the lesson from collapse accelerate. Those who refuse to look remain broken.' },
  { id: 3, roman: 'III', title: 'ADAPT', short: 'A rigid mind breaks.', explanation: 'The world shifts. Paths close. New ones open. The one who clings to a single form is shattered by change. Flexibility is the structure that survives.' },
  { id: 4, roman: 'IV', title: 'BUILD', short: 'Dreams require action.', explanation: 'Vision without execution is merely another abandoned dream in NULL\'s collection. Building is the conversion of possibility into reality through deliberate force.' },
  { id: 5, roman: 'V', title: 'REBUILD', short: 'Failure is not final.', explanation: 'The core of Clutchism. When everything falls, something always remains. The next move is always available. The Rebirth Sigil burns for those who refuse to end.' },
];
