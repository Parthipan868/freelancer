import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Search, Filter, Bookmark, BookmarkCheck, Library } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';

const BOOKMARKS_KEY = 'ideavault_bookmarks';

export default function IdeaVault() {
  const navigate = useNavigate();
  const [allIdeas, setAllIdeas] = useState([]);
  const [filteredIdeas, setFilteredIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSource, setSelectedSource] = useState('all');
  const [selectedTags, setSelectedTags] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [availableTags, setAvailableTags] = useState([]);
  const [selectedIdea, setSelectedIdea] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState(false);
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');

  const getBookmarks = () => {
    if (typeof window === 'undefined') return [];
    try {
      const stored = localStorage.getItem(BOOKMARKS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  };

  const saveBookmarks = (bookmarks) => {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
  };

  const toggleBookmark = (idea, e) => {
    e?.stopPropagation();
    const bookmarks = getBookmarks();
    const exists = bookmarks.some((b) => b.id === idea.id);

    if (exists) {
      const filtered = bookmarks.filter((b) => b.id !== idea.id);
      saveBookmarks(filtered);
      setBookmarkedIds(prev => {
        const next = new Set(prev);
        next.delete(idea.id);
        return next;
      });
    } else {
      bookmarks.push(idea);
      saveBookmarks(bookmarks);
      setBookmarkedIds(prev => new Set(prev).add(idea.id));
    }
  };

  const handleCreateRoadmap = (idea) => {
    const params = new URLSearchParams({
      ideaId: idea.id,
      source: idea.source,
    });
    setSelectedIdea(null);
    navigate(`/roadmap/create?${params.toString()}`);
  };

  // Load data
  useEffect(() => {
    const loadData = async () => {
      try {
        const [codecraftersRes, ycRes] = await Promise.all([
          fetch('/data/codecrafters_problems.json'),
          fetch('/data/yc_problems.json'),
        ]);

        const codecraftersData = await codecraftersRes.json();
        const ycData = await ycRes.json();

        const combined = [
          ...codecraftersData.ideas.map(idea => ({ ...idea, source: 'students' })),
          ...ycData.ideas.map(idea => ({ ...idea, source: 'startups' })),
        ];

        setAllIdeas(combined);

        // Extract all unique tags
        const tags = new Set();
        combined.forEach(idea => {
          if (idea.tags && Array.isArray(idea.tags)) {
            idea.tags.forEach(tag => tags.add(tag));
          }
        });
        setAvailableTags(Array.from(tags).sort());

        const bookmarks = getBookmarks();
        setBookmarkedIds(new Set(bookmarks.map((b) => b.id)));

        setLoading(false);
      } catch (error) {
        console.error('Error loading data:', error);
        setLoading(false);
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    let filtered = [...allIdeas];

    if (showBookmarkedOnly) {
      filtered = filtered.filter(idea => bookmarkedIds.has(idea.id));
    }

    if (selectedSource !== 'all') {
      filtered = filtered.filter(idea => idea.source === selectedSource);
    }

    if (selectedDifficulty !== 'all') {
      filtered = filtered.filter(idea => idea.skill_level === selectedDifficulty);
    }

    // Filter by tags
    if (selectedTags.length > 0) {
      filtered = filtered.filter(idea =>
        idea.tags && Array.isArray(idea.tags) && selectedTags.some(tag => idea.tags.includes(tag))
      );
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(idea =>
        idea.title.toLowerCase().includes(query) ||
        (idea.description && idea.description.toLowerCase().includes(query)) ||
        (idea.concept && idea.concept.toLowerCase().includes(query)) ||
        idea.id.toLowerCase().includes(query)
      );
    }

    setFilteredIdeas(filtered);
  }, [allIdeas, selectedSource, selectedDifficulty, selectedTags, searchQuery, showBookmarkedOnly, bookmarkedIds]);

  const toggleTag = (tag) => {
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  if (loading) {
    return (
      <PageWrapper>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 0', color: 'white', flexDirection: 'column' }}>
          <div style={{ width: '2rem', height: '2rem', border: '4px solid rgba(0, 255, 0, 0.1)', borderTop: '4px solid #00ff00', borderRadius: '50%', animation: 'spin 1s linear infinite', marginBottom: '1rem' }}></div>
          <p style={{ color: 'var(--text-secondary)' }}>Loading ideas...</p>
          <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div style={{ padding: '2rem 1.5rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: 'var(--radius-md)', background: 'var(--gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Library size={20} color="white" />
            </div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800', margin: 0 }}>IdeaVault <span style={{ color: 'var(--accent)' }}>Library</span></h1>
          </div>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '800px' }}>
            Explore curated ideas for students and startup founders. Filter by category and tags to find inspiration. Click on any idea to see full details and tech stack.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => setShowFilters(!showFilters)}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1rem',
                backgroundColor: 'rgba(0, 255, 0, 0.1)', color: 'var(--accent)',
                border: '1px solid var(--border-active)', borderRadius: 'var(--radius-md)',
                fontWeight: '600', transition: 'var(--transition)'
              }}
            >
              <Filter size={18} />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>
            <button
              onClick={() => setShowBookmarkedOnly(!showBookmarkedOnly)}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1rem',
                backgroundColor: showBookmarkedOnly ? 'rgba(255, 255, 0, 0.1)' : 'var(--bg-surface)',
                color: showBookmarkedOnly ? '#fbbf24' : 'var(--text-secondary)',
                border: showBookmarkedOnly ? '1px solid rgba(251, 191, 36, 0.5)' : '1px solid var(--border)',
                borderRadius: 'var(--radius-md)', fontWeight: '600', transition: 'var(--transition)'
              }}
            >
              {showBookmarkedOnly ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
              {showBookmarkedOnly ? 'All Ideas' : 'Saved'}
            </button>

            <div style={{ position: 'relative', flex: 1, minWidth: '300px' }}>
              <Search style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
              <input
                type="text"
                placeholder="Search by title, description, or ID..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                style={{
                  width: '100%', padding: '0.6rem 1rem 0.6rem 2.5rem',
                  backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)', color: 'white', outline: 'none'
                }}
              />
            </div>
          </div>

          {showFilters && (
            <div style={{
              backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius-lg)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <span style={{ color: 'var(--text-secondary)', fontWeight: '600' }}>Source:</span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {['all', 'students', 'startups'].map(source => (
                    <button
                      key={source}
                      onClick={() => setSelectedSource(source)}
                      style={{
                        padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-sm)', fontSize: '0.9rem',
                        backgroundColor: selectedSource === source ? 'rgba(0, 255, 0, 0.1)' : 'transparent',
                        color: selectedSource === source ? 'var(--accent)' : 'var(--text-muted)',
                        border: selectedSource === source ? '1px solid var(--border-active)' : '1px solid transparent',
                        fontWeight: '500'
                      }}
                    >
                      {source.charAt(0).toUpperCase() + source.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <span style={{ color: 'var(--text-secondary)', fontWeight: '600' }}>Difficulty:</span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {['all', 'beginner', 'intermediate', 'advanced'].map(difficulty => (
                    <button
                      key={difficulty}
                      onClick={() => setSelectedDifficulty(difficulty)}
                      style={{
                        padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-sm)', fontSize: '0.9rem',
                        backgroundColor: selectedDifficulty === difficulty ? 'rgba(0, 255, 0, 0.1)' : 'transparent',
                        color: selectedDifficulty === difficulty ? 'var(--accent)' : 'var(--text-muted)',
                        border: selectedDifficulty === difficulty ? '1px solid var(--border-active)' : '1px solid transparent',
                        fontWeight: '500'
                      }}
                    >
                      {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'var(--text-secondary)', fontWeight: '600' }}>Filter by Tags:</span>
                  {selectedTags.length > 0 && (
                    <button onClick={() => setSelectedTags([])} style={{ color: 'var(--accent)', fontSize: '0.85rem' }}>Clear all</button>
                  )}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {availableTags.map(tag => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      style={{
                        padding: '0.25rem 0.6rem', fontSize: '0.8rem', borderRadius: 'var(--radius-sm)',
                        backgroundColor: selectedTags.includes(tag) ? 'rgba(0, 255, 0, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                        color: selectedTags.includes(tag) ? 'var(--accent)' : 'var(--text-muted)',
                        border: '1px solid ' + (selectedTags.includes(tag) ? 'var(--border-active)' : 'transparent')
                      }}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Showing <span style={{ color: 'var(--accent)', fontWeight: '700' }}>{filteredIdeas.length}</span> of <span style={{ color: 'var(--accent)', fontWeight: '700' }}>{allIdeas.length}</span> ideas
                </p>
              </div>
            </div>
          )}

          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem'
          }}>
            {filteredIdeas.map(idea => (
              <div
                key={idea.id}
                onClick={() => setSelectedIdea(idea)}
                style={{
                  backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-lg)', padding: '1.25rem', position: 'relative',
                  cursor: 'pointer', transition: 'var(--transition)', overflow: 'hidden',
                  display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                  aspectRatio: '1/1'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--border-active)';
                  e.currentTarget.style.backgroundColor = 'var(--bg-card-hover)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.backgroundColor = 'var(--bg-card)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', zIndex: 10 }}>
                  <button
                    onClick={(e) => toggleBookmark(idea, e)}
                    style={{ padding: '0.4rem', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(0,0,0,0.5)', border: '1px solid var(--border)' }}
                  >
                    {bookmarkedIds.has(idea.id) ? (
                      <BookmarkCheck size={16} color="#fbbf24" />
                    ) : (
                      <Bookmark size={16} color="#888" />
                    )}
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '700', margin: 0, lineHeight: 1.3, flex: 1 }}>{idea.title}</h3>
                    <span style={{
                      fontSize: '0.7rem', fontWeight: '700', padding: '0.2rem 0.4rem', borderRadius: '4px',
                      backgroundColor: idea.source === 'students' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(168, 85, 247, 0.1)',
                      color: idea.source === 'students' ? '#60a5fa' : '#c084fc',
                      border: '1px solid ' + (idea.source === 'students' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(168, 85, 247, 0.2)')
                    }}>
                      {idea.source === 'students' ? 'STUDENT' : 'STARTUP'}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {idea.description || idea.problem || idea.concept}
                  </p>

                  {idea.rough_tech && idea.rough_tech.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: 'auto' }}>
                      {idea.rough_tech.slice(0, 3).map((tech, i) => (
                        <span key={i} style={{ fontSize: '0.7rem', padding: '0.1rem 0.4rem', borderRadius: '4px', backgroundColor: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}>{tech}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredIdeas.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem 0' }}>
              <p style={{ color: 'var(--text-muted)' }}>No ideas found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>

      {
        selectedIdea && (
          <div style={{
            position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem'
          }}>
            <div style={{
              backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius-xl)', maxWidth: '700px', width: '100%', maxHeight: '90vh',
              overflowY: 'auto', position: 'relative'
            }}>
              <button
                onClick={() => setSelectedIdea(null)}
                style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', color: 'var(--text-muted)' }}
              >
                <X size={24} />
              </button>

              <div style={{ padding: '2rem' }}>
                <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{
                    fontSize: '0.75rem', fontWeight: '700', padding: '0.25rem 0.6rem', borderRadius: '4px',
                    backgroundColor: selectedIdea.source === 'students' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(168, 85, 247, 0.1)',
                    color: selectedIdea.source === 'students' ? '#60a5fa' : '#c084fc',
                    border: '1px solid ' + (selectedIdea.source === 'students' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(168, 85, 247, 0.2)')
                  }}>
                    {selectedIdea.source === 'students' ? 'STUDENTS PROJECT IDEA' : 'YC STARTUP IDEA'}
                  </span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{selectedIdea.id}</span>
                </div>

                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1.5rem' }}>{selectedIdea.title}</h2>

                <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                  <button
                    onClick={() => handleCreateRoadmap(selectedIdea)}
                    style={{
                      padding: '0.75rem 1.5rem', background: 'var(--gradient)', color: 'white',
                      borderRadius: 'var(--radius-md)', fontWeight: '700'
                    }}
                  >
                    Create Roadmap
                  </button>
                  <button
                    onClick={(e) => toggleBookmark(selectedIdea, e)}
                    style={{
                      padding: '0.75rem 1.25rem', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)'
                    }}
                  >
                    {bookmarkedIds.has(selectedIdea.id) ? <BookmarkCheck size={18} color="#fbbf24" /> : <Bookmark size={18} />}
                    {bookmarkedIds.has(selectedIdea.id) ? 'Saved' : 'Save Idea'}
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                  {selectedIdea.problem && (
                    <div>
                      <h4 style={{ color: 'var(--accent)', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>The Problem</h4>
                      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{selectedIdea.problem}</p>
                    </div>
                  )}

                  {selectedIdea.concept && (
                    <div>
                      <h4 style={{ color: 'var(--accent)', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>The Solution</h4>
                      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{selectedIdea.concept}</p>
                    </div>
                  )}

                  {selectedIdea.description && (
                    <div>
                      <h4 style={{ color: 'var(--accent)', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>Description</h4>
                      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{selectedIdea.description}</p>
                    </div>
                  )}

                  {selectedIdea.rough_tech && selectedIdea.rough_tech.length > 0 && (
                    <div>
                      <h4 style={{ color: 'var(--accent)', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>Potential Tech Stack</h4>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        {selectedIdea.rough_tech.map((tech, i) => (
                          <span key={i} style={{ padding: '0.4rem 0.8rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}>{tech}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )
      }
    </PageWrapper >
  );
}
