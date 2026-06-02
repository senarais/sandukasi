import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const StoreContext = createContext(null)

const KEY = 'sandukasi:v1'

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {}
  } catch {
    return {}
  }
}

export function StoreProvider({ children }) {
  const initial = load()
  const [savedArticles, setSavedArticles] = useState(initial.savedArticles || [])
  const [ratings, setRatings] = useState(initial.ratings || {}) // {materialId: 1-5}
  const [comments, setComments] = useState(initial.comments || {}) // {materialId: [..]}
  const [drafts, setDrafts] = useState(initial.drafts || []) // konten tulisan pengguna
  const [votes, setVotes] = useState(initial.votes || {}) // {topicId/answerKey: 1}

  useEffect(() => {
    localStorage.setItem(
      KEY,
      JSON.stringify({ savedArticles, ratings, comments, drafts, votes }),
    )
  }, [savedArticles, ratings, comments, drafts, votes])

  const value = useMemo(
    () => ({
      savedArticles,
      toggleSave: (id) =>
        setSavedArticles((s) =>
          s.includes(id) ? s.filter((x) => x !== id) : [...s, id],
        ),
      isSaved: (id) => savedArticles.includes(id),

      ratings,
      rate: (id, value) => setRatings((r) => ({ ...r, [id]: value })),

      comments,
      addComment: (id, text) =>
        setComments((c) => ({
          ...c,
          [id]: [
            { name: 'Kamu', avatar: 'Ku', text, time: 'Baru saja' },
            ...(c[id] || []),
          ],
        })),

      drafts,
      addDraft: (draft) => {
        const entry = { ...draft, id: `draft-${Date.now()}`, createdAt: Date.now() }
        setDrafts((d) => [entry, ...d])
        return entry
      },
      removeDraft: (id) => setDrafts((d) => d.filter((x) => x.id !== id)),

      votes,
      toggleVote: (key) =>
        setVotes((v) => {
          const next = { ...v }
          if (next[key]) delete next[key]
          else next[key] = 1
          return next
        }),
      hasVoted: (key) => Boolean(votes[key]),
    }),
    [savedArticles, ratings, comments, drafts, votes],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
