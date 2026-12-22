import { Snowflake } from 'lucide-react';
import type { Season } from '../types';
import Snowfall from './Snowfall';

const winter: Season = {
  id: 'winter',
  months: [11, 0, 1],
  toggleLabel: {
    ariaLabel: 'Snow effect',
    enabled: 'Turn snow off',
    disabled: 'Turn snow on',
  },
  icon: Snowflake,
  Effect: Snowfall,
  requiresCanvas: true,
};

export default winter;
