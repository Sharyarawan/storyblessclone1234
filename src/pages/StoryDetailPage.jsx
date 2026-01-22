import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Share2, Link as LinkIcon, Facebook } from 'lucide-react';
import { toast } from 'sonner';
import Header from '../components/Header';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { db } from '../lib/firebase';
import { doc, getDoc } from 'firebase/firestore';

const StoryDetailPage = () => {
  const { id } = useParams();
  const [story, setStory] = useState(null);
  const [showOptions, setShowOptions] = useState(false);
  const shareUrl = `${window.location.protocol}//${window.location.host}/story/${id}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
    toast.success('Link copied!');
    setShowOptions(false);
  };

  const shareOnFacebook = () => {
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    window.open(fbUrl, '_blank', 'width=600,height=400');
    setShowOptions(false);
  };

  useEffect(() => {
    const fetchStory = async () => {
      try {
        const docRef = doc(db, 'stories', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setStory({ id: docSnap.id, ...docSnap.data() });
        } else {
          toast.error('Story not found');
        }
      } catch (err) {
        console.error("Error fetching story:", err);
      }
    };
    fetchStory();
  }, [id]);

  if (!story) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Navigation />
        <main className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Loading story...</h1>
          <Link
            to="/"
            className="inline-flex items-center text-[#D946EF] hover:text-[#C935DB] transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Home
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const imageUrl = story.imageUrl || story.image_url || story.image || 'https://placehold.co/1200x600';
  const videoUrl = story.video_url || null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation />
      
      <main className="container mx-auto px-0 md:px-4 py-8">
        <div className="w-full md:max-w-4xl mx-auto">
          <div className="px-4">
            <Link
              to="/"
              className="inline-flex items-center text-[#D946EF] hover:text-[#C935DB] transition-colors mb-6"
            >
              <ArrowLeft size={20} className="mr-2" />
              Back to Stories
            </Link>
          </div>

          <article className="bg-white rounded-none md:rounded-sm shadow-sm overflow-hidden">
            <img 
              src={imageUrl} 
              alt={story.title} 
              className="w-full h-64 md:h-96 object-cover"
            />

            <div className="p-4 md:p-8">
              <div className="mb-4">
                <span className="inline-block bg-[#D946EF] text-white text-xs font-bold px-3 py-1 uppercase tracking-wide">
                  {story.category}
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {story.title}
              </h1>

              <div className="flex items-center justify-between flex-wrap gap-4 text-sm text-gray-500 mb-8 pb-4 border-b border-gray-200">
                <div className="flex items-center">
                  <span>{story.created_at ? new Date(story.created_at).toLocaleDateString() : story.date}</span>
                  <span className="mx-2">/</span>
                  <span>By {story.author}</span>
                </div>
                <div className="relative">
                  <button
                    onClick={() => setShowOptions(!showOptions)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600"
                    title="Share"
                  >
                    <Share2 size={20} />
                  </button>

                  {showOptions && (
                    <>
                      <div 
                        className="fixed inset-0 z-10" 
                        onClick={() => setShowOptions(false)}
                      ></div>
                      <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-gray-100 shadow-2xl rounded-md py-1 z-20">
                        <button
                          onClick={shareOnFacebook}
                          className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                          <Facebook size={18} className="text-[#1877F2]" />
                          Share on Facebook
                        </button>
                        <button
                          onClick={copyToClipboard}
                          className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                          <LinkIcon size={18} className="text-gray-500" />
                          Copy Link
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="prose mx-auto text-gray-800 leading-normal space-y-4 text-justify" style={{ maxWidth: '40ch', fontSize: '16px', width: '100%' }}>
                {story.content.split('\n').map((paragraph, index) => (
                  <p key={index} className="mb-2 break-words">{paragraph}</p>
                ))}
              </div>

              {videoUrl && (
                <div className="mt-12">
                  <h3 className="text-xl font-bold mb-4">Video Content</h3>
                  <div className="aspect-video">
                    <video 
                      src={videoUrl} 
                      controls 
                      className="w-full h-full rounded-sm shadow-inner bg-black"
                    />
                  </div>
                </div>
              )}
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default StoryDetailPage;