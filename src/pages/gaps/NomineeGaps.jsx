import { useState } from 'react'
import { Users, AlertTriangle, CheckCircle, MessageSquare, Eye } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const NomineeGaps = () => {
  const nomineeGaps = [
    {
      id: 'NOM-001',
      customer: 'Sarah Johnson',
      customerId: 'CUST-5678',
      aum: '₹12.5L',
      gapType: 'Missing Nominee',
      priority: 'High',
      detected: '2024-01-15',
      status: 'Open',
      daysOpen: 2,
      lastContact: 'Never'
    },
    {
      id: 'NOM-002',
      customer: 'Michael Chen',
      customerId: 'CUST-5679',
      aum: '₹8.2L',
      gapType: 'Incomplete Details',
      priority: 'Medium',
      detected: '2024-01-14',
      status: 'In Progress',
      daysOpen: 3,
      lastContact: '2024-01-14'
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

  const getPriorityBadge = (priority) => {
    const colors = {
      'High': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
      'Medium': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      'Low': 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    }
    
    return <Badge className={colors[priority]}>{priority}</Badge>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Nominee Gaps</h1>
          <p className="text-muted-foreground">Track and resolve missing nominee information</p>
        </div>
        <Button>
          <MessageSquare className="w-4 h-4 mr-2" />
          Send Bulk Nudge
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Gaps</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">156</div>
            <p className="text-xs text-muted-foreground">Requiring immediate attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <Users className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">43</div>
            <p className="text-xs text-muted-foreground">Being actively resolved</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolved This Month</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89</div>
            <p className="text-xs text-muted-foreground">+25% from last month</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Nominee Gap Details</CardTitle>
          <CardDescription>Customers with missing or incomplete nominee information</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Gap ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>AUM</TableHead>
                <TableHead>Gap Type</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Days Open</TableHead>
                <TableHead>Last Contact</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {nomineeGaps.map((gap) => (
                <TableRow key={gap.id}>
                  <TableCell className="font-medium">{gap.id}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{gap.customer}</p>
                      <p className="text-sm text-muted-foreground">{gap.customerId}</p>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{gap.aum}</TableCell>
                  <TableCell>{gap.gapType}</TableCell>
                  <TableCell>{getPriorityBadge(gap.priority)}</TableCell>
                  <TableCell>{getStatusBadge(gap.status)}</TableCell>
                  <TableCell>{gap.daysOpen} days</TableCell>
                  <TableCell>{gap.lastContact}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MessageSquare className="w-4 h-4" />
                      </Button>
                    </div>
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

export default NomineeGaps
