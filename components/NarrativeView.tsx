import React, { useState } from 'react';
import { NARRATIVE_SECTIONS } from '../constants';
import { expandLore } from '../services/gemini';
import { Scroll, Sparkles, Send } from 'lucide-react';

const NarrativeView: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAskLore = async () => {
    if (!question.trim()) return;
    setLoading(true);
    const answer = await expandLore(question);
    setAiAnswer(answer);
    setLoading(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      {/* Static GDD Content */}
      <div className="lg:col-span-2 space-y-6 overflow-y-auto pr-2 custom-scrollbar max-h-[calc(100vh-140px)]">
        <h2 className="text-3xl text-lumina-gold font-display mb-6 border-b border-white/10 pb-4">
          Chapter 1: Narrative & World
        </h2>
        
        {NARRATIVE_SECTIONS.map((section) => (
          <div key={section.id} className="bg-white/5 p-6 rounded-lg border border-white/10 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-3">
              <Scroll className="w-5 h-5 text-lumina-cyan" />
              <h3 className="text-xl font-bold text-lumina-light">{section.title}</h3>
            </div>
            <div className="text-gray-300 leading-relaxed whitespace-pre-line">
              {section.content}
            </div>
            {section.tags && (
              <div className="flex gap-2 mt-4">
                {section.tags.map(tag => (
                  <span key={tag} className="text-xs px-2 py-1 rounded bg-lumina-gold/20 text-lumina-gold border border-lumina-gold/30">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* AI Lore Expander */}
      <div className="lg:col-span-1 bg-lumina-dark/50 border-l border-white/10 p-6 flex flex-col h-full">
        <div className="flex items-center gap-2 mb-4 text-lumina-gold">
          <Sparkles className="w-5 h-5" />
          <h3 className="font-bold text-lg">The Storyteller Engine</h3>
        </div>
        
        <p className="text-sm text-gray-400 mb-4">
          Ask the AI to expand on lore details, write dialogue for Act 3, or describe the "Frost Shadow" in more detail.
        </p>

        <div className="flex-1 overflow-y-auto mb-4 bg-black/20 rounded p-4 border border-white/5 custom-scrollbar">
          {loading ? (
            <div className="flex items-center gap-2 text-lumina-cyan animate-pulse">
              <Sparkles className="w-4 h-4" /> Thinking...
            </div>
          ) : aiAnswer ? (
            <div className="text-sm text-lumina-light leading-relaxed">
              {aiAnswer}
            </div>
          ) : (
            <div className="text-sm text-gray-600 italic text-center mt-10">
              "The shelves are silent. Ask a question to awaken the memories."
            </div>
          )}
        </div>

        <div className="relative">
          <input
            type="text"
            className="w-full bg-white/10 border border-white/20 rounded-full py-3 px-4 text-white focus:outline-none focus:border-lumina-gold focus:ring-1 focus:ring-lumina-gold transition-colors pr-10"
            placeholder="E.g., Describe the Gingerbread City..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAskLore()}
          />
          <button 
            onClick={handleAskLore}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 hover:text-lumina-gold text-gray-400 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NarrativeView;