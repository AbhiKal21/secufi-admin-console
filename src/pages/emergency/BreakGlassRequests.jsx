import { useState } from 'react'
import { AlertCircle, Clock, CheckCircle, XCircle, Eye, Shield } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const BreakGlassRequests = () => {
  const requests = [
    {
      id: 'BG-001',
      requester: 'John Doe',
      reason: 'Customer emergency withdrawal request',
      customer: 'Sarah Johnson',
      requestTime: '2024-01-15T14:30:00Z',
      status: 'Pending Approval',
      urgency: 'High',
      approver: null,
      expiresAt: '2024-01-15T18:30:00Z'
    },
    {
      id: 'BG-002',
      requester: 'Mike Rodriguez',
      reason: 'System maintenance access required',
      customer: null,
      requestTime: '2024-01-15T10:15:00Z',
      status: 'Approved',
      urgency: 'Medium',
      approver: 'Sarah Wilson',
      expiresAt: '2024-01-15T16:15:00Z'
    },
    {
      id: 'BG-003',
      requester: 'Lisa Chang',
      reason: 'Compliance audit data access',
      customer: 'Michael Chen',
      requestTime: '2024-01-14T16:45:00Z',
      status: 'Expired',
      urgency: 'Low',
      approver: null,
      expiresAt: '2024-01-14T20:45:00Z'
    }
  ]

  const getStatusBadge = (status) => {
    const colors = {
      'Pending Approval': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      'Approved': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      'Rejected': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
      'Expired': 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    }
    
    return <Badge className={colors[status]}>{status}</Badge>
  }

  const getUrgencyBadge = (urgency) => {
    const colors = {
      'High': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
      'Medium': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      'Low': 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    }
    
    return <Badge className={colors[urgency]}>{urgency}</Badge>
  }

  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    return `${Math.floor(diffInHours / 24)}d ago`
  }

  const getTimeRemaining = (expiresAt) => {
    const expires = new Date(expiresAt)
    const now = new Date()
    const diffInMinutes = Math.floor((expires - now) / (1000 * 60))
    
    if (diffInMinutes <= 0) return 'Expired'
    if (diffInMinutes < 60) return `${diffInMinutes}m remaining`
    const hours = Math.floor(diffInMinutes / 60)
    return `${hours}h remaining`
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Break-glass Requests</h1>
          <p className="text-muted-foreground">Emergency access requests and approvals</p>
        </div>
        <Button>
          <AlertCircle className="w-4 h-4 mr-2" />
          Request Emergency Access
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Awaiting approval</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Sessions</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">Currently active</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expired Today</CardTitle>
            <XCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs text-muted-foreground">Auto-expired</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Audit Entries</CardTitle>
            <Shield className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">156</div>
            <p className="text-xs text-muted-foreground">All logged</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Break-glass Request Log</CardTitle>
          <CardDescription>All emergency access requests and their status</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Request ID</TableHead>
                <TableHead>Requester</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Urgency</TableHead>
                <TableHead>Requested</TableHead>
                <TableHead>Expires</TableHead>
                <TableHead>Approver</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map((request) => (
                <TableRow key={request.id}>
                  <TableCell className="font-medium">{request.id}</TableCell>
                  <TableCell>{request.requester}</TableCell>
                  <TableCell className="max-w-xs truncate">{request.reason}</TableCell>
                  <TableCell>{request.customer || 'System'}</TableCell>
                  <TableCell>{getStatusBadge(request.status)}</TableCell>
                  <TableCell>{getUrgencyBadge(request.urgency)}</TableCell>
                  <TableCell>{formatTimeAgo(request.requestTime)}</TableCell>
                  <TableCell>
                    <span className={request.status === 'Expired' ? 'text-red-600' : ''}>
                      {getTimeRemaining(request.expiresAt)}
                    </span>
                  </TableCell>
                  <TableCell>{request.approver || '-'}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      {request.status === 'Pending Approval' && (
                        <>
                          <Button variant="ghost" size="sm" className="text-green-600">
                            <CheckCircle className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600">
                            <XCircle className="w-4 h-4" />
                          </Button>
                        </>
                      )}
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

export default BreakGlassRequests
