// Lưu trữ không giới hạn "Mẫu phiếu đã lưu" bằng IndexedDB (hỗ trợ hàng trăm MB, không bao giờ dính QuotaExceededError).
const DB_NAME = 'phieu_toan1_kntt_db'
const DB_VERSION = 1
const STORE = 'templates'
const LEGACY_KEY = 'toan1_templates'

function openDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'))
      return
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains(STORE)) {
        const os = db.createObjectStore(STORE, { keyPath: 'id' })
        os.createIndex('updatedAt', 'updatedAt', { unique: false })
      }
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

async function withStore(mode, fn) {
  const db = await openDb()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode)
    const store = tx.objectStore(STORE)
    let out
    try {
      out = fn(store)
    } catch (err) {
      reject(err)
      return
    }
    tx.oncomplete = () => {
      db.close()
      resolve(out?.result !== undefined ? out.result : out)
    }
    tx.onerror = () => {
      db.close()
      reject(tx.error)
    }
  })
}

export async function listTemplates() {
  try {
    const all = await withStore('readonly', (s) => s.getAll())
    return (Array.isArray(all) ? all : []).sort((a, b) => (b.updatedAt || b.id || 0) - (a.updatedAt || a.id || 0))
  } catch {
    return []
  }
}

export async function putTemplate(tpl) {
  await withStore('readwrite', (s) => s.put(tpl))
  return tpl
}

export async function deleteTemplateDb(id) {
  await withStore('readwrite', (s) => s.delete(id))
}

// Tự động di chuyển mẫu phiếu cũ từ localStorage sang IndexedDB lần đầu mở app
export async function migrateLegacyTemplates() {
  try {
    const raw = localStorage.getItem(LEGACY_KEY)
    if (!raw) return
    const legacy = JSON.parse(raw)
    if (Array.isArray(legacy) && legacy.length > 0) {
      const now = Date.now()
      await withStore('readwrite', (s) => {
        legacy.forEach((item, idx) => {
          if (!item || !item.sheet) return
          const ts = Number(item.updatedAt || item.createdAt || item.id) || (now - idx * 1000)
          s.put({
            id: item.id || `mig_${now}_${idx}`,
            name: item.name || `Mẫu ${idx + 1}`,
            sheet: item.sheet,
            createdAt: item.createdAt || ts,
            updatedAt: ts,
          })
        })
      })
    }
    localStorage.removeItem(LEGACY_KEY)
  } catch {
    // Giữ an toàn nếu localStorage/IndexedDB bị chặn
  }
}
