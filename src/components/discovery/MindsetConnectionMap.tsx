import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { MindsetNode } from '../../types/synapse';
import { Button } from '../ui/Button';
import { useSynapse } from '../../context/SynapseContext';

interface MindsetConnectionMapProps {
  nodes: MindsetNode[];
}

export function MindsetConnectionMap({ nodes }: MindsetConnectionMapProps) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? '');
  const { openNewReflectionWithPrompt } = useSynapse();

  const selectedNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  const domainColor = (domain: MindsetNode['domain']) => {
    switch (domain) {
      case 'Core Values':
        return '#00D4FF';
      case 'Cognitive Patterns':
        return '#8B5CF6';
      case 'Emotional Anchors':
        return '#10B981';
      case 'Daily Practices':
        return '#A8E8FF';
    }
  };

  // Build deduplicated connection lines
  const edges: { from: MindsetNode; to: MindsetNode; key: string }[] = [];
  const seen = new Set<string>();
  nodes.forEach((node) => {
    node.connections.forEach((targetId) => {
      const pairKey = [node.id, targetId].sort().join('--');
      if (seen.has(pairKey)) return;
      const target = nodes.find((n) => n.id === targetId);
      if (target) {
        seen.add(pairKey);
        edges.push({ from: node, to: target, key: pairKey });
      }
    });
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 relative bg-[#0F121A] border border-[#232938] rounded-xl p-4 min-h-[320px] overflow-hidden">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="w-full h-[300px]"
          aria-label="Personal mindset connection map"
        >
          {edges.map(({ from, to, key }) => {
            const isConnectedToSelected =
              from.id === selectedNode?.id || to.id === selectedNode?.id;
            return (
              <line
                key={key}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={isConnectedToSelected ? '#8B5CF6' : '#232938'}
                strokeWidth={isConnectedToSelected ? 0.8 : 0.45}
                strokeOpacity={isConnectedToSelected ? 0.9 : 0.7}
              />
            );
          })}
        </svg>

        {nodes.map((node) => {
          const isSelected = node.id === selectedNode?.id;
          const isNeighbor = selectedNode?.connections.includes(node.id);
          const accent = domainColor(node.domain);
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className={`absolute px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] ${
                isSelected
                  ? 'bg-[#1D2330] text-[#F1F5F9] border border-[#00D4FF] shadow-[0_0_20px_rgba(0,212,255,0.2)] z-20'
                  : isNeighbor
                  ? 'bg-[#151922] text-[#E1E2EB] border border-[#8B5CF6]/60 z-10'
                  : 'bg-[#151922]/90 text-[#94A3B8] border border-[#232938] hover:border-[#00D4FF]/40 hover:text-[#F1F5F9]'
              }`}
            >
              <span
                className="inline-block w-1.5 h-1.5 rounded-full mr-2 align-middle"
                style={{ backgroundColor: accent }}
              />
              {node.label}
            </button>
          );
        })}
      </div>

      {selectedNode && (
        <div className="lg:col-span-5 flex flex-col justify-between bg-[#0F121A] border border-[#232938] rounded-xl p-6">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#94A3B8]">
              <span>{selectedNode.domain}</span>
              <span className="tabular-nums text-[#00D4FF]">
                Alignment {selectedNode.strength}%
              </span>
            </div>
            <h4 className="mt-2 font-display text-xl font-semibold text-[#F1F5F9]">
              {selectedNode.label}
            </h4>
            <p className="mt-3 text-sm text-[#BBC9CF] leading-relaxed">
              {selectedNode.description}
            </p>

            <div className="mt-5 pt-5 border-t border-[#232938]">
              <p className="text-xs font-mono text-[#8B5CF6]">Reflection Prompt</p>
              <p className="mt-2 text-sm text-[#F1F5F9] leading-relaxed">
                {selectedNode.guidingQuestion}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => openNewReflectionWithPrompt(selectedNode.guidingQuestion)}
            >
              Reflect on This Theme
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
