import React from 'react';
import { Target, Code, Layers, Clock, Sparkles } from 'lucide-react';
import { TechBadge, TechBadgeList } from '../generator/TechBadge';
import { FeatureList } from './FeatureList';

const scopeLabels = {
  'solo-weekend': { label: 'Weekend Project', description: '1-2 days' },
  'solo-2weeks': { label: '2 Week Sprint', description: 'Solo developer' },
  'team-hackathon': { label: 'Hackathon', description: '24-48 hours, team' },
  'mvp-startup': { label: 'Startup MVP', description: '4-8 weeks' },
};

export function LiveIdeaPanel({
  ideaState,
  onFeatureToggle,
  onScopeChange,
}) {
  if (!ideaState) return null;

  return (
    <div className="h-full glass-card rounded-2xl overflow-hidden flex flex-col">
      {/* Header */}
      <div className="flex-shrink-0 px-5 py-4 border-b border-white-5 bg-brand-10">
        <h2 className="font-semibold text-white flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-black" />
          </div>
          Your Idea
        </h2>
        <p className="text-10 text-gray-400 mt-1 uppercase tracking-wider font-bold">
          Live preview — updates as you chat
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        {/* Title */}
        <div>
          <h3 className="text-xl font-bold text-white leading-tight">
            {ideaState.title}
          </h3>
        </div>

        {/* Problem */}
        <div>
          <h4 className="text-10 font-bold text-gray-500 uppercase tracking-widest mb-2 flex items-center gap-2">
            <Target className="w-3 h-3 text-brand-green" />
            Problem
          </h4>
          <p className="text-sm text-gray-300 leading-relaxed">
            {ideaState.problem}
          </p>
        </div>

        {/* Concept */}
        <div>
          <h4 className="text-10 font-bold text-gray-500 uppercase tracking-widest mb-2 flex items-center gap-2">
            <Layers className="w-3 h-3 text-brand-green" />
            Concept
          </h4>
          <p className="text-sm text-gray-300 leading-relaxed">
            {ideaState.concept}
          </p>
        </div>

        {/* Tech Stack */}
        <div>
          <h4 className="text-10 font-bold text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2">
            <Code className="w-3 h-3 text-brand-green" />
            Tech Stack
          </h4>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-10 text-gray-500 w-16 font-bold uppercase">Frontend</span>
              <TechBadge tech={ideaState.tech_stack.frontend} variant="primary" />
            </div>
            <div className="flex items-center gap-3">
              <span className="text-10 text-gray-500 w-16 font-bold uppercase">Backend</span>
              <TechBadge tech={ideaState.tech_stack.backend} variant="secondary" />
            </div>
            <div className="flex items-center gap-3">
              <span className="text-10 text-gray-500 w-16 font-bold uppercase">DB</span>
              <TechBadge tech={ideaState.tech_stack.database} />
            </div>
            {ideaState.tech_stack.extra.length > 0 && (
              <div className="flex items-start gap-3">
                <span className="text-10 text-gray-500 w-16 pt-1 font-bold uppercase">Extras</span>
                <TechBadgeList techs={ideaState.tech_stack.extra} maxDisplay={3} />
              </div>
            )}
          </div>
        </div>

        {/* Features */}
        <div>
          <h4 className="text-10 font-bold text-gray-500 uppercase tracking-widest mb-3">
            Features
          </h4>
          <FeatureList
            features={ideaState.features}
            editable={!!onFeatureToggle}
            onToggle={onFeatureToggle}
          />
        </div>

        {/* Scope */}
        <div>
          <h4 className="text-10 font-bold text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2">
            <Clock className="w-3 h-3 text-orange-400" />
            Project Scope
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {Object.keys(scopeLabels).map((scopeKey) => (
              <button
                key={scopeKey}
                onClick={() => onScopeChange?.(scopeKey)}
                className={`p-3 rounded-xl text-left transition-all duration-300 border ${ideaState.scope === scopeKey
                  ? 'glass border-brand-50 shadow-brand-10'
                  : 'glass border-transparent hover-border-white-10 opacity-60'
                  }`}
              >
                <span className={`text-10 font-bold block uppercase tracking-tight ${ideaState.scope === scopeKey ? 'text-brand-green' : 'text-gray-300'
                  }`}>
                  {scopeLabels[scopeKey].label}
                </span>
                <span className="text-10 text-gray-500 mt-1">
                  {scopeLabels[scopeKey].description}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Modifications */}
        {(ideaState.added?.length > 0 || ideaState.removed?.length > 0) && (
          <div className="pt-4 border-t border-white-5">
            <h4 className="text-10 font-bold text-gray-500 uppercase tracking-widest mb-3">
              History
            </h4>
            {ideaState.added?.length > 0 && (
              <div className="mb-3">
                <span className="text-10 font-bold text-brand-green uppercase tracking-wider">+ Added</span>
                <p className="text-11 text-gray-400 mt-1 leading-relaxed">
                  {ideaState.added.join(', ')}
                </p>
              </div>
            )}
            {ideaState.removed?.length > 0 && (
              <div>
                <span className="text-10 font-bold text-red-400 uppercase tracking-wider">- Removed</span>
                <p className="text-11 text-gray-400 mt-1 leading-relaxed">
                  {ideaState.removed.join(', ')}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
