import { useEffect, useState } from 'react'

const LOCAL_KEY = 'pde_history_v1'

export function useHistory() {
  const [history, setHistory] = useState<string[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOCAL_KEY)
      if (raw) setHistory(JSON.parse(raw))
    } catch (e) {
      console.error('load history', e)
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(history))
    } catch (e) {
      console.error('save history', e)
    }
  }, [history])

  function push(entry: string) {
    setHistory(prev => {
      const next = [entry, ...prev.filter(e => e !== entry)].slice(0, 50)
      // POST to backend for server-side persistence (best-effort)
      fetch('/api/history', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ entry }) }).catch(() => {})
      return next
    })
  }

  return { history, push }
}
