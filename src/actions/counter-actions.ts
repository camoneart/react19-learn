'use server';

import { revalidatePath } from 'next/cache';
import fs from 'fs/promises';
import path from 'path';

// データファイルのパス
const DATA_FILE = path.join(process.cwd(), 'data', 'count.json');

// データディレクトリの初期化
async function ensureDataDir() {
  const dataDir = path.join(process.cwd(), 'data');
  try {
    await fs.access(dataDir);
  } catch {
    await fs.mkdir(dataDir, { recursive: true });
  }
}

// カウントの取得
export async function getCount(): Promise<number> {
  await ensureDataDir();
  try {
    const data = await fs.readFile(DATA_FILE, 'utf-8');
    const { count } = JSON.parse(data);
    return count;
  } catch {
    // ファイルが存在しない場合は0を返して初期化
    await fs.writeFile(DATA_FILE, JSON.stringify({ count: 0 }));
    return 0;
  }
}

// カウントの保存
async function saveCount(count: number) {
  await ensureDataDir();
  await fs.writeFile(DATA_FILE, JSON.stringify({ count }));
}

// インクリメント
export async function increment() {
  const currentCount = await getCount();
  await saveCount(currentCount + 1);
  revalidatePath('/'); // ページを再検証して最新データを表示
}

// デクリメント
export async function decrement() {
  const currentCount = await getCount();
  await saveCount(currentCount - 1);
  revalidatePath('/'); // ページを再検証して最新データを表示
}
