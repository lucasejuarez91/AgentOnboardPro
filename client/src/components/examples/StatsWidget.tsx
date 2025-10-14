import { StatsWidget } from '../StatsWidget';
import { Users } from 'lucide-react';

export default function StatsWidgetExample() {
  return (
    <div className="p-8 max-w-sm">
      <StatsWidget
        title="Usuarios Activos"
        value="2,847"
        description="Total de empleados registrados"
        icon={Users}
        trend={{ value: 12, isPositive: true }}
      />
    </div>
  );
}
