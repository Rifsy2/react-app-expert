import CommentItem from './CommentItem';

function CommentList({ comments, authUser, onUpvote, onDownvote }) {
  if (comments.length === 0) {
    return (
      <div className="empty-state">
        <p>Belum ada komentar. Jadilah yang pertama memberikan tanggapan!</p>
      </div>
    );
  }

  return (
    <div className="comments-list">
      {comments.map((comment) => (
        <CommentItem
          key={comment.id}
          {...comment}
          authUser={authUser}
          onUpvote={onUpvote}
          onDownvote={onDownvote}
        />
      ))}
    </div>
  );
}

export default CommentList;
