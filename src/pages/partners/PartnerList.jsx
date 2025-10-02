import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Search, 
  Filter, 
  Download, 
  Plus, 
  MoreHorizontal, 
  Eye, 
  Edit, 
  MessageSquare,
  Building2,
  TrendingUp,
  Users,
  DollarSign,
  AlertTriangle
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

const PartnerList = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')

  const partnerStats = [
    { name: 'Total Partners', value: '247', change: '+8.2%', icon: Building2 },
    { name: 'Active Partners', value: '189', change: '+12.1%', icon: TrendingUp },
    { name: 'Total AUM', value: '₹45.2Cr', change: '+15.7%', icon: DollarSign },
    { name: 'Pending Onboarding', value: '12', change: '-23.4%', icon: AlertTriangle }
  ]

  const partners = [
    {
      id: 'PART-001',
      name: 'Wealth Management Solutions',
      type: 'MFD',
      status: 'Active',
      contactPerson: 'Rajesh Kumar',
      email: 'rajesh@wealthsolutions.com',
      phone: '+91 98765 43210',
      aum: '₹12.5Cr',
      clients: 1250,
      joinDate: '2023-01-15',
      lastActivity: '2024-01-15T14:30:00Z',
      performance: 'Excellent',
      compliance: 'Good'
    },
    {
      id: 'PART-002',
      name: 'Financial Advisory Group',
      type: 'RIA',
      status: 'Active',
      contactPerson: 'Priya Sharma',
      email: 'priya@financialadvisory.com',
      phone: '+91 87654 32109',
      aum: '₹8.7Cr',
      clients: 890,
      joinDate: '2023-03-22',
      lastActivity: '2024-01-14T16:45:00Z',
      performance: 'Good',
      compliance: 'Excellent'
    },
    {
      id: 'PART-003',
      name: 'Investment Partners Ltd',
      type: 'MFD',
      status: 'Inactive',
      contactPerson: 'Amit Patel',
      email: 'amit@investmentpartners.com',
      phone: '+91 76543 21098',
      aum: '₹5.2Cr',
      clients: 520,
      joinDate: '2022-11-10',
      lastActivity: '2024-01-10T09:20:00Z',
      performance: 'Average',
      compliance: 'Good'
    },
    {
      id: 'PART-004',
      name: 'Capital Growth Advisors',
      type: 'RIA',
      status: 'Active',
      contactPerson: 'Sunita Reddy',
      email: 'sunita@capitalgrowth.com',
      phone: '+91 65432 10987',
      aum: '₹18.9Cr',
      clients: 1890,
      joinDate: '2022-08-05',
      lastActivity: '2024-01-15T11:15:00Z',
      performance: 'Excellent',
      compliance: 'Excellent'
    }
  ]

  const getStatusBadge = (status) => {
    const colors = {
      'Active': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      'Inactive': 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300',
      'Suspended': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
      'Pending': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
    }
    
    return (
      <Badge className={colors[status]}>
        {status}
      </Badge>
    )
  }

  const getPerformanceBadge = (performance) => {
    const colors = {
      'Excellent': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      'Good': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
      'Average': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      'Poor': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
    }
    
    return (
      <Badge className={colors[performance]}>
        {performance}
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
          <h1 className="text-3xl font-bold text-foreground">Partner 360</h1>
          <p className="text-muted-foreground">Manage MFDs, RIAs and distribution partners</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Partner
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {partnerStats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.name}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  <span className={stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}>
                    {stat.change}
                  </span> from last month
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Partner Table */}
      <Card>
        <CardHeader>
          <CardTitle>Partner Directory</CardTitle>
          <CardDescription>Manage and monitor all distribution partners</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Filters and Search */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search partners by name, contact, or ID..."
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
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="mfd">MFD</SelectItem>
                <SelectItem value="ria">RIA</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Partner</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Contact Person</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>AUM</TableHead>
                  <TableHead>Clients</TableHead>
                  <TableHead>Performance</TableHead>
                  <TableHead>Last Activity</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {partners.map((partner) => (
                  <TableRow key={partner.id} className="hover:bg-muted/50">
                    <TableCell>
                      <div>
                        <Link 
                          to={`/dashboard/partners/${partner.id}`}
                          className="font-medium text-primary hover:underline"
                        >
                          {partner.name}
                        </Link>
                        <p className="text-sm text-muted-foreground">{partner.id}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{partner.type}</Badge>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{partner.contactPerson}</p>
                        <p className="text-sm text-muted-foreground">{partner.email}</p>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(partner.status)}</TableCell>
                    <TableCell className="font-medium">{partner.aum}</TableCell>
                    <TableCell>{partner.clients.toLocaleString()}</TableCell>
                    <TableCell>{getPerformanceBadge(partner.performance)}</TableCell>
                    <TableCell>
                      <div className="text-sm text-muted-foreground">
                        {formatTimeAgo(partner.lastActivity)}
                      </div>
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
                            Edit Partner
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <MessageSquare className="w-4 h-4 mr-2" />
                            Send Message
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-muted-foreground">
              Showing 1-4 of 247 partners
            </p>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" disabled>
                Previous
              </Button>
              <Button variant="outline" size="sm">
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default PartnerList
