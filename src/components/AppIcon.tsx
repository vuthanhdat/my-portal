import { Activity, BarChart3, BookOpen, Compass, TrendingUp } from 'lucide-react'
import type { AppIconKey } from '../data/portal'

interface AppIconProps {
  icon: AppIconKey
  className?: string
}

export function AppIcon({ icon, className = 'w-5 h-5' }: AppIconProps) {
  switch (icon) {
    case 'trending':
      return <TrendingUp className={className} />
    case 'compass':
      return <Compass className={className} />
    case 'book':
      return <BookOpen className={className} />
    case 'chart':
      return <BarChart3 className={className} />
    case 'activity':
      return <Activity className={className} />
  }
}
