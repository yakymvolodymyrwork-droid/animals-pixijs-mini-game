import { HerdsmanGame } from './game/HerdsmanGame';
import { DomScoreSink } from './game/ui/DomScoreSink';

const root = document.getElementById('game-root');
const scoreEl = document.getElementById('score');

if (!root || !scoreEl) {
  throw new Error('Missing #game-root or #score in index.html');
}

const scoreSink = new DomScoreSink(scoreEl);
const game = new HerdsmanGame(root);

void game.init(scoreSink);
