import ThreadItem from './ThreadItem';

function ThreadList({ threads, users, authUser, onUpvote, onDownvote }) {
  if (threads.length === 0) {
    return (
      <div className="empty-state">
        <p>Tidak ada thread yang ditemukan.</p>
      </div>
    );
  }

  return (
    <div className="thread-list">
      {threads.map((thread) => {
        const user = users.find((u) => u.id === thread.ownerId);
        return (
          <ThreadItem
            key={thread.id}
            {...thread}
            user={user}
            authUser={authUser}
            onUpvote={onUpvote}
            onDownvote={onDownvote}
          />
        );
      })}
    </div>
  );
}

export default ThreadList;
