import { useState } from 'react'
import { FileText, Clock, AlertTriangle, Eye, Download } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const ProcessingQueue = () => {
  const queuedDocuments = [
    {
      id: 'DOC-001',
      customer: 'Sarah Johnson',
      type: 'PAN Card',
      stage: 'OCR Processing',
      priority: 'High',
      uploadedAt: '2024-01-15T14:30:00Z',
      estimatedCompletion: '2024-01-15T14:35:00Z'
    },
    {
      id: 'DOC-002',
      customer: 'Michael Chen',
      type: 'Bank Statement',
      stage: 'Parsing',
      priority: 'Medium',
      uploadedAt: '2024-01-15T14:25:00Z',
      estimatedCompletion: '2024-01-15T14:32:00Z'
    }
  ]

  const getStatusBadge = (stage) => {
    const colors = {
      'OCR Processing': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
      'Parsing': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      'Verification': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
    }
    
    return <Badge className={colors[stage]}>{stage}</Badge>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Processing Queue</h1>
          <p className="text-muted-foreground">Monitor documents currently being processed</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Queue</CardTitle>
            <Clock className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground">Documents waiting</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Processing</CardTitle>
            <FileText className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">Currently processing</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Failed</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Requires attention</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Processing Queue</CardTitle>
          <CardDescription>Documents currently in the processing pipeline</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Document ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Stage</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Uploaded</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {queuedDocuments.map((doc) => (
                <TableRow key={doc.id}>
                  <TableCell className="font-medium">{doc.id}</TableCell>
                  <TableCell>{doc.customer}</TableCell>
                  <TableCell>{doc.type}</TableCell>
                  <TableCell>{getStatusBadge(doc.stage)}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{doc.priority}</Badge>
                  </TableCell>
                  <TableCell>2h ago</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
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

export default ProcessingQueue
