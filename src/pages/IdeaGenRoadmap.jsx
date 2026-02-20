import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Sparkles, ArrowLeft, User, Clock, Users, ChevronDown, Zap, Download, RotateCcw, Save, Heart } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import { RoadmapCard } from '../components/generator/RoadmapCard';
import { generateIdeaGenRoadmap } from '../api/ideagenAPI';
import { useAuth } from '../context/AuthContext';

const IdeaGenRoadmap = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  const [finalIdea, setFinalIdea] = useState(null);
  const [roadmap, setRoadmap] = useState(null);
  const [step, setStep] = useState('form'); // 'form' | 'loading' | 'complete'
  const [error, setError] = useState('');
  const [isLiked, setIsLiked] = useState(false);

  // User profile state
  const [skillLevel, setSkillLevel] = useState('intermediate');
  const [timeAvailable, setTimeAvailable] = useState('2 weeks');
  const [teamSize, setTeamSize] = useState('solo');

  useEffect(() => {
    const storedIdea = sessionStorage.getItem('finalIdea');
    if (storedIdea) {
      try {
        setFinalIdea(JSON.parse(storedIdea));
      } catch (e) {
        navigate('/ideagen/pick');
      }
    } else {
      navigate('/ideagen/pick');
    }

    // Pre-fill from Step 1
    const storedTimeline = sessionStorage.getItem('ideagenTimeline');
    const storedSkill = sessionStorage.getItem('ideagenSkillLevel');
    if (storedTimeline) setTimeAvailable(storedTimeline);
    if (storedSkill) setSkillLevel(storedSkill.toLowerCase());

    // Check if liked
    if (user && roadmap) {
      const savedIdeas = JSON.parse(localStorage.getItem('ideaVault') || '[]');
      setIsLiked(savedIdeas.some(i => i.title === roadmap.title && i.userId === user.uid));
    }
  }, [navigate, user, roadmap]);

  const handleGenerateRoadmap = async (e) => {
    e.preventDefault();
    if (!finalIdea) return;

    setStep('loading');
    setError('');

    const userProfile = {
      skill_level: skillLevel,
      time_available: timeAvailable,
      team_size: teamSize,
    };

    try {
      const response = await generateIdeaGenRoadmap(finalIdea, userProfile);
      if (response && response.roadmap) {
        setRoadmap(response.roadmap);
        setStep('complete');
      } else {
        throw new Error('Failed to generate a valid roadmap.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      setStep('form');
    }
  };

  if (!finalIdea && step !== 'loading') {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 spinner" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      {/* Background Orbs */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1-4 left-1-4 w-96 h-96 bg-brand-5 rounded-full blur-120" />
        <div className="absolute bottom-1-4 right-1-4 w-96 h-96 bg-brand-5 rounded-full blur-120" />
      </div>

      <header className="relative z-10 flex-shrink-0 px-6 py-4 border-b border-white-5 bg-black-80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-black" />
              </div>
              <span className="text-lg font-bold">IdeaGen</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-700">/</span>
              <span className="flex items-center gap-2 px-3 py-1 rounded-full glass text-brand-green text-10 font-bold uppercase tracking-wider">
                <Zap className="w-3 h-3" />
                Step 4 of 4
              </span>
            </div>
          </div>
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-4 py-2 rounded-full glass text-gray-400 hover:text-white transition-colors text-xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Brainstorm</span>
          </button>
        </div>
      </header>

      <main className="relative z-10 flex-1 px-6 py-12">
        <div className="max-w-7xl mx-auto">
          {step === 'form' && (
            <div className="max-w-4xl mx-auto fade-in-up">
              <div className="text-center mb-8">
                <h1 className="text-3xl md-block text-4xl font-bold text-white mb-3">
                  Final Blueprint
                </h1>
                <p className="text-gray-400">
                  Almost ready! Tell us about your constraints.
                </p>
              </div>

              <div className="glass-card rounded-2xl p-8 mb-10 border-brand-10 bg-brand-5">
                <h3 className="text-12 font-bold text-brand-green uppercase tracking-widest mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Target Project
                </h3>
                <p className="text-white font-bold text-2xl leading-tight">
                  {finalIdea.title}
                </p>
                <p className="text-base text-gray-400 mt-3 line-clamp-3 italic leading-relaxed">
                  "{finalIdea.concept}"
                </p>
              </div>

              <form onSubmit={handleGenerateRoadmap} className="space-y-6">
                <div>
                  <label className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
                    <User className="w-4 h-4 text-brand-green" />
                    Your Skill Level
                  </label>
                  <div className="relative">
                    <select
                      value={skillLevel}
                      onChange={(e) => setSkillLevel(e.target.value)}
                      className="input-dark w-full appearance-none cursor-pointer px-6 py-4 pr-12 text-base font-medium"
                    >
                      <option value="beginner">Beginner - Still learning fundamentals</option>
                      <option value="intermediate">Intermediate - Comfortable with basics</option>
                      <option value="advanced">Advanced - Experienced developer</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1-2 translate-y-n1-2 w-4 h-4 text-gray-500 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
                    <Clock className="w-4 h-4 text-brand-green" />
                    Time Availability
                  </label>
                  <div className="relative">
                    <select
                      value={timeAvailable}
                      onChange={(e) => setTimeAvailable(e.target.value)}
                      className="input-dark w-full appearance-none cursor-pointer px-6 py-4 pr-12 text-base font-medium"
                    >
                      <option value="24 Hours (Hackathon Sprint)">24 Hours - Hackathon Sprint</option>
                      <option value="48 Hours (Hackathon Sprint)">48 Hours - Hackathon Sprint</option>
                      <option value="Weekend (2 Days)">Weekend (2 Days)</option>
                      <option value="1 week">1 Week - Fast Build</option>
                      <option value="2 weeks">2 Weeks - Standard Sprint</option>
                      <option value="1 month">1 Month - Deep Polish</option>
                      <option value="3+ Months">3+ Months - Full Product</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1-2 translate-y-n1-2 w-4 h-4 text-gray-500 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
                    <Users className="w-4 h-4 text-brand-green" />
                    Team Dynamic
                  </label>
                  <div className="relative">
                    <select
                      value={teamSize}
                      onChange={(e) => setTeamSize(e.target.value)}
                      className="input-dark w-full appearance-none cursor-pointer px-6 py-4 pr-12 text-base font-medium"
                    >
                      <option value="solo">Solo Execution</option>
                      <option value="2 people">Pair Programming</option>
                      <option value="3-4 people">Small Team</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1-2 translate-y-n1-2 w-4 h-4 text-gray-500 pointer-events-none" />
                  </div>
                </div>

                {error && (
                  <div className="p-4 glass rounded-xl border border-red-500-20 bg-red-500-10 text-xs text-red-400 text-center">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full h-14 glow-button flex items-center justify-center gap-3 px-6 py-4 rounded-xl text-black font-bold shadow-brand-10 hover-scale-101 transition-all"
                >
                  <Sparkles className="w-5 h-5 text-black" />
                  <span>Generate Roadmap</span>
                </button>
              </form>
            </div>
          )}

          {step === 'loading' && (
            <div className="text-center py-24 fade-in-up">
              <div className="w-20 h-20 mx-auto mb-8 relative">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand to-brand-dark animate-pulse blur-xl opacity-20" />
                <div className="absolute inset-0 rounded-3xl border border-brand-20 flex items-center justify-center bg-black-50 backdrop-blur-sm">
                  <div className="w-8 h-8 spinner" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">
                Architecting Your Goal
              </h2>
              <p className="text-gray-400 max-w-sm mx-auto leading-relaxed">
                Analyzing technical risks and decomposing features into actionable milestones...
              </p>
            </div>
          )}

          {step === 'complete' && roadmap && (
            <div className="fade-in-up">
              <RoadmapCard roadmap={roadmap} />

              <div className="mt-12 flex flex-wrap items-center justify-between gap-6 pb-20">
                <button
                  onClick={() => navigate('/ideagen')}
                  className="flex items-center gap-2 px-6 py-4 rounded-xl glass text-gray-400 hover:text-white transition-all text-sm font-bold border-white-5"
                >
                  <RotateCcw className="w-4 h-4" />
                  New Idea
                </button>

                <div className="flex items-center gap-4">
                  <button
                    onClick={() => {
                      if (!user) {
                        alert('Please sign in to save ideas.');
                        return;
                      }
                      const savedIdeas = JSON.parse(localStorage.getItem('ideaVault') || '[]');
                      if (isLiked) {
                        const filtered = savedIdeas.filter(i => !(i.title === roadmap.title && i.userId === user.uid));
                        localStorage.setItem('ideaVault', JSON.stringify(filtered));
                        setIsLiked(false);
                      } else {
                        const ideaToSave = {
                          id: Date.now().toString(),
                          userId: user.uid,
                          title: roadmap.title,
                          tagline: roadmap.tagline,
                          problem: roadmap.problem_statement,
                          techStack: roadmap.tech_stack,
                          features: roadmap.core_features,
                          roadmap: roadmap.roadmap,
                          difficulty: roadmap.difficulty_score,
                          totalHours: roadmap.estimated_total_hours,
                          savedAt: new Date().toISOString(),
                          source: 'ideagen'
                        };
                        savedIdeas.push(ideaToSave);
                        localStorage.setItem('ideaVault', JSON.stringify(savedIdeas));
                        setIsLiked(true);
                      }
                    }}
                    className={`flex items-center gap-3 px-8 py-4 rounded-xl font-bold transition-all border ${isLiked
                      ? 'bg-red-500-10 border-red-500-30 text-red-500 shadow-red-10'
                      : 'glass border-white-10 text-white hover:border-white-30'
                      }`}
                  >
                    <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                    <span>{isLiked ? 'Liked' : 'Like'}</span>
                  </button>

                  <button
                    onClick={() => {
                      if (!user) {
                        alert('Please sign in to save ideas.');
                        return;
                      }
                      const savedIdeas = JSON.parse(localStorage.getItem('ideaVault') || '[]');
                      const exists = savedIdeas.some(i => i.title === roadmap.title && i.userId === user.uid);
                      if (!exists) {
                        const ideaToSave = {
                          id: Date.now().toString(),
                          userId: user.uid,
                          title: roadmap.title,
                          tagline: roadmap.tagline,
                          problem: roadmap.problem_statement,
                          techStack: roadmap.tech_stack,
                          features: roadmap.core_features,
                          roadmap: roadmap.roadmap,
                          difficulty: roadmap.difficulty_score,
                          totalHours: roadmap.estimated_total_hours,
                          savedAt: new Date().toISOString(),
                          source: 'ideagen'
                        };
                        savedIdeas.push(ideaToSave);
                        localStorage.setItem('ideaVault', JSON.stringify(savedIdeas));
                        setIsLiked(true);
                        alert('Saved to IdeaVault Library!');
                      } else {
                        alert('Already in IdeaVault!');
                      }
                    }}
                    className="flex items-center gap-3 px-8 py-4 rounded-xl glow-button text-black font-bold shadow-brand-20 hover-scale-101"
                  >
                    <Save className="w-5 h-5" />
                    Save Library
                  </button>
                </div>

                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-3 px-8 py-4 rounded-xl bg-white-5 border border-white-10 text-white hover:bg-white-10 transition-all text-sm font-bold"
                >
                  <Download className="w-5 h-5" />
                  PDF
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default IdeaGenRoadmap;
