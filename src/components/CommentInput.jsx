import { useState } from 'react';

function CommentInput({ onAddComment }) {
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    onAddComment(content);
    setContent('');
  };

  return (
    <form onSubmit={handleSubmit} className="comment-input-box">
      <div className="form-group">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Tulis komentar atau tanggapan Anda di sini..."
          className="form-input"
          id="comment-textarea"
          required
        />
      </div>
      <button type="submit" className="btn-primary" id="btn-submit-comment">
        Kirim Komentar
      </button>
    </form>
  );
}

export default CommentInput;
