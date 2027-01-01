import type { Preferences } from './filters';

export const players = [
  { id: 0, name: 'LunaPlayz', age: 23, bio: 'Chill games after class?', game: 'Valorant', rank: 'Gold 2',
    genres: ['FPS', 'Co-op'], region: 'NA West', time: 'Evening', mic: 'Mic on' },
  { id: 1, name: 'KaiZero', age: 25, bio: 'One more ranked game?', game: 'League of Legends', rank: 'Plat 1',
    genres: ['MOBA', 'Casual'], region: 'NA East', time: 'Late night', mic: 'Mic on' },
  { id: 2, name: 'Nova', age: 21, bio: 'Let’s explore a new world together.', game: 'Valheim', rank: 'Casual',
    genres: ['RPG', 'Survival', 'Co-op'], region: 'NA West', time: 'Afternoon', mic: 'No mic' },
];

export function matches(player: typeof players[number], p: Preferences) {
  return player.age >= p.min && player.age <= p.max &&
    (!p.genres.length || player.genres.some(g => p.genres.includes(g))) &&
    (!p.times.length || p.times.includes(player.time)) &&
    (p.region === 'Any' || player.region === p.region) &&
    (p.mic === 'Any' || player.mic === p.mic);
}
