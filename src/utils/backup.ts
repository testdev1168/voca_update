import { getAppStorageKeys, isAppStorageKey, RAW_STORAGE_KEYS } from './storage.ts';

// 학습 데이터 백업/복원 유틸: 앱이 사용하는 localStorage 키를 JSON으로 내보내기/불러오기

function dateKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export interface BackupData {
  app: string;
  version: number;
  exportedAt: string;
  data: Record<string, unknown>;
}

const BACKUP_APP = 'voca-grammer';
const BACKUP_VERSION = 2;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function restoreLegacyValue(key: string, value: unknown): string {
  if (RAW_STORAGE_KEYS.has(key)) {
    return typeof value === 'string' ? value : String(value);
  }
  return JSON.stringify(value) ?? 'null';
}

// 내보내기: 앱 저장 키의 원본 문자열을 그대로 수집해 JSON 문자열로 반환
export function exportBackup(): string {
  const data: Record<string, string> = {};
  for (const key of getAppStorageKeys()) {
    const value = localStorage.getItem(key);
    if (value !== null) data[key] = value;
  }
  const backup: BackupData = {
    app: BACKUP_APP,
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    data,
  };
  return JSON.stringify(backup, null, 2);
}

// 다운로드 트리거
export function downloadBackup() {
  const json = exportBackup();
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `voca-backup-${dateKey()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// 불러오기: 현재 형식의 원본 문자열과 기존 버전의 JSON 값을 복원
export function importBackup(jsonText: string): { success: boolean; count: number; error?: string } {
  try {
    const parsed: unknown = JSON.parse(jsonText);
    if (!isRecord(parsed) || !isRecord(parsed.data)) {
      return { success: false, count: 0, error: '올바른 백업 파일이 아닙니다 (data 필드 없음)' };
    }
    if (parsed.app !== BACKUP_APP) {
      return { success: false, count: 0, error: '다른 앱의 백업 파일입니다' };
    }
    if (parsed.version !== 1 && parsed.version !== BACKUP_VERSION) {
      return { success: false, count: 0, error: '지원하지 않는 백업 버전입니다' };
    }
    const entries = Object.entries(parsed.data).filter(([key]) => isAppStorageKey(key));
    if (parsed.version === BACKUP_VERSION && entries.some(([, value]) => typeof value !== 'string')) {
      return { success: false, count: 0, error: '백업 데이터 형식이 올바르지 않습니다' };
    }
    for (const [key, value] of entries) {
      const restored = parsed.version === BACKUP_VERSION
        ? value as string
        : restoreLegacyValue(key, value);
      localStorage.setItem(key, restored);
    }
    return { success: true, count: entries.length };
  } catch {
    return { success: false, count: 0, error: 'JSON 파싱 실패: 파일이 손상되었을 수 있습니다' };
  }
}

// 파일 선택 input 트리거 후 콜백으로 텍스트 전달
export function pickBackupFile(onPicked: (text: string) => void, onError: (msg: string) => void) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json,application/json';
  input.onchange = () => {
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') onPicked(reader.result);
    };
    reader.onerror = () => onError('파일을 읽을 수 없습니다');
    reader.readAsText(file);
  };
  input.click();
}
