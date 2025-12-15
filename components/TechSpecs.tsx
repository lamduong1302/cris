import React from 'react';
import { SHADER_SPECS, C_SHARP_CODE } from '../constants';
import { Code, Layers, Cpu } from 'lucide-react';

const TechSpecs: React.FC = () => {
  return (
    <div className="space-y-8 h-[calc(100vh-140px)] overflow-y-auto custom-scrollbar pr-2">
      <div>
        <h2 className="text-3xl text-lumina-light font-display mb-2">Technical Architecture</h2>
        <p className="text-gray-400">Core mechanics implementation and rendering pipeline settings.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Code Logic */}
        <div className="bg-[#1e1e1e] rounded-lg border border-white/10 overflow-hidden shadow-xl">
          <div className="bg-[#252526] px-4 py-2 flex items-center gap-2 border-b border-black">
            <Code className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-mono text-gray-300">LuminaLight.cs</span>
          </div>
          <pre className="p-4 overflow-x-auto text-sm font-mono leading-relaxed text-[#d4d4d4]">
            <code>
              {C_SHARP_CODE.split('\n').map((line, i) => (
                <div key={i} className="table-row">
                  <span className="table-cell select-none text-gray-600 text-right pr-4 w-8">{i + 1}</span>
                  <span className="table-cell whitespace-pre-wrap">
                    {line
                      .replace('public', '🟦 public')
                      .replace('class', '🟦 class')
                      .replace('void', '🟦 void')
                      .replace('float', '🟩 float')
                      .replace('//', 'Wait, //') // Hack for comment coloring logic in simple implementation
                      .split('Wait,').map((part, idx) => 
                        idx === 1 ? <span className="text-green-600 font-bold">{part}</span> : part.replace('🟦', '').replace('🟩', '')
                      )
                    }
                  </span>
                </div>
              ))}
            </code>
          </pre>
        </div>

        {/* Shaders & Performance */}
        <div className="space-y-6">
          
          <div className="bg-white/5 border border-white/10 rounded-lg p-6">
            <h3 className="text-xl font-bold text-lumina-cyan mb-4 flex items-center gap-2">
              <Layers className="w-5 h-5" /> Shader Specifications
            </h3>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-lumina-light font-bold text-sm uppercase tracking-wide mb-2 border-b border-white/10 pb-1">Ice Shader (URP)</h4>
                <div className="grid grid-cols-1 gap-2">
                  {SHADER_SPECS.ice.map(spec => (
                    <div key={spec.label} className="flex justify-between text-sm">
                      <span className="text-gray-400">{spec.label}</span>
                      <span className="text-lumina-gold font-mono">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-lumina-light font-bold text-sm uppercase tracking-wide mb-2 border-b border-white/10 pb-1 mt-4">Snow Shader</h4>
                 <div className="grid grid-cols-1 gap-2">
                  {SHADER_SPECS.snow.map(spec => (
                    <div key={spec.label} className="flex justify-between text-sm">
                      <span className="text-gray-400">{spec.label}</span>
                      <span className="text-lumina-gold font-mono">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

           <div className="bg-white/5 border border-white/10 rounded-lg p-6">
            <h3 className="text-xl font-bold text-lumina-orange mb-4 flex items-center gap-2">
              <Cpu className="w-5 h-5" /> Optimization Targets
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
               <li className="flex items-start gap-2">
                 <span className="text-green-400 font-bold">✓</span>
                 <span><strong>Occlusion Culling:</strong> Aggressive culling for large ice structures.</span>
               </li>
               <li className="flex items-start gap-2">
                 <span className="text-green-400 font-bold">✓</span>
                 <span><strong>LOD System:</strong> Pine trees transition from High-Poly to Low-Poly billboards at 50m.</span>
               </li>
               <li className="flex items-start gap-2">
                 <span className="text-green-400 font-bold">✓</span>
                 <span><strong>Texture Atlasing:</strong> Combined atlas for small props (Candy, Candles, Gifts) to reduce Draw Calls.</span>
               </li>
            </ul>
           </div>

        </div>
      </div>
    </div>
  );
};

export default TechSpecs;