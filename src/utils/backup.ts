// 학습 데이터 백업/복원 유틸: localStorage의 kang_ 접두사 키를 JSON으로 내보내기/불러오기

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

const PREFIX = 'kang_';

// 내보내기: 모든 kang_ 키를 수집해 JSON 문자열로 반환
export function exportBackup(): string {
  const data: Record<string, unknown> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(PREFIX)) {
      try {
        data[key] = JSON.parse(localStorage.getItem(key) ?? 'null');
      } catch {
        data[key] = localStorage.getItem(key);
      }
    }
  }
  const backup: BackupData = {
    app: 'voca-grammer',
    version: 1,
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

// 불러오기: JSON 파일을 파싱해서 kang_ 키 복원. 성공 시 복원된 키 수 반환
export function importBackup(jsonText: string): { success: boolean; count: number; error?: string } {
  try {
    const parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== 'object' || !parsed.data || typeof parsed.data !== 'object') {
      return { success: false, count: 0, error: '올바른 백업 파일이 아닙니다 (data 필드 없음)' };
    }
    let count = 0;
    for (const [key, value] of Object.entries(parsed.data)) {
      if (key.startsWith(PREFIX)) {
        localStorage.setItem(key, JSON.stringify(value));
        count++;
      }
    }
    return { success: true, count };
  } catch (e) {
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
