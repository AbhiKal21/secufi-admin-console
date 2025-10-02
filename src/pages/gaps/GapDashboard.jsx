import { useState } from 'react'
import { AlertTriangle, Users, FileText, DollarSign, TrendingUp, Eye } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const GapDashboard = () => {
  const gapStats = [
    { name: 'Nominee Gaps', value: '156', change: '+12%', icon: Users },
    { name: 'Document Gaps', value: '89', change: '-8%', icon: FileText },
    { name: 'Tax Gaps', value: '34', change: '+5%', icon: DollarSign },
    { name: 'Closure Rate', value: '78%', change: '+15%', icon: TrendingUp }
  ]

  const gapTrends = [
    { month: 'Jul', nominee: 180, document: 120, tax: 45 },
    { month: 'Aug', nominee: 165, document: 110, tax: 42 },
    { month: 'Sep', nominee: 170, document: 95, tax: 38 },
    { month: 'Oct', nominee: 160, document: 105, tax: 40 },
    { month: 'Nov', nominee: 155, document: 92, tax: 36 },
    { month: 'Dec', nominee: 150, document: 89, tax: 34 }
  ]

  const recentGaps = [
    {
      id: 'GAP-001',
      customer: 'Sarah Johnson',
      type: 'Nominee Missing',
      priority: 'High',
      detected: '2024-01-15',
      status: 'Open',
      daysOpen: 2
    },
    {
      id: 'GAP-002',
      customer: 'Michael Chen',
      type: 'Tax Document',
      priority: 'Medium',
      detected: '2024-01-14',
      status: 'In Progress',
      daysOpen: 3
    }
  ]

  const getStatusBadge = (status) => {
    const colors = {
      'Open': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
      'In Progress': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      'Resolved': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
    }
    
    return <Badge className={colors[status]}>{status}</Badge>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gap Engine</h1>
          <p className="text-muted-foreground">Detect and track nominee, document, and tax gaps</p>
        </div>
        <Button>
          <AlertTriangle className="w-4 h-4 mr-2" />
          Run Gap Detection
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {gapStats.map((stat, index) => {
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Gap Trends</CardTitle>
            <CardDescription>Gap detection over the last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={gapTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="nominee" fill="#ef4444" name="Nominee" />
                <Bar dataKey="document" fill="#f59e0b" name="Document" />
                <Bar dataKey="tax" fill="#8b5cf6" name="Tax" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Gaps</CardTitle>
            <CardDescription>Latest detected gaps requiring attention</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Gap ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Days Open</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentGaps.map((gap) => (
                  <TableRow key={gap.id}>
                    <TableCell className="font-medium">{gap.id}</TableCell>
                    <TableCell>{gap.customer}</TableCell>
                    <TableCell>{gap.type}</TableCell>
                    <TableCell>{getStatusBadge(gap.status)}</TableCell>
                    <TableCell>{gap.daysOpen}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default GapDashboard
