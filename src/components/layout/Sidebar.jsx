import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { 
  LayoutDashboard, 
  Users, 
  Building2, 
  Shield, 
  FileText, 
  AlertTriangle, 
  MessageSquare, 
  Workflow, 
  BarChart3, 
  AlertCircle, 
  Settings,
  ChevronLeft,
  ChevronRight,
  Briefcase,
  UserCheck,
  Database,
  TrendingUp,
  Zap
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const navigationItems = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    description: 'Overview and metrics'
  },
  {
    title: 'Ops Workbench',
    href: '/dashboard/ops',
    icon: Briefcase,
    description: 'Queues and cases',
    children: [
      { title: 'Queues', href: '/dashboard/ops/queues' },
      { title: 'Cases', href: '/dashboard/ops' }
    ]
  },
  {
    title: 'Customer 360',
    href: '/dashboard/customers',
    icon: Users,
    description: 'Customer management'
  },
  {
    title: 'Partner 360',
    href: '/dashboard/partners',
    icon: Building2,
    description: 'Partner oversight'
  },
  {
    title: 'Privacy Center',
    href: '/dashboard/privacy',
    icon: Shield,
    description: 'Consent management',
    children: [
      { title: 'Consents', href: '/dashboard/privacy/consents' },
      { title: 'Requests', href: '/dashboard/privacy/requests' }
    ]
  },
  {
    title: 'Documents',
    href: '/dashboard/documents',
    icon: FileText,
    description: 'Pipeline monitoring',
    children: [
      { title: 'Pipeline', href: '/dashboard/documents/pipeline' },
      { title: 'Queue', href: '/dashboard/documents/queue' }
    ]
  },
  {
    title: 'Gap Engine',
    href: '/dashboard/gaps',
    icon: AlertTriangle,
    description: 'Gap detection',
    children: [
      { title: 'Nominees', href: '/dashboard/gaps/nominees' }
    ]
  },
  {
    title: 'Nudge Studio',
    href: '/dashboard/nudges',
    icon: MessageSquare,
    description: 'Campaign management',
    children: [
      { title: 'Campaigns', href: '/dashboard/nudges' },
      { title: 'Create', href: '/dashboard/nudges/create' }
    ]
  },
  {
    title: 'Playbooks',
    href: '/dashboard/playbooks',
    icon: Workflow,
    description: 'Automation workflows'
  },
  {
    title: 'Insights',
    href: '/dashboard/insights',
    icon: BarChart3,
    description: 'Analytics & experiments',
    children: [
      { title: 'Funnels', href: '/dashboard/insights/funnels' },
      { title: 'Cohorts', href: '/dashboard/insights/cohorts' }
    ]
  },
  {
    title: 'Emergency',
    href: '/dashboard/emergency',
    icon: AlertCircle,
    description: 'Break-glass & wills',
    children: [
      { title: 'Break-glass', href: '/dashboard/emergency/break-glass' }
    ]
  },
  {
    title: 'Admin',
    href: '/dashboard/admin',
    icon: Settings,
    description: 'System administration',
    children: [
      { title: 'Users', href: '/dashboard/admin/users' },
      { title: 'Roles', href: '/dashboard/admin/roles' }
    ]
  }
]

const Sidebar = ({ collapsed, onToggle, currentPath }) => {
  const isActive = (href) => {
    if (href === '/dashboard') {
      return currentPath === '/dashboard'
    }
    return currentPath.startsWith(href)
  }

  return (
    <div className={cn(
      "fixed left-0 top-0 h-full bg-sidebar border-r border-sidebar-border transition-all duration-300 ease-in-out z-50",
      collapsed ? "w-16" : "w-64"
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-sidebar-foreground">SecuFi</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className="text-sidebar-foreground hover:bg-sidebar-accent"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="p-2 space-y-1">
        {navigationItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item.href)
          
          return (
            <div key={item.href}>
              <Link
                to={item.href}
                className={cn(
                  "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  active 
                    ? "bg-sidebar-primary text-sidebar-primary-foreground" 
                    : "text-sidebar-foreground"
                )}
                title={collapsed ? item.title : undefined}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && (
                  <div className="flex-1">
                    <div className="font-medium">{item.title}</div>
                    <div className="text-xs opacity-70">{item.description}</div>
                  </div>
                )}
              </Link>
              
              {/* Sub-navigation */}
              {!collapsed && item.children && active && (
                <div className="ml-8 mt-1 space-y-1">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      to={child.href}
                      className={cn(
                        "block px-3 py-1 text-sm rounded-md transition-colors",
                        "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                        currentPath === child.href
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : "text-sidebar-foreground opacity-70"
                      )}
                    >
                      {child.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </nav>
    </div>
  )
}

export default Sidebar
