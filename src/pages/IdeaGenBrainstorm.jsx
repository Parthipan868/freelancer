import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Sparkles, ArrowLeft, ArrowRight, RotateCcw, Zap } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import { BrainstormChat } from '../components/ideagen/BrainstormChat';
import { LiveIdeaPanel } from '../components/ideagen/LiveIdeaPanel';

const IdeaGenBrainstorm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [ideaState, setIdeaState] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedIdea = sessionStorage.getItem('selectedIdea');
    if (storedIdea) {
      try {
        setIdeaState(JSON.parse(storedIdea));
      } catch (e) {
        navigate('/ideagen/pick');
      }
    } else {
      navigate('/ideagen/pick');
    }
    setIsLoading(false);
  }, [navigate]);

  const handleIdeaUpdate = (newState) => {
    setIdeaState(newState);
    sessionStorage.setItem('selectedIdea', JSON.stringify(newState));
  };

  const handleFeatureToggle = (index) => {
    if (!ideaState) return;

    const newFeatures = [...ideaState.features];
    newFeatures[index] = {
      ...newFeatures[index],
      included: !newFeatures[index].included,
    };

    const featureName = newFeatures[index].name;
    const newRemoved = newFeatures[index].included
      ? (ideaState.removed || []).filter(f => f !== featureName)
      : [...(ideaState.removed || []), featureName];

    handleIdeaUpdate({
      ...ideaState,
      features: newFeatures,
      removed: newRemoved,
    });
  };

  const handleScopeChange = (scope) => {
    if (!ideaState) return;
    handleIdeaUpdate({ ...ideaState, scope });
  };

  const handleProceedToRoadmap = () => {
    if (!ideaState) return;
    sessionStorage.setItem('finalIdea', JSON.stringify(ideaState));
    navigate(`/ideagen/roadmap/${id}`);
  };

  if (isLoading || !ideaState) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 spinner" />
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-black text-white">
      {/* Header */}
      <header className="flex-shrink-0 px-6 py-4 border-b border-white-5 bg-black-80 backdrop-blur-xl">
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
                Step 3 of 4
              </span>
            </div>
          </div>
          <button
            onClick={() => navigate('/ideagen/pick')}
            className="flex items-center gap-2 px-4 py-2 rounded-full glass text-gray-400 hover:text-white transition-colors text-xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Ideas</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden max-w-1600 mx-auto w-full">
        {/* Left Panel - Chat */}
        <div className="w-3-5 p-4 overflow-hidden flex flex-col border-r border-white-5">
          <BrainstormChat
            ideaState={ideaState}
            onIdeaUpdate={handleIdeaUpdate}
          />
        </div>

        {/* Right Panel - Preview */}
        <div className="w-2-5 p-4 overflow-hidden flex flex-col bg-white-01">
          <LiveIdeaPanel
            ideaState={ideaState}
            onFeatureToggle={handleFeatureToggle}
            onScopeChange={handleScopeChange}
          />
        </div>
      </main>

      {/* Footer Actions */}
      <footer className="flex-shrink-0 px-6 py-4 border-t border-white-5 bg-black-80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate('/ideagen/pick')}
            className="flex items-center gap-2 px-5 py-2-5 rounded-full glass text-gray-400 hover:text-white transition-colors text-sm"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Start Over</span>
          </button>

          <button
            onClick={handleProceedToRoadmap}
            className="glow-button flex items-center gap-3 px-8 py-3 rounded-full text-black font-bold h-12 shadow-brand-20"
          >
            <span>Build Roadmap</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </div>
  );
};

export default IdeaGenBrainstorm;
