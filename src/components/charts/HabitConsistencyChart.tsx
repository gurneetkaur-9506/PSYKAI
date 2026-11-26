import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { WeeklyCadencePoint } from '../../types/synapse';

interface HabitConsistencyChartProps {
  data: WeeklyCadencePoint[];
  height?: number;
}

export function HabitConsistencyChart({ data, height = 240 }: HabitConsistencyChartProps) {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#232938" vertical={false} />
          <XAxis
            dataKey="day"
            stroke="#64748B"
            tick={{ fill: '#94A3B8', fontSize: 12, fontFamily: 'JetBrains Mono' }}
            axisLine={{ stroke: '#232938' }}
            tickLine={false}
          />
          <YAxis
            allowDecimals={false}
            stroke="#64748B"
            tick={{ fill: '#94A3B8', fontSize: 12, fontFamily: 'JetBrains Mono' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: 'rgba(255,255,255,0.03)' }}
            contentStyle={{
              backgroundColor: '#1D2330',
              border: '1px solid #232938',
              borderRadius: '10px',
              color: '#F1F5F9',
              fontSize: '12px',
            }}
            itemStyle={{ fontFamily: 'JetBrains Mono' }}
          />
          <Bar
            dataKey="planned"
            name="Planned Practices"
            fill="#232938"
            radius={[6, 6, 0, 0]}
            barSize={18}
          />
          <Bar
            dataKey="completed"
            name="Completed"
            fill="#00D4FF"
            radius={[6, 6, 0, 0]}
            barSize={18}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
