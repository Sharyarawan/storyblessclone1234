import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../components/Header';
import Navigation from '../components/Navigation';
import StoryCard from '../components/StoryCard';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';
import Footer from '../components/Footer';
import { db } from '../lib/firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';

  const CategoryPage = () => {
  const { category } = useParams();
  const [filteredStories, setFilteredStories] = useState([]);
  const [displayedStories, setDisplayedStories] = useState([]);
  const [news, setNews] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const storiesPerPage = 6;

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch(`/api/news?category=${category || 'general'}`);
        if (response.ok) {
          const data = await response.json();
          setNews(data);
        }
      } catch (err) {
        console.error("Error fetching news:", err);
      }
    };
    fetchNews();
  }, [category]);

  useEffect(() => {
    const fetchStories = async () => {
      try {
        const q = query(collection(db, 'stories'), orderBy('created_at', 'desc'));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        
        let stories = data;
        // If it's the home page or category is 'home', show all stories
        if (category && category !== 'home') {
          stories = data.filter(
            (story) => story.category && story.category.toLowerCase().trim() === category.toLowerCase().trim()
          );
        }

        if (searchTerm) {
          stories = stories.filter(
            (story) =>
              story.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
              story.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
          );
        }
        setFilteredStories(stories);
        setCurrentPage(1);
      } catch (err) {
        console.error("Error fetching stories:", err);
      }
    };
    fetchStories();
  }, [category, searchTerm]);

  useEffect(() => {
    const indexOfLastStory = currentPage * storiesPerPage;
    const indexOfFirstStory = indexOfLastStory - storiesPerPage;
    
    // Combine local stories and external news
    const combined = [
      ...filteredStories,
      ...news.map(n => ({
        id: `news-${n.url}`,
        title: n.title,
        excerpt: n.description,
        imageUrl: n.image,
        category: category || 'News',
        author: n.source,
        created_at: n.publishedAt,
        externalUrl: n.url
      }))
    ];
    
    setDisplayedStories(combined.slice(indexOfFirstStory, indexOfLastStory));
  }, [currentPage, filteredStories, news]);

  const totalPages = Math.ceil((filteredStories.length + news.length) / storiesPerPage);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categoryTitle = category ? category.replace(/-/g, ' ').toUpperCase() : 'LATEST POST';

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 pb-3 border-b-2 border-gray-900 inline-block">
                {categoryTitle}
              </h1>
            </div>

            {displayedStories.length > 0 ? (
              <>
                <div className="grid grid-cols-1 gap-8 mb-8">
                  {displayedStories.map((story) => (
                    <StoryCard key={story.id} story={story} />
                  ))}
                </div>

                {totalPages > 1 && (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">No stories found.</p>
              </div>
            )}
          </div>

          <aside className="lg:w-80">
            <SearchBar onSearch={handleSearch} />
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CategoryPage;