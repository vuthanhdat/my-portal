import {
  Activity,
  BarChart3,
  BookOpen,
  Compass,
  FolderKanban,
  Globe,
  Lock,
  Send,
  Sparkles,
  Terminal,
  TrendingUp,
  Wallet,
  Workflow,
} from 'lucide-react'
import type { AppIconKey } from '../data/portal'

interface AppIconProps {
  icon: AppIconKey | string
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
    case 'send':
      return <Send className={className} />
    case 'folder':
      return <FolderKanban className={className} />
    case 'wallet':
      return <Wallet className={className} />
    case 'terminal':
      return <Terminal className={className} />
    case 'globe':
      return <Globe className={className} />
    case 'sparkles':
      return <Sparkles className={className} />
    case 'activity':
      return <Activity className={className} />
    case 'workflow':
      return <Workflow className={className} />
    case 'lock':
    default:
      return <Lock className={className} />
  }
}
