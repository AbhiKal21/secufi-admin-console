import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Clock, 
  User, 
  AlertCircle, 
  CheckCircle, 
  Filter, 
  Search,
  MoreHorizontal,
  Eye,
  Edit,
  MessageSquare,
  Zap
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const OpsWorkbench = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')

  const queueStats = [
    { name: 'Pending Review', count: 23, color: 'bg-yellow-500' },
    { name: 'In Progress', count: 15, color: 'bg-blue-500' },
    { name: 'Waiting Customer', count: 8, color: 'bg-orange-500' },
    { name: 'Ready to Close', count: 12, color: 'bg-green-500' }
  ]

  const recentCases = [
    {
      id: 'CASE-1247',
      customer: 'Sarah Johnson',
      type: 'Document Verification',
      priority: 'High',
      status: 'In Progress',
      assignee: 'John Doe',
      created: '2024-01-15T10:30:00Z',
      lastUpdate: '2024-01-15T14:20:00Z',
      playbookSuggestion: 'KYC Verification Flow'
    },
    {
      id: 'CASE-1246',
      customer: 'Michael Chen',
      type: 'Nominee Gap',
      priority: 'Medium',
      status: 'Pending Review',
      assignee: 'Sarah Wilson',
      created: '2024-01-15T09:15:00Z',
      lastUpdate: '2024-01-15T13:45:00Z',
      playbookSuggestion: null
    },
    {
      id: 'CASE-1245',
      customer: 'Emily Davis',
      type: 'Tax Document Missing',
      priority: 'Low',
      status: 'Waiting Customer',
      assignee: 'Mike Rodriguez',
      created: '2024-01-14T16:20:00Z',
      lastUpdate: '2024-01-15T11:30:00Z',
      playbookSuggestion: 'Tax Document Collection'
    },
    {
      id: 'CASE-1244',
      customer: 'Robert Kim',
      type: 'Account Verification',
      priority: 'High',
      status: 'Ready to Close',
      assignee: 'Lisa Chang',
      created: '2024-01-14T14:10:00Z',
      lastUpdate: '2024-01-15T12:15:00Z',
      playbookSuggestion: null
    }
  ]

  const getStatusBadge = (status) => {
    const variants = {
      'In Progress': 'default',
      'Pending Review': 'secondary',
      'Waiting Customer': 'outline',
      'Ready to Close': 'default'
    }
    const colors = {
      'In Progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
      'Pending Review': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      'Waiting Customer': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300',
      'Ready to Close': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
    }
    
    return (
      <Badge className={colors[status]}>
        {status}
      </Badge>
    )
  }

  const getPriorityBadge = (priority) => {
    const colors = {
      'High': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
      'Medium': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      'Low': 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    }
    
    return (
      <Badge className={colors[priority]}>
        {priority}
      </Badge>
    )
  }

  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    return `${Math.floor(diffInHours / 24)}d ago`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Ops Workbench</h1>
          <p className="text-muted-foreground">Manage cases, queues, and operational workflows</p>
        </div>
        <div className="flex items-center space-x-2">
          <Link to="/dashboard/ops/queues">
            <Button>
              <Eye className="w-4 h-4 mr-2" />
              View All Queues
            </Button>
          </Link>
        </div>
      </div>

      {/* Queue Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {queueStats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${stat.color}`} />
                <div>
                  <p className="text-2xl font-bold">{stat.count}</p>
                  <p className="text-sm text-muted-foreground">{stat.name}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle>Active Cases</CardTitle>
          <CardDescription>Manage and track all operational cases</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search cases, customers, or case IDs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="pending">Pending Review</SelectItem>
                <SelectItem value="progress">In Progress</SelectItem>
                <SelectItem value="waiting">Waiting Customer</SelectItem>
                <SelectItem value="ready">Ready to Close</SelectItem>
              </SelectContent>
            </Select>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Cases Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Case ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Assignee</TableHead>
                  <TableHead>Last Update</TableHead>
                  <TableHead>Playbook</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentCases.map((case_) => (
                  <TableRow key={case_.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">
                      <Link 
                        to={`/dashboard/ops/cases/${case_.id}`}
                        className="text-primary hover:underline"
                      >
                        {case_.id}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-primary" />
                        </div>
                        <span>{case_.customer}</span>
                      </div>
                    </TableCell>
                    <TableCell>{case_.type}</TableCell>
                    <TableCell>{getPriorityBadge(case_.priority)}</TableCell>
                    <TableCell>{getStatusBadge(case_.status)}</TableCell>
                    <TableCell>{case_.assignee}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        <span>{formatTimeAgo(case_.lastUpdate)}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {case_.playbookSuggestion ? (
                        <div className="flex items-center space-x-1">
                          <Zap className="w-3 h-3 text-yellow-500" />
                          <span className="text-xs text-muted-foreground">
                            {case_.playbookSuggestion}
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground">None</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Case
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <MessageSquare className="w-4 h-4 mr-2" />
                            Add Comment
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default OpsWorkbench
