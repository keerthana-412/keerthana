import React, { useState, useEffect, useRef } from 'react';
import { Search, Calendar, Clock, ArrowLeft, BookOpen } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { blogPostsData } from '../data/blogPosts';
import type { BlogPost } from '../data/blogPosts';

export const Blog: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  
  const readerRef = useRef<HTMLDivElement>(null);

  // Scroll Progress tracker for the open article
  useEffect(() => {
    const handleScroll = () => {
      if (!selectedPost || !readerRef.current) return;
      const element = readerRef.current;
      const totalHeight = element.scrollHeight - element.clientHeight;
      if (totalHeight > 0) {
        const progress = (element.scrollTop / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };

    const container = readerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
    }
    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll);
      }
    };
  }, [selectedPost]);

  // Extract all tags from data
  const allTags = ['All', ...Array.from(new Set(blogPostsData.flatMap(post => post.tags)))];

  // Filtering logic
  const filteredPosts = blogPostsData.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag === 'All' || post.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  const handlePostClick = (post: BlogPost) => {
    setSelectedPost(post);
    setScrollProgress(0);
  };

  return (
    <div className="w-full relative z-10 text-left flex flex-col space-y-8">
      
      {/* Scroll Progress Bar at the top of the viewport when reading */}
      {selectedPost && (
        <div className="fixed top-0 left-0 right-0 h-1 bg-white/5 z-50">
          <div 
            className="h-full bg-primary-container transition-all duration-100" 
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      )}

      {/* Reader Layout */}
      {selectedPost ? (
        <div className="w-full max-w-3xl mx-auto flex flex-col text-left">
          {/* Back Action */}
          <button
            onClick={() => setSelectedPost(null)}
            className="inline-flex items-center gap-2 text-on-surface-variant hover:text-primary mb-8 font-label-mono text-xs transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Insights
          </button>

          {/* Article Container */}
          <div ref={readerRef} className="space-y-6 max-h-[75vh] overflow-y-auto pr-2 no-scrollbar">
            {/* Meta */}
            <div className="flex items-center gap-3 text-xs text-on-surface-variant font-label-mono">
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-primary" /> {selectedPost.date}</span>
              <span>•</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-primary" /> {selectedPost.readTime}</span>
            </div>

            {/* Title */}
            <h1 className="font-display-lg text-3xl md:text-5xl text-on-surface leading-tight">
              {selectedPost.title}
            </h1>

            {/* Tag Badges */}
            <div className="flex flex-wrap gap-2">
              {selectedPost.tags.map(tag => (
                <span key={tag} className="px-3 py-1 rounded bg-primary-container/10 border border-primary/20 font-label-mono text-xs text-primary">
                  #{tag}
                </span>
              ))}
            </div>

            {/* Content (Render Markdown representation manually for high-fidelity) */}
            <article className="prose prose-invert max-w-none pt-6 text-on-surface-variant leading-relaxed text-sm md:text-base space-y-6">
              {selectedPost.content.split('\n\n').map((paragraph, index) => {
                // Render headers
                if (paragraph.trim().startsWith('# ')) {
                  return null; // Ignore duplicate main title
                }
                if (paragraph.trim().startsWith('## ')) {
                  return (
                    <h2 key={index} className="font-display-md text-xl md:text-2xl text-on-surface font-semibold pt-4">
                      {paragraph.replace('## ', '')}
                    </h2>
                  );
                }
                // Render list items
                if (paragraph.trim().startsWith('- ')) {
                  return (
                    <ul key={index} className="list-disc pl-6 space-y-2">
                      {paragraph.split('\n').map((li, lIdx) => (
                        <li key={lIdx}>{li.replace('- ', '')}</li>
                      ))}
                    </ul>
                  );
                }
                // Render code blocks
                if (paragraph.trim().startsWith('```')) {
                  const lines = paragraph.split('\n');
                  const code = lines.slice(1, lines.length - 1).join('\n');
                  return (
                    <pre key={index} className="p-4 rounded-xl bg-surface-container-lowest border border-white/5 font-label-mono text-xs overflow-x-auto text-primary/95 leading-relaxed">
                      <code>{code}</code>
                    </pre>
                  );
                }
                
                return <p key={index}>{paragraph}</p>;
              })}
            </article>
          </div>
        </div>
      ) : (
        // Main list layout
        <div className="flex flex-col text-left">
          
          {/* Header */}
          <header className="mb-8">
            <span className="font-label-mono text-xs uppercase tracking-widest text-primary font-bold">Thoughts</span>
            <h2 className="font-display-lg text-3xl sm:text-4xl text-on-surface mt-2 mb-3">
              Data Insights and Perspectives
            </h2>
            <p className="font-body-md text-on-surface-variant text-sm leading-relaxed max-w-xl">
              Essays, research notes, and walkthroughs detailing database metrics, automation structures, and analytics methodologies.
            </p>
          </header>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-10 w-full">
            {/* Search Input */}
            <div className="relative flex-grow max-w-md">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 transform -translate-y-1/2 text-on-surface-variant" />
              <input
                type="text"
                placeholder="Search articles by title or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-surface-container/50 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary/80 focus:ring-1 focus:ring-primary/80 placeholder:text-on-surface-variant/50"
              />
            </div>

            {/* Tag Filter selection */}
            <div className="flex flex-wrap gap-2 select-none">
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`
                    px-4 py-2 rounded-full border text-[11px] font-label-mono transition-all cursor-pointer
                    ${selectedTag === tag
                      ? 'bg-primary-container/20 border-primary text-primary font-bold shadow-md shadow-primary-container/10'
                      : 'border-outline-variant/30 text-on-surface-variant hover:border-primary/50 hover:text-primary'}
                  `}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Articles List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPosts.map(post => (
              <GlassCard
                key={post.id}
                hoverEffect
                onClick={() => handlePostClick(post)}
                className="border-white/10 p-6 flex flex-col justify-between h-[260px] text-left cursor-pointer group"
              >
                <div>
                  {/* Meta header */}
                  <div className="flex items-center gap-3 text-[10px] text-on-surface-variant/80 font-label-mono mb-3">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-primary" /> {post.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-primary" /> {post.readTime}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-headline-lg text-lg text-on-surface mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-on-surface-variant text-xs leading-relaxed line-clamp-3 mb-4">
                    {post.summary}
                  </p>
                </div>

                {/* Actions & tag highlights */}
                <div className="flex justify-between items-center mt-auto border-t border-white/5 pt-3">
                  <span className="font-label-mono text-[10px] text-primary flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" /> Read Article
                  </span>
                  <div className="flex gap-1.5">
                    {post.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="px-2 py-0.5 rounded bg-surface-container-high/60 border border-white/5 font-label-mono text-[9px] text-on-surface-variant">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Zero states */}
          {filteredPosts.length === 0 && (
            <div className="w-full py-16 text-center text-on-surface-variant font-label-mono text-sm border border-dashed border-outline-variant/30 rounded-xl">
              No matching insight records found in query indices.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
