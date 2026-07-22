import { Link } from 'react-router-dom';
import { ThumbsUp, ThumbsDown, MessageSquare } from 'lucide-react';
import { postedAt } from '../utils/date';

function ThreadItem({
  id,
  title,
  body,
  category,
  createdAt,
  upVotesBy,
  downVotesBy,
  totalComments,
  user, // The author of the thread
  authUser,
  onUpvote,
  onDownvote,
}) {
  const isUpvoted = authUser && upVotesBy.includes(authUser.id);
  const isDownvoted = authUser && downVotesBy.includes(authUser.id);

  return (
    <article className="glass-card thread-item fade-in">
      <div className="thread-item-header">
        <span className="thread-category">#{category}</span>
        <span className="thread-time">{postedAt(createdAt)}</span>
      </div>

      <div>
        <Link to={`/threads/${id}`}>
          <h2 className="thread-title">{title}</h2>
        </Link>
        <p className="thread-body-snippet" dangerouslySetInnerHTML={{ __html: body }} />
      </div>

      <div className="thread-item-footer">
        <div className="author-info">
          {user?.avatar && (
            <img
              src={user.avatar}
              alt={user.name}
              className="author-avatar"
            />
          )}
          <span className="author-name">{user?.name || 'Anonim'}</span>
        </div>

        <div className="thread-actions">
          <button
            onClick={() => onUpvote(id)}
            className={`action-button upvote ${isUpvoted ? 'active' : ''}`}
            title="Suka"
          >
            <ThumbsUp size={16} />
            <span>{upVotesBy.length}</span>
          </button>
          <button
            onClick={() => onDownvote(id)}
            className={`action-button downvote ${isDownvoted ? 'active' : ''}`}
            title="Tidak Suka"
          >
            <ThumbsDown size={16} />
            <span>{downVotesBy.length}</span>
          </button>
          <div className="action-button" title="Komentar">
            <MessageSquare size={16} />
            <span>{totalComments}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default ThreadItem;
