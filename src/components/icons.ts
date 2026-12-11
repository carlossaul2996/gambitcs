import type { LucideIcon } from 'lucide-react-native';
import { Calendar, ChartColumnIncreasing, House, Plus, Target } from 'lucide-react-native';
import { cssInterop } from 'nativewind';

function iconWithClassName(icon: LucideIcon) {
  cssInterop(icon, {
    className: {
      target: 'style',
      nativeStyleToProp: {
        color: true,
        opacity: true,
      },
    },
  });
}

// The icons the app uses. Add each new icon to both lists.
[House, Calendar, ChartColumnIncreasing, Target, Plus].forEach(iconWithClassName);

export { Calendar, ChartColumnIncreasing, House, Plus, Target };
