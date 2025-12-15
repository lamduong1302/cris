import React, { useState } from 'react';
import { PALETTE } from '../constants';
import { generateConceptArt } from '../services/gemini';
import { Image as ImageIcon, Paintbrush, Loader2, Download, RefreshCw } from 'lucide-react';
import { GeneratedImage } from '../types';

const ArtStudio: React.FC = () => {
  const [promptInput, setPromptInput] = useState('');
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState('Atmospheric');

  const basePrompt = `Concept art for video game "Lumina - The Christmas Glass". 
  Art Style: 3D Platformer, Magical Realism, Miniature photography effect, depth of field.
  Key Colors: Midnight Blue (#0B1026) background, Glowing Gold (#FFD700) main character, Cyan Ice (#A5F2F3).
  Subject: `;

  const handleGenerate = async () => {
    if (!promptInput.trim()) return;
    setIsGenerating(true);

    const fullPrompt = `${basePrompt} ${promptInput}. Context: ${selectedStyle}`;
    
    try {
      const imageUrl = await generateConceptArt(fullPrompt);
      if (imageUrl) {
        setGeneratedImages(prev => [{
          url: imageUrl,
          prompt: promptInput,
          timestamp: Date.now()
        }, ...prev]);
      }
    } catch (e) {
      console.error(e);
      alert("Failed to generate image. Check API Key.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)]">
      <div className="flex flex-col lg:flex-row gap-6 h-full">
        
        {/* Controls */}
        <div className="w-full lg:w-1/3 space-y-6">
          <div>
            <h2 className="text-3xl text-lumina-cyan font-display mb-2">Art Studio</h2>
            <p className="text-gray-400 text-sm">Generate concept art using the GDD's strict color palette and shader specifications.</p>
          </div>

          <div className="bg-white/5 p-4 rounded-lg border border-white/10">
            <h3 className="text-sm font-bold text-lumina-gold mb-3 flex items-center gap-2">
              <Paintbrush className="w-4 h-4" /> Defined Palette
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {PALETTE.map((color) => (
                <div key={color.hex} className="flex items-center gap-2 bg-black/40 p-2 rounded">
                  <div 
                    className="w-6 h-6 rounded-full border border-white/20 shadow-[0_0_10px_rgba(0,0,0,0.5)]" 
                    style={{ backgroundColor: color.hex, boxShadow: `0 0 5px ${color.hex}` }}
                  />
                  <div className="flex flex-col overflow-hidden">
                    <span className="text-xs font-bold truncate text-gray-200">{color.name}</span>
                    <span className="text-[10px] text-gray-500 font-mono">{color.hex}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs uppercase tracking-wider text-gray-500 mb-1 block">Scene Description</label>
              <textarea 
                className="w-full h-32 bg-black/30 border border-white/20 rounded-lg p-3 text-white focus:border-lumina-cyan focus:ring-1 focus:ring-lumina-cyan transition-all resize-none"
                placeholder="Describe a scene (e.g., Lumina standing on a frozen lily pad looking at a giant glass gazebo...)"
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
              />
            </div>
            
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !promptInput}
              className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
                isGenerating || !promptInput 
                ? 'bg-gray-700 text-gray-400 cursor-not-allowed' 
                : 'bg-gradient-to-r from-lumina-gold to-lumina-orange text-black hover:shadow-[0_0_20px_rgba(255,215,0,0.3)]'
              }`}
            >
              {isGenerating ? <Loader2 className="animate-spin w-5 h-5" /> : <ImageIcon className="w-5 h-5" />}
              {isGenerating ? 'Rendering...' : 'Generate Concept Art'}
            </button>
          </div>
        </div>

        {/* Gallery */}
        <div className="w-full lg:w-2/3 bg-black/20 rounded-xl border border-white/5 p-4 overflow-y-auto custom-scrollbar">
          {generatedImages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-500 opacity-50">
              <ImageIcon className="w-16 h-16 mb-4" />
              <p>No concepts generated yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {generatedImages.map((img, idx) => (
                <div key={img.timestamp} className="group relative bg-black/40 rounded-lg overflow-hidden border border-white/10">
                  <img src={img.url} alt="Generated Concept" className="w-full h-auto object-cover" />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-white text-sm mb-2 line-clamp-2">"{img.prompt}"</p>
                    <div className="flex gap-2">
                       <a 
                        href={img.url} 
                        download={`lumina-concept-${idx}.png`}
                        className="bg-white/10 hover:bg-white/20 text-white text-xs px-3 py-1 rounded flex items-center gap-1"
                      >
                        <Download className="w-3 h-3" /> Download
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ArtStudio;