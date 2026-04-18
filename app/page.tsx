'use client';

import { useState, useEffect, useCallback } from 'react';
import styles from './page.module.css';

interface GitHubUser {
  login: string;
  avatar_url: string;
  followers: number;
  following: number;
  public_repos: number;
  name: string | null;
  bio: string | null;
}

export default function Home() {
  const [username, setUsername] = useState('');
  const [userData, setUserData] = useState<GitHubUser | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isLive, setIsLive] = useState(false);

  const fetchGitHubData = useCallback(async () => {
    if (!username.trim()) return;

    try {
      const response = await fetch(`/api/github?username=${encodeURIComponent(username.trim())}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch data');
      }

      setUserData(data);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setUserData(null);
    }
  }, [username]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await fetchGitHubData();
    setLoading(false);
  };

  // Live update effect
  useEffect(() => {
    if (!isLive || !userData) return;

    const interval = setInterval(() => {
      fetchGitHubData();
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [isLive, userData, fetchGitHubData]);

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>LiveFlow</h1>
          <p className={styles.subtitle}>Real-time GitHub Follower Counter</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.searchForm}>
          <div className={styles.inputWrapper}>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter GitHub username..."
              className={styles.input}
            />
            <button
              type="submit"
              disabled={loading || !username.trim()}
              className={styles.button}
            >
              {loading ? 'Loading...' : 'Track'}
            </button>
          </div>
          {userData && (
            <label className={styles.liveToggle}>
              <input
                type="checkbox"
                checked={isLive}
                onChange={(e) => setIsLive(e.target.checked)}
              />
              <span className={styles.liveIndicator}></span>
              Live Updates {isLive && '(30s)'}
            </label>
          )}
        </form>

        {error && <div className={styles.error}>{error}</div>}

        {userData && (
          <div className={styles.card}>
            <div className={styles.cardGlow}></div>
            <div className={styles.cardContent}>
              <div className={styles.avatarContainer}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={userData.avatar_url}
                  alt={userData.login}
                  className={styles.avatar}
                />
                <div className={styles.avatarRing}></div>
              </div>

              <div className={styles.userInfo}>
                {userData.name && (
                  <h2 className={styles.displayName}>{userData.name}</h2>
                )}
                <a
                  href={`https://github.com/${userData.login}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.username}
                >
                  @{userData.login}
                </a>
                {userData.bio && <p className={styles.bio}>{userData.bio}</p>}
              </div>

              <div className={styles.stats}>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>
                    {userData.followers.toLocaleString()}
                  </div>
                  <div className={styles.statLabel}>Followers</div>
                  {isLive && <div className={styles.pulse}></div>}
                </div>
                <div className={styles.statDivider}></div>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>
                    {userData.following.toLocaleString()}
                  </div>
                  <div className={styles.statLabel}>Following</div>
                </div>
                <div className={styles.statDivider}></div>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>
                    {userData.public_repos.toLocaleString()}
                  </div>
                  <div className={styles.statLabel}>Repos</div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className={styles.footer}>
          <p>Powered by GitHub API • Built with Next.js</p>
        </div>
      </div>
    </main>
  );
}
