import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Bookmark, BookmarkCheck, Library, X, Sparkles, ChevronRight, Share2, Printer, Github, Globe, Terminal } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import { useAuth } from '../context/AuthContext';

const BOOKMARKS_KEY = 'ideavault_bookmarks';

export default function IdeaVault() {
  const { user } = useAuth();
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
        setLoading(true);
        // Load predefined ideas from assets if needed, or static ones
        const [codecraftersRes, ycRes] = await Promise.all([
          fetch('/data/codecrafters_problems.json'),
          fetch('/data/yc_problems.json'),
        ]);

        let codecraftersData = { ideas: [] };
        let ycData = { ideas: [] };

        if (codecraftersRes.ok) codecraftersData = await codecraftersRes.json();
        if (ycRes.ok) ycData = await ycRes.json();

        // Load generated ideas from localStorage
        const stored = JSON.parse(localStorage.getItem('ideaVault') || '[]');

        // Filter by current user if logged in
        const userGenerated = user ? stored.filter(i => i.userId === user.uid) : [];

        const combined = [
          ...userGenerated.map(idea => ({
            ...idea,
            id: `saved-${idea.id}`,
            source: 'ideagen',
            tags: ['IdeaGen', ...(idea.tags || [])]
          })),
          ...(codecraftersData.ideas || []).map(idea => ({ ...idea, source: 'students' })),
          ...(ycData.ideas || []).map(idea => ({ ...idea, source: 'startups' })),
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
        setAllIdeas([]);
        setLoading(false);
      }
    };

    loadData();
  }, [user]);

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
      <div className="section-padding container-wide">
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center">
              <Library className="w-5 h-5 text-black" />
            </div>
            <h1 className="text-4xl font-bold">IdeaVault <span className="gradient-text">Library</span></h1>
          </div>
          <p className="text-lg text-gray-400 max-w-3xl leading-relaxed">
            Explore curated ideas for students and startup founders. Filter by category and tags to find inspiration. Click on any idea to see full details and tech stack.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {/* Controls */}
          <div className="flex items-center gap-4 flex-wrap">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2-5 rounded-xl transition-all font-bold border ${showFilters ? 'bg-brand-10 border-brand-30 text-brand-green' : 'glass text-gray-400'}`}
            >
              <Filter size={18} />
              {showFilters ? 'Hide Filters' : 'Filters'}
            </button>
            <button
              onClick={() => setShowBookmarkedOnly(!showBookmarkedOnly)}
              className={`flex items-center gap-2 px-4 py-2-5 rounded-xl transition-all font-bold border ${showBookmarkedOnly ? 'bg-red-500-10 border-red-500-30 text-red-500' : 'glass text-gray-400'}`}
            >
              {showBookmarkedOnly ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
              {showBookmarkedOnly ? 'Liked Only' : 'Liked'}
            </button>

            <div className="relative flex-1 min-w-300">
              <Search className="absolute left-4 top-1-2 translate-y-n1-2 text-gray-500" size={18} />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full px-12 py-3 bg-white-5 border border-white-10 rounded-xl text-white outline-none focus:border-brand-30 transition-all font-medium"
              />
            </div>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="glass-card rounded-2xl p-6 flex flex-col gap-8 fade-in">
              <div className="grid grid-cols-1 md-grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Source</h4>
                  <div className="flex flex-wrap gap-2">
                    {['all', 'students', 'startups', 'ideagen'].map(source => (
                      <button
                        key={source}
                        onClick={() => setSelectedSource(source)}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all border ${selectedSource === source
                          ? 'bg-brand-10 border-brand-30 text-brand-green'
                          : 'bg-white-3 border-white-10 text-gray-400 hover:bg-white-5'
                          }`}
                      >
                        {source === 'ideagen' ? 'My Ideas' : source.charAt(0).toUpperCase() + source.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Difficulty</h4>
                  <div className="flex flex-wrap gap-2">
                    {['all', 'beginner', 'intermediate', 'advanced'].map(difficulty => (
                      <button
                        key={difficulty}
                        onClick={() => setSelectedDifficulty(difficulty)}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all border ${selectedDifficulty === difficulty
                          ? 'bg-brand-10 border-brand-30 text-brand-green'
                          : 'bg-white-3 border-white-10 text-gray-400 hover:bg-white-5'
                          }`}
                      >
                        {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Tech Keywords</h4>
                  {selectedTags.length > 0 && (
                    <button onClick={() => setSelectedTags([])} className="text-xs text-brand-green font-bold">Clear All</button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {availableTags.map(tag => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${selectedTags.includes(tag)
                        ? 'bg-brand-20 border-brand-40 text-brand-green shadow-brand-10'
                        : 'bg-white-3 border-white-10 text-gray-500 hover:text-gray-300'
                        }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white-10 flex justify-between items-center">
                <p className="text-xs text-gray-500">
                  Showing <span className="text-white font-bold">{filteredIdeas.length}</span> of <span className="text-white font-bold">{allIdeas.length}</span> results
                </p>
                {bookmarkedIds.size > 0 && (
                  <p className="text-xs text-orange-400 font-medium">
                    {bookmarkedIds.size} Liked Ideas
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Ideas Grid */}
          <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3 gap-6 mt-4">
            {filteredIdeas.length > 0 ? (
              filteredIdeas.map(idea => (
                <div
                  key={idea.id}
                  onClick={() => setSelectedIdea(idea)}
                  className="glass-card rounded-2xl p-6 relative cursor-pointer group hover-scale-101 transition-all flex flex-col justify-between min-h-250 border-white-5 hover:border-brand-30"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-10 font-bold uppercase tracking-widest border ${idea.source === 'students' ? 'bg-blue-500-10 border-blue-500-20 text-blue-400' :
                          idea.source === 'ideagen' ? 'bg-brand-10 border-brand-20 text-brand-green' :
                            'bg-purple-500-10 border-purple-500-20 text-purple-400'
                          }`}>
                          {idea.source === 'ideagen' ? 'Generated' : idea.source}
                        </span>
                      </div>

                      <button
                        onClick={(e) => toggleBookmark(idea, e)}
                        className={`p-2 rounded-lg glass border transition-all ${bookmarkedIds.has(idea.id) ? 'text-red-500 border-red-500-20' : 'text-gray-500 border-white-10'}`}
                      >
                        {bookmarkedIds.has(idea.id) ? <BookmarkCheck size={16} fill="currentColor" /> : <Bookmark size={16} />}
                      </button>
                    </div>

                    <h3 className="text-xl font-bold mb-3 group-hover:text-brand-green transition-colors">{idea.title}</h3>
                    <p className="text-sm text-gray-400 line-clamp-3 leading-relaxed mb-6">
                      {idea.description || idea.concept || idea.problem}
                    </p>
                  </div>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {(idea.tags || []).slice(0, 3).map((tag, i) => (
                      <span key={i} className="px-2 py-1 rounded-lg bg-white-5 border border-white-10 text-10 text-gray-500 font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-20 text-center glass-card rounded-2xl">
                <Search className="w-12 h-12 text-gray-700 mx-auto mb-4 opacity-20" />
                <h3 className="text-xl font-bold text-gray-500">No projects found</h3>
                <p className="text-gray-600">Try adjusting your filters or search terms</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedIdea && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black-80 backdrop-blur-md fade-in">
          <div
            className="glass-card rounded-3xl w-full max-w-2xl max-h-90vh overflow-y-auto relative animate-float-up"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedIdea(null)}
              className="absolute top-6 right-6 p-2 rounded-xl glass hover:bg-white-5 text-gray-400 transition-all"
            >
              <X size={20} />
            </button>

            <div className="p-8 md-p-12">
              <div className="flex items-center gap-3 mb-6">
                <span className={`px-3 py-1 rounded-full text-10 font-black uppercase tracking-widest border ${selectedIdea.source === 'students' ? 'bg-blue-500-10 border-blue-500-20 text-blue-400' :
                  selectedIdea.source === 'ideagen' ? 'bg-brand-10 border-brand-20 text-brand-green' :
                    'bg-purple-500-10 border-purple-500-20 text-purple-400'
                  }`}>
                  {selectedIdea.source === 'ideagen' ? 'My Generated Idea' : `${selectedIdea.source} Project Idea`}
                </span>
                <span className="text-xs text-gray-600 font-mono">{selectedIdea.id}</span>
              </div>

              <h2 className="text-3xl md-text-4xl font-bold mb-8 leading-tight">{selectedIdea.title}</h2>

              <div className="flex flex-wrap gap-4 mb-10">
                <button
                  onClick={() => handleCreateRoadmap(selectedIdea)}
                  className="px-8 py-3.5 rounded-2xl glow-button text-black font-bold flex-1 md-flex-none"
                >
                  Create Roadmap
                </button>
                <button
                  onClick={(e) => toggleBookmark(selectedIdea, e)}
                  className={`px-8 py-3.5 rounded-2xl border transition-all font-bold flex-1 md-flex-none flex items-center justify-center gap-2 ${bookmarkedIds.has(selectedIdea.id)
                    ? 'bg-red-500-10 border-red-500-30 text-red-500'
                    : 'glass border-white-10 text-white hover:bg-white-5'
                    }`}
                >
                  {bookmarkedIds.has(selectedIdea.id) ? <BookmarkCheck size={20} fill="currentColor" /> : <Bookmark size={20} />}
                  <span>{bookmarkedIds.has(selectedIdea.id) ? 'Liked' : 'Like Idea'}</span>
                </button>
              </div>

              <div className="space-y-10">
                {(selectedIdea.problem || selectedIdea.concept || selectedIdea.description) && (
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-brand-green uppercase tracking-widest">About Project</h4>
                    <p className="text-gray-400 leading-relaxed text-lg">
                      {selectedIdea.problem || selectedIdea.concept || selectedIdea.description}
                    </p>
                  </div>
                )}

                {selectedIdea.rough_tech && selectedIdea.rough_tech.length > 0 && (
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-brand-green uppercase tracking-widest">Recommended Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedIdea.rough_tech.map((tech, i) => (
                        <span key={i} className="px-4 py-2 rounded-xl bg-white-5 border border-white-10 text-sm font-medium text-gray-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedIdea.difficulty && (
                  <div className="pt-6 border-t border-white-5 flex items-center justify-between">
                    <span className="text-sm text-gray-500">Project Difficulty</span>
                    <span className="px-4 py-1 rounded-full bg-brand-10 text-brand-green text-xs font-bold border border-brand-20">
                      {selectedIdea.difficulty || 'All Levels'}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </PageWrapper>
  );
}
