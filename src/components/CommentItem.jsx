import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { postedAt } from '../utils/date';

function CommentItem({
  id,
  content,
  createdAt,
  upVotesBy,
  downVotesBy,
  owner,
  authUser,
  onUpvote,
  onDownvote,
}) {
  const isUpvoted = authUser && upVotesBy.includes(authUser.id);
  const isDownvoted = authUser && downVotesBy.includes(authUser.id);

  return (
    <div className="glass-card comment-item fade-in">
      <div className="thread-item-header" style={{ marginBottom: '8px' }}>
        <div className="author-info">
          {owner?.avatar && (
            <img
              src={owner.avatar}
              alt={owner.name}
              className="author-avatar"
            />
          )}
          <span className="author-name">{owner?.name || 'Anonim'}</span>
        </div>
        <span className="thread-time">{postedAt(createdAt)}</span>
      </div>

      <div className="comment-body" dangerouslySetInnerHTML={{ __html: content }} />

      <div className="thread-item-footer" style={{ marginTop: '12px', paddingTop: '8px', borderTop: 'none' }}>
        <div />
        <div className="thread-actions">
          <button
            onClick={() => onUpvote(id)}
            className={`action-button upvote ${isUpvoted ? 'active' : ''}`}
            title="Suka"
          >
            <ThumbsUp size={14} />
            <span>{upVotesBy.length}</span>
          </button>
          <button
            onClick={() => onDownvote(id)}
            className={`action-button downvote ${isDownvoted ? 'active' : ''}`}
            title="Tidak Suka"
          >
            <ThumbsDown size={14} />
            <span>{downVotesBy.length}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default CommentItem;
