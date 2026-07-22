import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ThumbsUp, ThumbsDown, ArrowLeft } from 'lucide-react';
import {
  asyncReceiveThreadDetail,
  asyncCreateComment,
  asyncToggleUpvoteThreadDetail,
  asyncToggleDownvoteThreadDetail,
  asyncToggleUpvoteComment,
  asyncToggleDownvoteComment,
} from '../states/threadDetail/slice';
import CommentList from '../components/CommentList';
import CommentInput from '../components/CommentInput';
import { postedAt } from '../utils/date';

function ThreadDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const threadDetail = useSelector((state) => state.threadDetail);
  const authUser = useSelector((state) => state.authUser);

  useEffect(() => {
    dispatch(asyncReceiveThreadDetail(id));
  }, [id, dispatch]);

  const handleUpvoteThread = () => {
    dispatch(asyncToggleUpvoteThreadDetail());
  };

  const handleDownvoteThread = () => {
    dispatch(asyncToggleDownvoteThreadDetail());
  };

  const handleAddComment = (content) => {
    dispatch(asyncCreateComment({ threadId: id, content }));
  };

  const handleUpvoteComment = (commentId) => {
    dispatch(asyncToggleUpvoteComment(commentId));
  };

  const handleDownvoteComment = (commentId) => {
    dispatch(asyncToggleDownvoteComment(commentId));
  };

  if (!threadDetail) {
    return (
      <div className="container">
        <div className="empty-state">
          <p>Memuat detail thread...</p>
        </div>
      </div>
    );
  }

  const isUpvoted = authUser && threadDetail.upVotesBy.includes(authUser.id);
  const isDownvoted = authUser && threadDetail.downVotesBy.includes(authUser.id);

  return (
    <div className="container fade-in">
      <Link to="/" className="action-button" style={{ marginBottom: '24px', display: 'inline-flex' }}>
        <ArrowLeft size={16} />
        Kembali ke Beranda
      </Link>

      <article className="glass-card thread-detail-container">
        <div className="thread-item-header">
          <span className="thread-category">#{threadDetail.category}</span>
          <span className="thread-time">{postedAt(threadDetail.createdAt)}</span>
        </div>

        <div>
          <h1 className="thread-detail-title">{threadDetail.title}</h1>
          <div className="thread-detail-body" dangerouslySetInnerHTML={{ __html: threadDetail.body }} />
        </div>

        <div className="thread-item-footer">
          <div className="author-info">
            {threadDetail.owner?.avatar && (
              <img
                src={threadDetail.owner.avatar}
                alt={threadDetail.owner.name}
                className="author-avatar"
              />
            )}
            <span className="author-name">Dibuat oleh {threadDetail.owner?.name}</span>
          </div>

          <div className="thread-actions">
            <button
              onClick={handleUpvoteThread}
              className={`action-button upvote ${isUpvoted ? 'active' : ''}`}
              title="Suka"
            >
              <ThumbsUp size={18} />
              <span>{threadDetail.upVotesBy.length}</span>
            </button>
            <button
              onClick={handleDownvoteThread}
              className={`action-button downvote ${isDownvoted ? 'active' : ''}`}
              title="Tidak Suka"
            >
              <ThumbsDown size={18} />
              <span>{threadDetail.downVotesBy.length}</span>
            </button>
          </div>
        </div>
      </article>

      <section className="comments-section">
        <h2 className="comments-title">
          Komentar ({threadDetail.comments.length})
        </h2>

        {authUser ? (
          <CommentInput onAddComment={handleAddComment} />
        ) : (
          <div className="glass-card" style={{ marginBottom: '24px', textAlign: 'center', padding: '16px' }}>
            <p className="text-secondary">
              Silakan{' '}
              <Link to="/login" className="auth-link">
                Login
              </Link>{' '}
              untuk memberikan komentar pada thread ini.
            </p>
          </div>
        )}

        <CommentList
          comments={threadDetail.comments}
          authUser={authUser}
          onUpvote={handleUpvoteComment}
          onDownvote={handleDownvoteComment}
        />
      </section>
    </div>
  );
}

export default ThreadDetailPage;
