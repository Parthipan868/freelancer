import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowLeft, ArrowRight, Zap, ExternalLink, Lightbulb } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';

function inferTechStack(roughTech) {
  const techLower = (roughTech || []).map(t => String(t).toLowerCase());

  let frontend = 'React';
  if (techLower.some(t => t.includes('vue'))) frontend = 'Vue';
  if (techLower.some(t => t.includes('angular'))) frontend = 'Angular';
  if (techLower.some(t => t.includes('svelte'))) frontend = 'Svelte';
  if (techLower.some(t => t.includes('next'))) frontend = 'Next.js';

  let backend = 'Node.js';
  if (techLower.some(t => t.includes('python') || t.includes('django') || t.includes('flask'))) backend = 'Python/FastAPI';
  if (techLower.some(t => t.includes('go') || t.includes('golang'))) backend = 'Go';
  if (techLower.some(t => t.includes('rust'))) backend = 'Rust';
  if (techLower.some(t => t.includes('java') || t.includes('spring'))) backend = 'Java/Spring';

  let database = 'PostgreSQL';
  if (techLower.some(t => t.includes('mongo'))) database = 'MongoDB';
  if (techLower.some(t => t.includes('mysql'))) database = 'MySQL';
  if (techLower.some(t => t.includes('redis'))) database = 'Redis';
  if (techLower.some(t => t.includes('firebase'))) database = 'Firebase';
  if (techLower.some(t => t.includes('supabase'))) database = 'Supabase';

  const extras = [];
  if (techLower.some(t => t.includes('docker'))) extras.push('Docker');
  if (techLower.some(t => t.includes('kubernetes') || t.includes('k8s'))) extras.push('Kubernetes');
  if (techLower.some(t => t.includes('graphql'))) extras.push('GraphQL');
  if (techLower.some(t => t.includes('websocket'))) extras.push('WebSockets');
  if (techLower.some(t => t.includes('ai') || t.includes('ml') || t.includes('openai'))) extras.push('AI/ML');

  return { frontend, backend, database, extra: extras };
}

function generateDefaultFeatures() {
  return [
    { name: 'User authentication', included: true },
    { name: 'Dashboard/Home view', included: true },
    { name: 'Data visualization', included: true },
    { name: 'API integration', included: true },
    { name: 'Responsive design', included: true },
  ];
}

const sourceBadgeColors = {
  reddit: 'from-orange-500 to-red-500',
  hackernews: 'from-orange-400 to-amber-500',
  devto: 'from-blue-500 to-indigo-500',
  'ai-gen': 'from-green-500 to-emerald-600',
};

const sourceLabels = {
  reddit: 'Reddit',
  hackernews: 'Hacker News',
  devto: 'Dev.to',
  'ai-gen': 'AI Generated',
};

const IdeaGenPick = () => {
  const navigate = useNavigate();
  const [ideas, setIdeas] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedIdeas = sessionStorage.getItem('ideagen_ideas');
    if (storedIdeas) {
      try {
        setIdeas(JSON.parse(storedIdeas));
      } catch (e) {
        navigate('/ideagen');
      }
    } else {
      navigate('/ideagen');
    }
    setIsLoading(false);
  }, [navigate]);

  const handleSelectIdea = (idea) => {
    const ideaState = {
      title: idea.title,
      problem: idea.problem,
      concept: idea.concept,
      tech_stack: inferTechStack(idea.rough_tech || []),
      features: generateDefaultFeatures(),
      scope: 'solo-2weeks',
      removed: [],
      added: [],
    };

    sessionStorage.setItem('selectedIdea', JSON.stringify(ideaState));
    const ideaId = encodeURIComponent(idea.title.toLowerCase().replace(/\s+/g, '-').slice(0, 30));
    navigate(`/ideagen/brainstorm/${ideaId}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#000000] flex items-center justify-center">
        <div className="w-8 h-8 spinner" />
      </div>
    );
  }

  return (
    <PageWrapper>
      <div className="min-h-screen relative overflow-hidden py-12 px-6">
        <div className="orb orb-green w-600 h-600 top-20p left-n200 opacity-20" />
        <div className="orb orb-green-light w-500 h-500 bottom-1-4 right-n150 opacity-15" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12 fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-brand-green mb-6">
              <Zap className="w-4 h-4" />
              Step 2 of 4
            </div>
            <h1 className="text-4xl md-block text-5xl font-bold text-white mb-4">
              Pick your <span className="gradient-text">idea</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              We've gathered the most promising directions for you.
            </p>
          </div>

          <div className="grid md-grid-cols-3 gap-6">
            {ideas.map((idea, index) => (
              <div
                key={index}
                className="fade-in-up glass-card rounded-2xl overflow-hidden flex flex-col"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="p-6 pb-0">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <h3 className="text-xl font-bold text-white line-clamp-2">{idea.title}</h3>
                    <span className={`flex-shrink-0 px-3 py-1 rounded-full text-10 font-bold uppercase tracking-wider bg-gradient-to-r ${sourceBadgeColors[idea.source_platform] || 'from-gray-500 to-gray-600'} text-white shadow-lg`}>
                      {sourceLabels[idea.source_platform] || 'Source'}
                    </span>
                  </div>
                </div>

                <div className="p-6 pt-0 flex-1 flex flex-col">
                  <div className="mb-4">
                    <span className="text-10 font-bold text-brand-green uppercase tracking-widest opacity-70">Problem</span>
                    <p className="text-sm text-gray-300 mt-1 line-clamp-3 leading-relaxed">{idea.problem}</p>
                  </div>

                  <div className="mb-4">
                    <span className="text-10 font-bold text-brand-green uppercase tracking-widest opacity-70">Concept</span>
                    <p className="text-sm text-gray-300 mt-1 line-clamp-2 leading-relaxed">{idea.concept}</p>
                  </div>

                  <div className="mb-5">
                    <span className="text-10 font-bold text-brand-green uppercase tracking-widest opacity-70 mb-2 block">Key Tech</span>
                    <div className="flex flex-wrap gap-2">
                      {(idea.rough_tech || []).slice(0, 4).map((tech, i) => (
                        <span key={i} className="px-2 py-1 rounded-lg bg-white-5 border border-white-10 text-10 text-gray-400">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto mb-6">
                    <div className="flex items-start gap-2 p-4 rounded-xl bg-brand-5 border border-brand-10">
                      <Lightbulb className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-green-100-80 leading-relaxed italic">"{idea.why_interesting}"</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white-5">
                    <button
                      onClick={() => handleSelectIdea(idea)}
                      className="w-full glow-button flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-black font-bold group hover-scale-102 active-scale-98 transition-all"
                    >
                      <span>Build This</span>
                      <ArrowRight className="w-4 h-4 group-hover-translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => navigate('/ideagen')}
              className="flex items-center gap-2 mx-auto px-6 py-2 rounded-full glass text-gray-400 hover:text-white transition-colors text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Not feeling these? Start over
            </button>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default IdeaGenPick;
