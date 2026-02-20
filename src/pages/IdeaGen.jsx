import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Zap, Globe, ChevronDown, Search, FileCode, Lock } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import { generateIdeas } from '../api/ideagenAPI';
import { useAuth } from '../context/AuthContext';
import { checkQuota, consumeQuota } from '../api/usageService';

const DOMAIN_OPTIONS = [
  'SaaS',
  'Mobile App',
  'Web Application',
  'AI / Machine Learning',
  'Developer Tool',
  'E-commerce',
  'FinTech',
  'EdTech',
  'CleanTech',
  'Consumer Tech'
];

const domainIcons = {
  'SaaS': '🚀',
  'Mobile App': '📱',
  'Web Application': '🌐',
  'AI / Machine Learning': '🤖',
  'Developer Tool': '🛠️',
  'E-commerce': '🛒',
  'FinTech': '💳',
  'EdTech': '🎓',
  'CleanTech': '🌱',
  'Consumer Tech': '🛍️'
};

const TECH_STACKS = [
  'React', 'Next.js', 'Vue', 'Angular', 'Svelte',
  'Node.js', 'Express', 'Python', 'Django', 'FastAPI',
  'Java', 'Spring Boot', 'Go', 'Rust', 'PHP', 'Laravel',
  'PostgreSQL', 'MongoDB', 'MySQL', 'Firebase', 'Supabase',
  'TailwindCSS', 'React Native', 'Flutter', 'Docker', 'AWS',
  'OpenAI API', 'LangChain', 'TensorFlow', 'PyTorch', 'HuggingFace'
];

const IdeaGen = () => {
  const { user, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [domain, setDomain] = useState('SaaS');
  const [projectType, setProjectType] = useState('Student Hackathon Project');
  const [techPreference, setTechPreference] = useState([]);
  const [skillLevel, setSkillLevel] = useState('Beginner');
  const [timeline, setTimeline] = useState('Weekend (2 Days)');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState('');
  const [error, setError] = useState('');
  const [quota, setQuota] = useState({ allowed: true, remaining: 5 });

  useEffect(() => {
    if (user) {
      updateQuotaInfo();
    }
  }, [user]);

  const updateQuotaInfo = async () => {
    const info = await checkQuota(user?.uid);
    setQuota(info);
  };

  const toggleTech = (tech) => {
    setTechPreference(prev =>
      prev.includes(tech)
        ? prev.filter(t => t !== tech)
        : [...prev, tech]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!domain) return;

    if (!user) {
      setError('Please sign in to generate ideas.');
      return;
    }

    const quotaCheck = await checkQuota(user.uid);
    if (!quotaCheck.allowed) {
      setError(quotaCheck.reason || 'Quota exceeded');
      return;
    }

    if (techPreference.length === 0) {
      setError('Please select at least one technology.');
      return;
    }

    setIsLoading(true);
    setError('');
    setLoadingStage('Analyzing sources (HN + Dev.to)...');

    try {
      const ideas = await generateIdeas({
        domain,
        interest: '',
        projectType,
        techPreference: techPreference.join(', '),
        skillLevel,
        timeline
      });

      if (!ideas || ideas.length === 0) {
        throw new Error('No ideas could be generated. Try different settings.');
      }

      // Decrement quota in Firestore
      await consumeQuota(user.uid);

      sessionStorage.setItem('ideagen_ideas', JSON.stringify(ideas));
      sessionStorage.setItem('ideagenDomain', domain);
      sessionStorage.setItem('ideagenTimeline', timeline);
      sessionStorage.setItem('ideagenSkillLevel', skillLevel);

      navigate('/ideagen/pick');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
      setLoadingStage('');
    }
  };

  return (
    <PageWrapper>
      <div className="min-h-screen relative overflow-hidden py-12 px-6">
        {/* Orbs */}
        <div className="orb orb-green w-500 h-500 top-20p right-n150 opacity-20" />
        <div className="orb orb-green-light w-400 h-400 bottom-1-4 left-n100 opacity-15" />

        <div className="max-w-5xl mx-auto relative z-10 fade-in-up">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-brand-green mb-6">
              <Zap className="w-4 h-4" />
              Step 1 of 4
            </div>
            <h1 className="text-4xl md-block text-5xl font-bold text-white mb-4">
              Generate <span className="gradient-text">Ideas</span>
            </h1>
            <p className="text-gray-400 text-lg">
              Define your focus, and we'll use AI + Community insights to suggest unique projects.
            </p>
          </div>

          {/* Form Card */}
          <div className="glass-card rounded-2xl p-8">
            {!user ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-brand-10 rounded-full flex items-center justify-center mx-auto mb-4 border border-brand-20">
                  <Lock className="w-8 h-8 text-brand-green" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Login Required</h2>
                <p className="text-gray-400 mb-6">Create an account to track your 5 free ideas per week and save your progress.</p>
                <button
                  onClick={loginWithGoogle}
                  className="px-8 py-3 bg-brand-green text-black font-bold rounded-xl hover-scale-105 transition-all shadow-brand-20"
                >
                  Sign in with Google
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Quota Badge */}
                <div className="flex justify-end">
                  <div className={`px-3 py-1 rounded-full text-xs font-bold border ${quota.remaining > 0 ? 'bg-brand-10 border-brand-20 text-brand-green' : 'bg-red-500-10 border-red-500-20 text-red-400'}`}>
                    {quota.isPremium ? 'PRO UNLIMITED' : `${quota.remaining} / 5 FREE IDEAS LEFT`}
                  </div>
                </div>

                {/* Domain Select */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-3">
                    <Globe className="w-4 h-4 text-brand-green" />
                    Domain / Category
                  </label>
                  <div className="relative">
                    <select
                      value={domain}
                      onChange={(e) => setDomain(e.target.value)}
                      disabled={isLoading}
                      className="w-full px-4 py-4 input-dark rounded-xl appearance-none cursor-pointer disabled:opacity-50 pr-12 text-white bg-black"
                    >
                      {DOMAIN_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-black text-white">
                          {domainIcons[opt]} {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1-2 translate-y-n1-2 w-5 h-5 text-gray-500 pointer-events-none" />
                  </div>
                </div>

                {/* Project Type & Skill Level & Timeline */}
                <div className="grid grid-cols-1 md-grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-medium text-gray-500 mb-2 block uppercase tracking-wider">Project Type</label>
                    <div className="relative">
                      <select
                        value={projectType}
                        onChange={e => setProjectType(e.target.value)}
                        className="w-full px-4 py-3 input-dark rounded-xl appearance-none cursor-pointer text-sm text-white bg-black"
                      >
                        <option value="Student Project" className="bg-black text-white">Student Project</option>
                        <option value="Hackathon MVP" className="bg-black text-white">Hackathon MVP</option>
                        <option value="Startup" className="bg-black text-white">Startup</option>
                      </select>
                      <ChevronDown className="absolute right-4 top-1-2 translate-y-n1-2 w-5 h-5 text-gray-500 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-500 mb-2 block uppercase tracking-wider">Skill Level</label>
                    <div className="relative">
                      <select
                        value={skillLevel}
                        onChange={e => setSkillLevel(e.target.value)}
                        className="w-full px-4 py-3 input-dark rounded-xl appearance-none cursor-pointer text-sm text-white bg-black"
                      >
                        <option value="Beginner" className="bg-black text-white">Beginner</option>
                        <option value="Intermediate" className="bg-black text-white">Intermediate</option>
                        <option value="Advanced" className="bg-black text-white">Advanced</option>
                      </select>
                      <ChevronDown className="absolute right-4 top-1-2 translate-y-n1-2 w-5 h-5 text-gray-500 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-500 mb-2 block uppercase tracking-wider">Timeline</label>
                    <div className="relative">
                      <select
                        value={timeline}
                        onChange={e => setTimeline(e.target.value)}
                        className="w-full px-4 py-3 input-dark rounded-xl appearance-none cursor-pointer text-sm text-white bg-black"
                      >
                        <option value="24 Hours (Hackathon Sprint)" className="bg-black text-white">24 Hours (Hackathon Sprint)</option>
                        <option value="48 Hours (Hackathon Sprint)" className="bg-black text-white">48 Hours (Hackathon Sprint)</option>
                        <option value="Weekend (2 Days)" className="bg-black text-white">Weekend (2 Days)</option>
                        <option value="1 Week" className="bg-black text-white">1 Week</option>
                        <option value="2 Weeks" className="bg-black text-white">2 Weeks</option>
                        <option value="1 Month" className="bg-black text-white">1 Month</option>
                        <option value="3+ Months" className="bg-black text-white">3+ Months</option>
                      </select>
                      <ChevronDown className="absolute right-4 top-1-2 translate-y-n1-2 w-5 h-5 text-gray-500 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Tech Focus Multi-Select */}
                <div>
                  <label className="text-xs font-medium text-gray-500 mb-3 block uppercase tracking-wider">
                    Tech Stack (Select multiple)
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md-grid-cols-6 gap-2">
                    {TECH_STACKS.map((tech) => (
                      <button
                        key={tech}
                        type="button"
                        onClick={() => toggleTech(tech)}
                        disabled={isLoading}
                        className={`px-2 py-2 rounded-lg text-xs font-medium transition-all duration-200 border ${techPreference.includes(tech)
                          ? 'bg-brand-20 border-brand-50 text-brand-green shadow-brand-10'
                          : 'bg-white-5 border-white-10 text-gray-400 hover:bg-white-10 hover:text-white'
                          }`}
                      >
                        {tech}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Error */}
                {error && (
                  <div className="p-4 rounded-xl bg-red-500-10 border border-red-500-20 text-sm text-red-400 text-center">
                    {error}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isLoading || quota.remaining <= 0}
                  className="w-full glow-button flex items-center justify-center gap-3 px-6 py-4 rounded-xl text-black font-semibold disabled:opacity-50 transition-all shadow-brand-20 hover-scale-102"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 spinner" />
                      <span>{loadingStage}</span>
                    </>
                  ) : (
                    <>
                      <Search className="w-5 h-5" />
                      <span>{quota.remaining <= 0 ? 'Limit Reached' : 'Generate Ideas'}</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Sources Indicator */}
          <div className="mt-12 grid grid-cols-3 gap-4">
            {[
              { icon: Globe, label: 'Community', active: isLoading && loadingStage.includes('Analyzing') },
              { icon: Sparkles, label: 'AI Gen', active: isLoading && loadingStage.includes('AI') },
              { icon: FileCode, label: 'Finalizing', active: false },
            ].map((step, idx) => (
              <div
                key={idx}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl transition-all ${step.active ? 'glass border-brand-50' : 'opacity-40'
                  }`}
              >
                <step.icon className={`w-6 h-6 ${step.active ? 'text-brand-green' : 'text-gray-500'}`} />
                <span className={`text-xs ${step.active ? 'text-white' : 'text-gray-500'}`}>
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};
export default IdeaGen;
