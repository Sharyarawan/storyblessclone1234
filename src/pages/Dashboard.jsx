import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Trash2, Loader2 } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, addDoc, getDocs, deleteDoc, doc, query, orderBy } from 'firebase/firestore';

export default function Dashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [category, setCategory] = useState('');
  const [author, setAuthor] = useState('');
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [stories, setStories] = useState([]);
  const [fetching, setFetching] = useState(false);

  const categories = [
    { label: 'General', value: 'general' },
    { label: 'Darkweb News', value: 'darkweb-news' },
    { label: 'Headlines', value: 'headlines' },
    { label: 'Crime', value: 'crime' },
    { label: 'Politics', value: 'politics' },
    { label: 'Health', value: 'health' },
    { label: 'Economy', value: 'economy' },
    { label: 'Culture', value: 'culture' },
    { label: 'Social', value: 'social' },
    { label: 'Technology', value: 'technology' },
    { label: 'Environment', value: 'environment' },
    { label: 'Entertainment', value: 'entertainment' },
    { label: 'Pets', value: 'pets' },
    { label: 'Business', value: 'business' },
    { label: 'Sports', value: 'sports' },
    { label: 'Interesting', value: 'interesting' },
    { label: 'Blog', value: 'blog' },
    { label: 'Novels', value: 'novels' },
    { label: 'Story', value: 'story' },
    { label: 'Home', value: 'home' },
  ];

  const fetchStories = async () => {
    setFetching(true);
    try {
      const q = query(collection(db, 'stories'), orderBy('created_at', 'desc'));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setStories(data);
    } catch (error) {
      console.error('Error fetching stories:', error);
      toast.error('Failed to fetch stories');
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      fetchStories();
    }
  }, [isLoggedIn]);

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const img = new Image();
        img.src = reader.result;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          const max_size = 800;
          if (width > height) {
            if (width > max_size) {
              height *= max_size / width;
              width = max_size;
            }
          } else {
            if (height > max_size) {
              width *= max_size / height;
              height = max_size;
            }
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.6)); // Compress to 60% quality
        };
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const uploadToImgur = async (file) => {
    if (!file) return "";
    
    // First attempt: Imgur upload
    const formData = new FormData();
    formData.append("image", file);

    try {
      console.log('Sending to Imgur...');
      const res = await fetch("https://api.imgur.com/3/image", {
        method: "POST",
        headers: {
          Authorization: `Client-ID 6e088a2046835be`,
        },
        body: formData,
      });

      const data = await res.json();
      if (res.ok && data.success) {
        return data.data.link;
      }
      throw new Error(data.data?.error || "Imgur upload failed");
    } catch (error) {
      console.error('Imgur Upload Error, falling back to Base64:', error);
      // Fallback: Convert to Base64 and store directly in Firestore
      return await convertToBase64(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!category) {
      toast.error("Please select a category");
      return;
    }
    
    setLoading(true);

    try {
      let imageUrl = null;
      if (image) {
        toast.info("Uploading image to Imgur...");
      try {
        imageUrl = await uploadToImgur(image);
        console.log('Image process result (URL or Base64):', imageUrl ? "Data received" : "Empty");
      } catch (imgErr) {
        console.error("Image processing failed:", imgErr);
        toast.warning("Image processing failed. Story will be published without image.");
        imageUrl = null;
      }
      }

      const docData = {
        title: title.trim(),
        content: content.trim(),
        excerpt: excerpt.trim(),
        category,
        author: author.trim(),
        imageUrl: imageUrl,
        image_url: imageUrl, // Added for compatibility
        prompt: excerpt.trim(),
        created_at: new Date().toISOString(),
      };
      
      console.log('Saving to Firestore...', docData);
      const storiesRef = collection(db, 'stories');
      const docRef = await addDoc(storiesRef, docData);
      console.log('Story saved with ID:', docRef.id);

      toast.success('Story uploaded successfully!');
      setTitle(''); setContent(''); setExcerpt(''); setCategory(''); setAuthor(''); setImage(null);
      await fetchStories();
    } catch (error) {
      console.error('Submit process failed:', error);
      toast.error(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this story?')) return;
    try {
      await deleteDoc(doc(db, 'stories', id));
      toast.success('Story deleted');
      fetchStories();
    } catch (error) {
      console.error('Delete Error:', error);
      toast.error('Failed to delete story');
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'shariawan' && password === '@sharyarawan333') {
      setIsLoggedIn(true);
      toast.success('Login Successful');
    } else {
      toast.error('Invalid Credentials');
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="container mx-auto p-6 max-w-md mt-20">
        <Card>
          <CardHeader><CardTitle>Admin Login</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <Input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
              <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              <Button type="submit" className="w-full">Login</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-6xl space-y-8">
      <Card>
        <CardHeader><CardTitle className="text-2xl font-bold">Admin Dashboard - Post Story</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Title</label>
                <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Story title" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Author</label>
                <Input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Author name" required />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Category</label>
              <Select onValueChange={setCategory} required value={category}>
                <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Excerpt</label>
              <Input value={excerpt} onChange={(e) => setExcerpt(e.target.value)} placeholder="Short summary" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Storyline (Content)</label>
              <Textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write your full story here..." className="min-h-[200px]" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Image Upload</label>
              <Input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? <Loader2 className="animate-spin mr-2" /> : null}
              {loading ? 'Uploading...' : 'Upload Story'}
            </Button>
          </form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle className="text-2xl font-bold">Manage Stories</CardTitle></CardHeader>
        <CardContent>
          {fetching ? (
            <div className="flex justify-center p-8"><Loader2 className="animate-spin h-8 w-8 text-gray-500" /></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                  <tr>
                    <th className="px-4 py-3">Title</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {stories.map((story) => (
                    <tr key={story.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium">{story.title}</td>
                      <td className="px-4 py-3 capitalize">{story.category}</td>
                      <td className="px-4 py-3">{new Date(story.created_at).toLocaleDateString()}</td>
                      <td className="px-4 py-3 text-right">
                        <Button variant="destructive" size="icon" onClick={() => handleDelete(story.id)}><Trash2 className="h-4 w-4" /></Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
