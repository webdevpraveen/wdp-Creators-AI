import fs from 'fs'
import path from 'path'

const DATA_DIR = path.join(process.cwd(), 'data')

function ensureDir(): void {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true })
}

export function readCache<T>(filename: string): T | null {
  try {
    const filepath = path.join(DATA_DIR, filename)
    if (!fs.existsSync(filepath)) return null
    return JSON.parse(fs.readFileSync(filepath, 'utf-8')) as T
  } catch {
    return null
  }
}

export function writeCache<T>(filename: string, data: T): void {
  ensureDir()
  fs.writeFileSync(path.join(DATA_DIR, filename), JSON.stringify(data, null, 2), 'utf-8')
}
