import { WordItem } from '../types';
import { elemVocabData } from './elemVocabData';
import { middleVocabData } from './midVocabData';
import { highVocabData } from './highVocabData';
import { extraMidVocab1 } from './extraMidVocab1';
import { extraMidVocab1b } from './extraMidVocab1b';
import { extraHighVocab2 } from './extraHighVocab2';
import { extraHighVocab4 } from './extraHighVocab4';
import { extraElemVocab2 } from './extraElemVocab2';
import { extraMidVocab2 } from './extraMidVocab2';
import { extraHighVocab3 } from './extraHighVocab3';
import { extraElemVocab3 } from './extraElemVocab3';
import { extraMidVocab3 } from './extraMidVocab3';
import { extraHighVocab5 } from './extraHighVocab5';

export const vocabData: WordItem[] = [
  ...elemVocabData,
  ...extraElemVocab2,
  ...extraElemVocab3,
  ...middleVocabData,
  ...extraMidVocab1,
  ...extraMidVocab1b,
  ...extraMidVocab2,
  ...extraMidVocab3,
  ...highVocabData,
  ...extraHighVocab2,
  ...extraHighVocab4,
  ...extraHighVocab3,
  ...extraHighVocab5
];
