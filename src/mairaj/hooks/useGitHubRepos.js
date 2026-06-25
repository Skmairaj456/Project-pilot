import { useEffect, useState } from 'react'

export function useGitHubRepos(username) {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    setLoading(true)

    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=30`)
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        if (cancelled || !Array.isArray(data)) return
        setRepos(
          data
            .filter((r) => !r.fork)
            .map((r) => ({
              name: r.name,
              description: r.description || 'No description provided.',
              language: r.language || '—',
              stars: r.stargazers_count,
              url: r.html_url,
              updated: r.updated_at,
            }))
        )
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => { cancelled = true }
  }, [username])

  return { repos, loading }
}
