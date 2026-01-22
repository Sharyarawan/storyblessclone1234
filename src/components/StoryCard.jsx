import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Share2, Link as LinkIcon, Facebook, MoreVertical } from 'lucide-react';
import { toast } from 'sonner';

const StoryCard = ({ story }) => {
  const [showOptions, setShowOptions] = useState(false);
  const imageUrl = story.imageUrl || story.image_url || story.image || null;
  const displayDate = story.created_at ? new Date(story.created_at).toLocaleDateString() : story.date;
  const shareUrl = `${window.location.protocol}//${window.location.host}/story/${story.id}`;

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

  return (
    <div className="bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 w-full">
      {story.externalUrl ? (
        <a href={story.externalUrl} target="_blank" rel="noopener noreferrer">
          {imageUrl && (
            <div className="relative">
              <img
                src={imageUrl}
                alt={story.title}
                className="w-full h-80 object-cover"
              />
              <span className="absolute bottom-3 left-3 bg-[#D946EF] text-white text-xs font-bold px-3 py-1 uppercase tracking-tight">
                {story.category}
              </span>
            </div>
          )}
        </a>
      ) : (
        imageUrl && (
          <div className="relative">
            <img
              src={imageUrl}
              alt={story.title}
              className="w-full h-80 object-cover"
            />
            <span className="absolute bottom-3 left-3 bg-[#D946EF] text-white text-xs font-bold px-3 py-1 uppercase tracking-tight">
              {story.category}
            </span>
          </div>
        )
      )}
      <div className="p-8">
        {!imageUrl && (
          <span className="inline-block bg-[#D946EF] text-white text-xs font-bold px-3 py-1 uppercase tracking-tight mb-4">
            {story.category}
          </span>
        )}
        {story.externalUrl ? (
          <a href={story.externalUrl} target="_blank" rel="noopener noreferrer">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 hover:text-[#D946EF] transition-colors tracking-tight leading-none">
              {story.title}
            </h2>
          </a>
        ) : (
          <Link to={`/story/${story.id}`}>
            <h2 className="text-3xl font-bold text-gray-900 mb-4 hover:text-[#D946EF] transition-colors tracking-tight leading-none">
              {story.title}
            </h2>
          </Link>
        )}
        <p className="text-gray-600 text-lg leading-snug mb-6 tracking-normal">
          {story.excerpt}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center text-xs text-gray-500">
            <span>{displayDate}</span>
            <span className="mx-2">/</span>
            <span>{story.author}</span>
          </div>
          <div className="relative">
            <button
              onClick={() => setShowOptions(!showOptions)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
              title="Share"
            >
              <Share2 size={18} />
            </button>
            
            {showOptions && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setShowOptions(false)}
                ></div>
                <div className="absolute right-0 bottom-full mb-2 w-48 bg-white border border-gray-100 shadow-xl rounded-md py-1 z-20">
                  <button
                    onClick={shareOnFacebook}
                    className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <Facebook size={16} className="text-[#1877F2]" />
                    Share on Facebook
                  </button>
                  <button
                    onClick={copyToClipboard}
                    className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <LinkIcon size={16} className="text-gray-500" />
                    Copy Link
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoryCard;