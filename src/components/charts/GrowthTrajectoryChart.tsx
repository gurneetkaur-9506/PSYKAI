import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { GrowthTrendPoint } from '../../types/synapse';

interface GrowthTrajectoryChartProps {
  data: GrowthTrendPoint[];
  height?: number;
  showReflectiveDepth?: boolean;
}

export function GrowthTrajectoryChart({
  data,
  height = 280,
  showReflectiveDepth = false,
}: GrowthTrajectoryChartProps) {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="cyanGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.28} />
              <stop offset="95%" stopColor="#00D4FF" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="violetGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="emeraldGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#232938" vertical={false} />
          <XAxis
            dataKey="label"
            stroke="#64748B"
            tick={{ fill: '#94A3B8', fontSize: 12, fontFamily: 'JetBrains Mono' }}
            axisLine={{ stroke: '#232938' }}
            tickLine={false}
          />
          <YAxis
            domain={[30, 100]}
            stroke="#64748B"
            tick={{ fill: '#94A3B8', fontSize: 12, fontFamily: 'JetBrains Mono' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1D2330',
              border: '1px solid #232938',
              borderRadius: '10px',
              boxShadow: '0 12px 32px -4px rgba(0, 0, 0, 0.5)',
              color: '#F1F5F9',
              fontSize: '12px',
            }}
            labelStyle={{
              color: '#94A3B8',
              fontFamily: 'JetBrains Mono',
              marginBottom: '6px',
            }}
            itemStyle={{
              fontFamily: 'JetBrains Mono',
              padding: '2px 0',
            }}
          />
          <Area
            type="monotone"
            dataKey="emotionalClarity"
            name="Emotional Clarity"
            stroke="#00D4FF"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#cyanGradient)"
            activeDot={{ r: 5, fill: '#00D4FF', stroke: '#0B0E14', strokeWidth: 2 }}
          />
          <Area
            type="monotone"
            dataKey="habitConsistency"
            name="Habit Consistency"
            stroke="#8B5CF6"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#violetGradient)"
            activeDot={{ r: 5, fill: '#8B5CF6', stroke: '#0B0E14', strokeWidth: 2 }}
          />
          {showReflectiveDepth && (
            <Area
              type="monotone"
              dataKey="reflectiveDepth"
              name="Reflective Depth"
              stroke="#10B981"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#emeraldGradient)"
              activeDot={{ r: 5, fill: '#10B981', stroke: '#0B0E14', strokeWidth: 2 }}
            />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
