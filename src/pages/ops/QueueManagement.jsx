import { useState } from 'react'
import { 
  Users, 
  Clock, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle, 
  Pause,
  Play,
  Settings,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

const QueueManagement = () => {
  const [refreshing, setRefreshing] = useState(false)

  const queueData = [
    {
      id: 'verification-queue',
      name: 'Document Verification',
      status: 'active',
      pending: 23,
      processing: 5,
      completed: 156,
      avgWaitTime: '2.3h',
      slaCompliance: 94,
      throughput: 45,
      agents: 8
    },
    {
      id: 'kyc-queue',
      name: 'KYC Review',
      status: 'active',
      pending: 15,
      processing: 3,
      completed: 89,
      avgWaitTime: '1.8h',
      slaCompliance: 97,
      throughput: 32,
      agents: 5
    },
    {
      id: 'nominee-queue',
      name: 'Nominee Verification',
      status: 'paused',
      pending: 8,
      processing: 0,
      completed: 67,
      avgWaitTime: '4.2h',
      slaCompliance: 78,
      throughput: 18,
      agents: 3
    },
    {
      id: 'tax-queue',
      name: 'Tax Document Review',
      status: 'active',
      pending: 12,
      processing: 2,
      completed: 134,
      avgWaitTime: '3.1h',
      slaCompliance: 91,
      throughput: 28,
      agents: 4
    }
  ]

  const throughputData = [
    { time: '00:00', verification: 12, kyc: 8, nominee: 5, tax: 7 },
    { time: '04:00', verification: 15, kyc: 12, nominee: 3, tax: 9 },
    { time: '08:00', verification: 28, kyc: 18, nominee: 8, tax: 15 },
    { time: '12:00', verification: 35, kyc: 25, nominee: 12, tax: 20 },
    { time: '16:00', verification: 42, kyc: 30, nominee: 15, tax: 25 },
    { time: '20:00', verification: 25, kyc: 20, nominee: 8, tax: 18 }
  ]

  const waitTimeData = [
    { queue: 'Verification', current: 2.3, target: 2.0 },
    { queue: 'KYC', current: 1.8, target: 2.0 },
    { queue: 'Nominee', current: 4.2, target: 3.0 },
    { queue: 'Tax', current: 3.1, target: 2.5 }
  ]

  const handleRefresh = async () => {
    setRefreshing(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setRefreshing(false)
  }

  const getStatusBadge = (status) => {
    const colors = {
      'active': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      'paused': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      'error': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
    }
    
    return (
      <Badge className={colors[status]}>
        {status === 'active' && <CheckCircle className="w-3 h-3 mr-1" />}
        {status === 'paused' && <Pause className="w-3 h-3 mr-1" />}
        {status === 'error' && <AlertCircle className="w-3 h-3 mr-1" />}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Queue Management</h1>
          <p className="text-muted-foreground">Monitor and manage operational queues in real-time</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button 
            variant="outline" 
            onClick={handleRefresh}
            disabled={refreshing}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button>
            <Settings className="w-4 h-4 mr-2" />
            Configure
          </Button>
        </div>
      </div>

      {/* Queue Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {queueData.map((queue) => (
          <Card key={queue.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{queue.name}</CardTitle>
                {getStatusBadge(queue.status)}
              </div>
              <CardDescription>{queue.agents} agents assigned</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-2xl font-bold text-yellow-600">{queue.pending}</p>
                  <p className="text-xs text-muted-foreground">Pending</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-600">{queue.processing}</p>
                  <p className="text-xs text-muted-foreground">Processing</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-600">{queue.completed}</p>
                  <p className="text-xs text-muted-foreground">Completed</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Avg Wait Time</span>
                  <span className="font-medium">{queue.avgWaitTime}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>SLA Compliance</span>
                  <span className="font-medium">{queue.slaCompliance}%</span>
                </div>
                <Progress value={queue.slaCompliance} className="h-2" />
              </div>

              <div className="flex space-x-2">
                {queue.status === 'active' ? (
                  <Button variant="outline" size="sm" className="flex-1">
                    <Pause className="w-3 h-3 mr-1" />
                    Pause
                  </Button>
                ) : (
                  <Button variant="outline" size="sm" className="flex-1">
                    <Play className="w-3 h-3 mr-1" />
                    Resume
                  </Button>
                )}
                <Button variant="outline" size="sm" className="flex-1">
                  <Settings className="w-3 h-3 mr-1" />
                  Config
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Analytics Tabs */}
      <Tabs defaultValue="throughput" className="space-y-4">
        <TabsList>
          <TabsTrigger value="throughput">Throughput Analysis</TabsTrigger>
          <TabsTrigger value="waittime">Wait Time Analysis</TabsTrigger>
          <TabsTrigger value="performance">Performance Metrics</TabsTrigger>
        </TabsList>

        <TabsContent value="throughput">
          <Card>
            <CardHeader>
              <CardTitle>Queue Throughput Over Time</CardTitle>
              <CardDescription>Cases processed per hour across all queues</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={throughputData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="verification" stroke="#3b82f6" strokeWidth={2} name="Verification" />
                  <Line type="monotone" dataKey="kyc" stroke="#10b981" strokeWidth={2} name="KYC" />
                  <Line type="monotone" dataKey="nominee" stroke="#f59e0b" strokeWidth={2} name="Nominee" />
                  <Line type="monotone" dataKey="tax" stroke="#8b5cf6" strokeWidth={2} name="Tax" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="waittime">
          <Card>
            <CardHeader>
              <CardTitle>Average Wait Time vs Target</CardTitle>
              <CardDescription>Current wait times compared to SLA targets</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={waitTimeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="queue" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="current" fill="#3b82f6" name="Current (hours)" />
                  <Bar dataKey="target" fill="#10b981" name="Target (hours)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Queue Performance Summary</CardTitle>
                <CardDescription>Key metrics for each queue</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {queueData.map((queue) => (
                    <div key={queue.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{queue.name}</p>
                        <p className="text-sm text-muted-foreground">{queue.throughput} cases/day</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{queue.slaCompliance}% SLA</p>
                        <p className="text-xs text-muted-foreground">{queue.avgWaitTime} avg wait</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Agent Utilization</CardTitle>
                <CardDescription>Current agent workload distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {queueData.map((queue) => (
                    <div key={queue.id} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{queue.name}</span>
                        <span>{queue.agents} agents</span>
                      </div>
                      <Progress 
                        value={(queue.processing / queue.agents) * 100} 
                        className="h-2" 
                      />
                      <p className="text-xs text-muted-foreground">
                        {queue.processing} active / {queue.agents} total agents
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default QueueManagement
