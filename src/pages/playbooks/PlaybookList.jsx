import { useState } from 'react'
import { Workflow, Plus, Play, Pause, Eye, BarChart3, Zap } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const PlaybookList = () => {
  const playbooks = [
    {
      id: 'PB-001',
      name: 'KYC Verification Flow',
      description: 'Automated workflow for customer KYC verification',
      status: 'Active',
      triggers: 12,
      acceptanceRate: 87,
      avgTime: '2.3h',
      lastUsed: '2024-01-15',
      category: 'Onboarding'
    },
    {
      id: 'PB-002',
      name: 'Document Collection',
      description: 'Streamlined process for collecting missing documents',
      status: 'Active',
      triggers: 8,
      acceptanceRate: 92,
      avgTime: '1.8h',
      lastUsed: '2024-01-14',
      category: 'Documentation'
    },
    {
      id: 'PB-003',
      name: 'Nominee Gap Resolution',
      description: 'Workflow to resolve missing nominee information',
      status: 'Draft',
      triggers: 0,
      acceptanceRate: 0,
      avgTime: '-',
      lastUsed: 'Never',
      category: 'Compliance'
    }
  ]

  const getStatusBadge = (status) => {
    const colors = {
      'Active': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      'Draft': 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300',
      'Paused': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
    }
    
    return <Badge className={colors[status]}>{status}</Badge>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Playbooks</h1>
          <p className="text-muted-foreground">Manage automated workflows and process automation</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Create Playbook
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Playbooks</CardTitle>
            <Workflow className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Currently running</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Suggestions Today</CardTitle>
            <Zap className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">34</div>
            <p className="text-xs text-muted-foreground">AI-generated suggestions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Acceptance Rate</CardTitle>
            <BarChart3 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">67.8%</div>
            <p className="text-xs text-muted-foreground">+5.2% from last week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Time Saved</CardTitle>
            <Workflow className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">156h</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Playbook Library</CardTitle>
          <CardDescription>Manage your automated workflows and processes</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Playbook</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Triggers</TableHead>
                <TableHead>Acceptance Rate</TableHead>
                <TableHead>Avg Time</TableHead>
                <TableHead>Last Used</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {playbooks.map((playbook) => (
                <TableRow key={playbook.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{playbook.name}</p>
                      <p className="text-sm text-muted-foreground">{playbook.description}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{playbook.category}</Badge>
                  </TableCell>
                  <TableCell>{getStatusBadge(playbook.status)}</TableCell>
                  <TableCell>{playbook.triggers}</TableCell>
                  <TableCell>
                    {playbook.acceptanceRate > 0 ? `${playbook.acceptanceRate}%` : '-'}
                  </TableCell>
                  <TableCell>{playbook.avgTime}</TableCell>
                  <TableCell>{playbook.lastUsed}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        {playbook.status === 'Active' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </Button>
                      <Button variant="ghost" size="sm">
                        <BarChart3 className="w-4 h-4" />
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

export default PlaybookList
