import { WordItem } from '../types';
import { elemVocabData } from './elemVocabData';
import { middleVocabData } from './midVocabData';
import { highVocabData } from './highVocabData';

export const vocabData: WordItem[] = [
  ...elemVocabData,
  ...middleVocabData,
  ...highVocabData
];
