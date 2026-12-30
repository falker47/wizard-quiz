// L'elenco dei file e la versione scritti in sw.js. Come si comporta l'uso senza rete lo prova strumenti/senzarete.mjs.
import test from 'node:test'; import assert from 'node:assert/strict';
import { confronta } from '../../strumenti/versione.mjs';

test('sw.js ha l’elenco dei file e la versione aggiornati', () => {
  const { ora, giusto } = confronta(), righe = new Set(ora.split('\n')), cambiate = giusto.split('\n').filter(r => !righe.has(r));
  assert.ok(ora === giusto, `sw.js è rimasto indietro: lancia «node strumenti/versione.mjs». Righe da cambiare:\n${cambiate.join('\n')}`);
});
