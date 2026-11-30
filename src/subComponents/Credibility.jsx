import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { profile } from '../data/profile'
import { Work } from '../data/WorkData'

const Wrap = styled.section`
  position: relative;
  z-index: 3;
  margin-top: 1.4rem;
  margin-left: calc(5rem + 5vw);
  width: min(50vw, 780px);
  box-sizing: border-box;
  color: ${(props) => props.theme.text};
  font-family: 'Ubuntu Mono', monospace;

  h2 {
    display: block;
    font-size: 1rem;
    color: #ffc83d;
    margin-bottom: 0.7rem;
  }
  ul {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
  }
  li {
    padding: 0.35rem 0.9rem;
    border-radius: 12px;
    background: rgba(252, 246, 244, 0.08);
    border: 1px solid rgba(252, 246, 244, 0.2);
    font-size: 0.9rem;
    line-height: 1.35;
  }
  li b {
    color: #1fd1b0;
  }
  .open {
    background: #1fd1b0;
    color: #0b0820;
    font-weight: 700;
    border-color: #1fd1b0;
  }

  @media (max-width: 899px) {
    width: 88vw;
    margin: 1.2rem auto 0;
  }
`

const CACHE_KEY = 'gh-stats-v1'

// Public GitHub numbers, fetched in the visitor's browser. If GitHub is unreachable
// or rate-limited, that chip is simply left out.
function useGitHub(user) {
  const [stats, setStats] = useState(null)
  useEffect(() => {
    let alive = true
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null')
      if (cached) { setStats(cached); return }
    } catch { /* ignore */ }
    ;(async () => {
      try {
        const [u, r] = await Promise.all([
          fetch(`https://api.github.com/users/${user}`),
          fetch(`https://api.github.com/users/${user}/repos?sort=pushed&per_page=1`),
        ])
        if (!u.ok) return
        const info = await u.json()
        const repos = r.ok ? await r.json() : []
        const data = { repos: info.public_repos, lastPush: repos[0] && repos[0].pushed_at }
        try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(data)) } catch { /* ignore */ }
        if (alive) setStats(data)
      } catch { /* offline: show nothing */ }
    })()
    return () => { alive = false }
  }, [user])
  return stats
}

const monthYear = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })

export default function Credibility() {
  const gh = useGitHub(profile.githubUser)
  const count = (kind) => Work.filter((w) => w.kind === kind).length

  return (
    <Wrap aria-label="Highlights">
      <h2>Highlights</h2>
      <ul>
        {profile.availability ? <li className="open">{profile.availability}</li> : null}
        <li><b>Now:</b> {profile.status} (since Dec 2025)</li>
        <li>
          <b>{Work.length} projects:</b> {count('In-house')} in-house, {count('Client')} client, {count('Personal')} personal
        </li>
        {gh ? (
          <li>
            <b>GitHub:</b> {gh.repos} public repositories
            {gh.lastPush ? `, last push ${monthYear(gh.lastPush)}` : ''}
          </li>
        ) : null}
        <li><b>Education:</b> B.Tech IT, CGPA 7.52 / 10</li>
        {profile.achievements.map((a) => (
          <li key={a}>{a}</li>
        ))}
        {profile.certifications.map((c) => (
          <li key={c.name}>
            <b>Certified:</b> {c.name}
            {c.issuer ? `, ${c.issuer}` : ''}
            {c.year ? ` (${c.year})` : ''}
          </li>
        ))}
      </ul>
    </Wrap>
  )
}
