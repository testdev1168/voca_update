const APP_STORAGE_PREFIXES = ['kang_', 'curriculum_'];

const APP_STORAGE_KEYS = new Set([
  'listening_source',
  'listening_level',
  'listening_mode',
  'listening_song_id',
  'listening_free_mode',
  'listening_status_filter',
  'opic_mode',
  'opic_week',
  'opic_level',
  'opic_memorized_only',
  'opic_free_mode',
  'opic_status_filter',
  'reading_level',
  'reading_selected_id',
  'reading_answers',
  'reading_submitted',
  'reading_quiz_mode',
  'reading_study_mode',
  'reading_day',
  'reading_free_mode',
  'vocab_level',
  'vocab_view_mode',
  'vocab_filter_status',
  'vocab_day',
  'vocab_day_migration_version',
  'vocab_hide_mode',
  'vocab_status_v2',
  'vocab_free_mode',
  'search_query',
  'search_tab',
  'memorized_words',
]);

export const RAW_STORAGE_KEYS = new Set([
  'kang_view',
  'kang_chapter',
  'kang_unit',
  'kang_theme',
  'kang_onboarded',
  'kang_install_dismissed',
  'search_query',
  'search_tab',
]);

export function isAppStorageKey(key: string): boolean {
  return APP_STORAGE_PREFIXES.some((prefix) => key.startsWith(prefix)) || APP_STORAGE_KEYS.has(key);
}

export function getAppStorageKeys(storage: Pick<Storage, 'length' | 'key'> = localStorage): string[] {
  const keys: string[] = [];
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (key && isAppStorageKey(key)) keys.push(key);
  }
  return keys;
}
