import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { DiscoveryPillar } from '../../types/synapse';

interface DomainRadarChartProps {
  pillars: DiscoveryPillar[];
  height?: number;
}

export function DomainRadarChart({ pillars, height = 320 }: DomainRadarChartProps) {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="74%" data={pillars}>
          <PolarGrid stroke="#232938" />
          <PolarAngleAxis
            dataKey="pillar"
            tick={{ fill: '#BBC9CF', fontSize: 12, fontFamily: 'Inter' }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 100]}
            tick={{ fill: '#64748B', fontSize: 10, fontFamily: 'JetBrains Mono' }}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1D2330',
              border: '1px solid #232938',
              borderRadius: '10px',
              color: '#F1F5F9',
              fontSize: '12px',
            }}
            itemStyle={{ fontFamily: 'JetBrains Mono' }}
          />
          <Radar
            name="Earlier Baseline"
            dataKey="baseline"
            stroke="#8B5CF6"
            fill="#8B5CF6"
            fillOpacity={0.18}
            strokeWidth={1.5}
          />
          <Radar
            name="Current Self-Assessment"
            dataKey="score"
            stroke="#00D4FF"
            fill="#00D4FF"
            fillOpacity={0.28}
            strokeWidth={2}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
