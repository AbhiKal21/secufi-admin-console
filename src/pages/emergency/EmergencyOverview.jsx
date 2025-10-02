import { useState } from 'react'
import { AlertCircle, Shield, Clock, Eye, FileText } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const EmergencyOverview = () => {
  const emergencyStats = [
    { name: 'Active Break-glass', value: '3', change: 'No change', icon: AlertCircle },
    { name: 'Will Oversight', value: '12', change: '+2 this week', icon: FileText },
    { name: 'Dead-man Timers', value: '45', change: 'All active', icon: Clock },
    { name: 'Audit Entries', value: '156', change: '+8 today', icon: Shield }
  ]

  const recentEmergencies = [
    {
      id: 'EMG-001',
      type: 'Break-glass Access',
      user: 'John Doe',
      reason: 'Customer emergency withdrawal',
      timestamp: '2024-01-15T14:30:00Z',
      status: 'Active',
      approver: 'Sarah Wilson'
    },
    {
      id: 'EMG-002',
      type: 'Will Execution',
      user: 'System',
      reason: 'Deceased customer notification',
      timestamp: '2024-01-14T09:15:00Z',
      status: 'Completed',
      approver: 'Mike Rodriguez'
    }
  ]

  const getStatusBadge = (status) => {
    const colors = {
      'Active': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
      'Completed': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      'Pending': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
    }
    
    return <Badge className={colors[status]}>{status}</Badge>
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Emergency & Will Oversight</h1>
          <p className="text-muted-foreground">Monitor break-glass access and will execution processes</p>
        </div>
        <Button variant="outline">
          <Shield className="w-4 h-4 mr-2" />
          Security Audit
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {emergencyStats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.name}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.change}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Emergency Activities</CardTitle>
          <CardDescription>Latest break-glass access and emergency procedures</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Emergency ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Approver</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentEmergencies.map((emergency) => (
                <TableRow key={emergency.id}>
                  <TableCell className="font-medium">{emergency.id}</TableCell>
                  <TableCell>{emergency.type}</TableCell>
                  <TableCell>{emergency.user}</TableCell>
                  <TableCell>{emergency.reason}</TableCell>
                  <TableCell>{getStatusBadge(emergency.status)}</TableCell>
                  <TableCell>{emergency.approver}</TableCell>
                  <TableCell>{formatTimeAgo(emergency.timestamp)}</TableCell>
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
  )
}

export default EmergencyOverview
