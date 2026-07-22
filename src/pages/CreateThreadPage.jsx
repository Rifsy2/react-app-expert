import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Navigate } from 'react-router-dom';
import { asyncCreateThread } from '../states/threads/slice';

function CreateThreadPage() {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [body, setBody] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const authUser = useSelector((state) => state.authUser);

  // If not logged in, redirect to login page
  if (!authUser) {
    return <Navigate to="/login" />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    dispatch(asyncCreateThread({ title, body, category }))
      .then(() => {
        navigate('/');
      });
  };

  return (
    <div className="container">
      <div className="glass-card fade-in" style={{ maxWidth: '700px', margin: '0 auto' }}>
        <h1 className="comments-title" style={{ marginBottom: '24px' }}>
          Buat Diskusi Baru
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="title">Judul Diskusi</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="form-input"
              placeholder="Apa yang ingin Anda bahas?"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="category">Kategori (Opsional)</label>
            <input
              type="text"
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="form-input"
              placeholder="Contoh: react, javascript, css (default: general)"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="body">Isi Diskusi</label>
            <textarea
              id="body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="form-input"
              placeholder="Tuliskan detail pertanyaan atau topik diskusi Anda..."
              required
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '24px' }}>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="btn-secondary"
            >
              Batal
            </button>
            <button
              type="submit"
              className="btn-primary"
              id="btn-submit-thread"
            >
              Buat Thread
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateThreadPage;
