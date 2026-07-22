import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import {
  asyncPopulateUsersAndThreads,
  asyncToggleUpvoteThread,
  asyncToggleDownvoteThread,
} from '../states/threads/slice';
import ThreadList from '../components/ThreadList';
import CategoryFilter from '../components/CategoryFilter';

function HomePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const threads = useSelector((state) => state.threads);
  const users = useSelector((state) => state.users);
  const authUser = useSelector((state) => state.authUser);

  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    dispatch(asyncPopulateUsersAndThreads());
  }, [dispatch]);

  const handleUpvote = (id) => {
    dispatch(asyncToggleUpvoteThread(id));
  };

  const handleDownvote = (id) => {
    dispatch(asyncToggleDownvoteThread(id));
  };

  const handleCreateThreadClick = () => {
    if (!authUser) {
      toast.error('Silakan login terlebih dahulu untuk membuat thread baru.');
      navigate('/login');
    } else {
      navigate('/new');
    }
  };

  // Get unique categories from threads list
  const categories = Array.from(new Set(threads.map((t) => t.category))).filter(Boolean);

  // Filter threads by category
  const filteredThreads = selectedCategory
    ? threads.filter((t) => t.category === selectedCategory)
    : threads;

  return (
    <div className="container">
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <h1 className="comments-title" style={{ marginTop: '20px', marginBottom: '20px' }}>
        Daftar Diskusi
      </h1>

      <ThreadList
        threads={filteredThreads}
        users={users}
        authUser={authUser}
        onUpvote={handleUpvote}
        onDownvote={handleDownvote}
      />

      <button
        onClick={handleCreateThreadClick}
        className="fab-create"
        id="fab-create"
        title="Buat Thread Baru"
      >
        <Plus size={24} />
      </button>
    </div>
  );
}

export default HomePage;
