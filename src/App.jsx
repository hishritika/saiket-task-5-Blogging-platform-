import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TopicFilters from './components/TopicFilters';
import BlogGrid from './components/BlogGrid';
import Footer from './components/Footer';
import CreateBlog from './components/CreateBlog';
import Dashboard from './components/Dashboard';
import CategoriesPage from './components/CategoriesPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import { blogPosts } from './data/blogData';
import { supabase } from './lib/supabaseClient';
import './App.css';

export default function App() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');
  const [editingPost, setEditingPost] = useState(null);
  const [currentArticle, setCurrentArticle] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [searchVal, setSearchVal] = useState('');

  // Categories list
  const categories = ['Technology', 'Travel', 'Lifestyle', 'Business', 'Design'];

  // Fetch posts from Supabase with fallback to local mock data
  useEffect(() => {
    async function fetchPosts() {
      try {
        setIsLoading(true);
        const hasCredentials = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY;
        const isPlaceholder = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_URL.includes('your_supabase_project_url');
        if (!hasCredentials || isPlaceholder) {
          console.warn('Supabase credentials missing or set to placeholder. Falling back to local mock data.');
          setPosts(blogPosts);
          return;
        }

        const { data, error } = await supabase
          .from('posts')
          .select('*')
          .order('date', { ascending: false });

        if (error) {
          throw error;
        }

        if (data && data.length > 0) {
          const formattedPosts = data.map(post => ({
            id: post.id,
            title: post.title,
            excerpt: post.excerpt,
            content: post.content,
            category: post.category,
            readTime: post.read_time,
            image: post.image,
            featured: post.featured,
            date: post.date
          }));
          setPosts(formattedPosts);
        } else {
          // If the table is empty, seed/fallback to local mock posts
          setPosts(blogPosts);
        }
      } catch (err) {
        console.error('Error fetching posts from Supabase:', err);
        setPosts(blogPosts);
      } finally {
        setIsLoading(false);
      }
    }

    fetchPosts();
  }, []);

  // Safe check for featured post
  const featuredPost = posts.find((p) => p.featured) || posts[0];

  // Navigation controller wrapper to clear article details on route change
  const navigateTo = (pageId) => {
    setCurrentArticle(null);
    setEditingPost(null);
    setCurrentPage(pageId);
    // Reset page-specific filters
    if (pageId !== 'home') {
      setActiveCategory(null);
    }
    setSearchVal('');
  };

  // CRUD Actions
  const handleSavePost = async (postData) => {
    try {
      const hasCredentials = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY;
      const isPlaceholder = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_URL.includes('your_supabase_project_url');
      if (!hasCredentials || isPlaceholder) {
        // Fallback local mutation
        if (editingPost) {
          setPosts((prev) =>
            prev.map((p) => (p.id === editingPost.id ? { ...p, ...postData } : p))
          );
          setEditingPost(null);
          navigateTo('dashboard');
        } else {
          const newPost = {
            id: 'post-' + Date.now(),
            featured: false,
            ...postData
          };
          setPosts((prev) => [newPost, ...prev]);
          navigateTo('blogs');
        }
        return;
      }

      const dbPayload = {
        title: postData.title,
        excerpt: postData.excerpt,
        content: postData.content,
        category: postData.category,
        read_time: postData.readTime || '5 min read',
        image: postData.image,
        featured: postData.featured || false,
        date: postData.date || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };

      if (editingPost) {
        const { data, error } = await supabase
          .from('posts')
          .update(dbPayload)
          .eq('id', editingPost.id)
          .select();

        if (error) throw error;

        if (data && data[0]) {
          const updated = {
            id: data[0].id,
            title: data[0].title,
            excerpt: data[0].excerpt,
            content: data[0].content,
            category: data[0].category,
            readTime: data[0].read_time,
            image: data[0].image,
            featured: data[0].featured,
            date: data[0].date
          };
          setPosts((prev) =>
            prev.map((p) => (p.id === editingPost.id ? updated : p))
          );
        }
        setEditingPost(null);
        navigateTo('dashboard');
      } else {
        const { data, error } = await supabase
          .from('posts')
          .insert([dbPayload])
          .select();

        if (error) throw error;

        if (data && data[0]) {
          const inserted = {
            id: data[0].id,
            title: data[0].title,
            excerpt: data[0].excerpt,
            content: data[0].content,
            category: data[0].category,
            readTime: data[0].read_time,
            image: data[0].image,
            featured: data[0].featured,
            date: data[0].date
          };
          setPosts((prev) => [inserted, ...prev]);
        }
        navigateTo('blogs');
      }
    } catch (err) {
      console.error('Error saving post to Supabase:', err);
      // Fallback local mutation on error so UI remains responsive
      if (editingPost) {
        setPosts((prev) =>
          prev.map((p) => (p.id === editingPost.id ? { ...p, ...postData } : p))
        );
        setEditingPost(null);
        navigateTo('dashboard');
      } else {
        const newPost = {
          id: 'post-' + Date.now(),
          featured: false,
          ...postData
        };
        setPosts((prev) => [newPost, ...prev]);
        navigateTo('blogs');
      }
    }
  };

  const handleDeletePost = async (id) => {
    try {
      const hasCredentials = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY;
      const isPlaceholder = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_URL.includes('your_supabase_project_url');
      if (hasCredentials && !isPlaceholder) {
        const { error } = await supabase
          .from('posts')
          .delete()
          .eq('id', id);

        if (error) throw error;
      }
    } catch (err) {
      console.error('Error deleting post from Supabase:', err);
    } finally {
      // Always remove from local state to ensure the UI updates immediately
      setPosts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleEditPost = (post) => {
    setEditingPost(post);
    setCurrentPage('create-blog');
  };

  const handleCreateNewClick = () => {
    setEditingPost(null);
    setCurrentPage('create-blog');
  };

  const handleReadArticle = (post) => {
    setCurrentArticle(post);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Dynamic filter for feeds
  const getFilteredPosts = () => {
    let list = posts;

    // Home view: exclude featured post if no filter/search active
    if (currentPage === 'home') {
      if (!activeCategory && !searchVal) {
        return list.filter((p) => p.id !== (featuredPost?.id || ''));
      }
      if (activeCategory) {
        list = list.filter((p) => p.category === activeCategory);
      }
    }

    // Blogs view: supports search bar query
    if (currentPage === 'blogs') {
      if (searchVal.trim() !== '') {
        const query = searchVal.toLowerCase();
        list = list.filter(
          (p) =>
            p.title.toLowerCase().includes(query) ||
            p.excerpt.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query)
        );
      }
    }

    return list;
  };

  const filteredPosts = getFilteredPosts();
  const showHero = currentPage === 'home' && !activeCategory && searchVal.trim() === '';

  // Render content based on current view/article state
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex-grow flex flex-col items-center justify-center py-24 min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-purple"></div>
          <p className="mt-4 text-neutral-500 text-sm font-medium animate-pulse">Loading StackStories...</p>
        </div>
      );
    }

    if (currentArticle) {
      return (
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-12 animate-fade-in flex-1">
          {/* Back button */}
          <button
            onClick={() => setCurrentArticle(null)}
            className="group inline-flex items-center text-xs font-semibold text-neutral-500 hover:text-brand-purple uppercase tracking-wider mb-6 cursor-pointer transition-colors"
          >
            <svg
              className="w-4 h-4 mr-1.5 transform transition-transform group-hover:-translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
            Back to feed
          </button>

          {/* Article Header */}
          <div className="mb-8">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold text-brand-purple bg-brand-purple/10 uppercase tracking-wide mb-4">
              {currentArticle.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-neutral-900 font-serif leading-tight">
              {currentArticle.title}
            </h1>
            <div className="flex items-center gap-3 text-xs text-neutral-500 mt-4">
              <span>{currentArticle.date}</span>
              <span className="w-1 h-1 rounded-full bg-neutral-300"></span>
              <span>{currentArticle.readTime}</span>
            </div>
          </div>

          {/* Large cover image */}
          <div className="w-full aspect-[21/9] rounded-3xl overflow-hidden mb-10 border border-neutral-200/45 shadow-sm">
            <img src={currentArticle.image} alt={currentArticle.title} className="w-full h-full object-cover" />
          </div>

          {/* Article Body */}
          <div className="prose max-w-none text-neutral-700 leading-relaxed text-base md:text-lg space-y-6">
            {currentArticle.content ? (
              currentArticle.content.split('\n\n').map((para, i) => <p key={i}>{para}</p>)
            ) : (
              <>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam sodales pretium erat, at scelerisque lorem. Sed at facilisis nisl. Ut luctus lorem sit amet accumsan viverra. Pellentesque a elementum nisi. Suspendisse pulvinar erat nec erat luctus molestie.
                </p>
                <p>
                  {currentArticle.excerpt}
                </p>
                <p>
                  Mauris dictum a sem sodales facilisis. Curabitur vel erat scelerisque, facilisis erat nec, dapibus lectus. Sed luctus diam quis ex sodales facilisis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Integer sodales ligula ut felis dignissim pretium.
                </p>
              </>
            )}
          </div>
        </div>
      );
    }

    switch (currentPage) {
      case 'home':
        return (
          <>
            {showHero && featuredPost && (
              <HeroSection featuredPost={featuredPost} onReadArticle={handleReadArticle} />
            )}
            <TopicFilters
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
              categories={categories}
            />
            <BlogGrid
              posts={filteredPosts}
              searchVal={searchVal}
              setSearchVal={setSearchVal}
              onReadArticle={handleReadArticle}
            />
          </>
        );
      case 'blogs':
        return (
          <BlogGrid
            posts={filteredPosts}
            searchVal={searchVal}
            setSearchVal={setSearchVal}
            onReadArticle={handleReadArticle}
          />
        );
      case 'categories':
        return (
          <CategoriesPage
            posts={posts}
            onReadArticle={handleReadArticle}
          />
        );
      case 'dashboard':
        return (
          <Dashboard
            posts={posts}
            onEdit={handleEditPost}
            onDelete={handleDeletePost}
            onCreateNew={handleCreateNewClick}
          />
        );
      case 'create-blog':
        return (
          <CreateBlog
            onSave={handleSavePost}
            editingPost={editingPost}
            onCancel={() => {
              setEditingPost(null);
              navigateTo(editingPost ? 'dashboard' : 'home');
            }}
          />
        );
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg font-sans selection:bg-brand-purple selection:text-white flex flex-col">
      {/* Header Navigation */}
      <Navbar currentPage={currentPage} setCurrentPage={navigateTo} />

      {/* Primary Subpages Content wrapper */}
      <main className="flex-grow flex flex-col">
        {renderContent()}
      </main>

      {/* Custom Footer */}
      <Footer />
    </div>
  );
}
