import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { asyncReceiveLeaderboards } from '../states/leaderboards/slice';

function LeaderboardsPage() {
  const dispatch = useDispatch();
  const leaderboards = useSelector((state) => state.leaderboards);

  useEffect(() => {
    dispatch(asyncReceiveLeaderboards());
  }, [dispatch]);

  const getRankClass = (index) => {
    if (index === 0) return 'rank-1';
    if (index === 1) return 'rank-2';
    if (index === 2) return 'rank-3';
    return 'rank-other';
  };

  return (
    <div className="container">
      <div className="glass-card fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h1 className="comments-title" style={{ marginBottom: '24px' }}>
          Klasemen Pengguna Aktif
        </h1>

        <div className="leaderboards-list">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '0 20px 8px 20px',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              fontSize: '0.9rem',
              fontWeight: '600',
              color: 'var(--text-muted)',
            }}
          >
            <span>Pengguna</span>
            <span>Skor</span>
          </div>

          {leaderboards.map((item, index) => (
            <div key={item.user.id} className="leaderboard-item">
              <div className="leaderboard-rank-user">
                <span className={`rank-badge ${getRankClass(index)}`}>
                  {index + 1}
                </span>
                {item.user.avatar && (
                  <img
                    src={item.user.avatar}
                    alt={item.user.name}
                    className="user-avatar"
                  />
                )}
                <span className="author-name">{item.user.name}</span>
              </div>
              <span className="leaderboard-score">{item.score}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LeaderboardsPage;
