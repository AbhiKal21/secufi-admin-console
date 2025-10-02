import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { 
  ArrowLeft, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  DollarSign, 
  TrendingUp, 
  FileText, 
  AlertTriangle,
  Edit,
  MessageSquare,
  Download,
  Eye,
  Plus
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const CustomerDetail = () => {
  const { id } = useParams()

  // Mock customer data
  const customer = {
    id: 'CUST-5678',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main Street, New York, NY 10001',
    dateOfBirth: '1985-06-15',
    joinDate: '2023-08-15',
    status: 'Active',
    segment: 'Premium',
    kycStatus: 'Completed',
    riskProfile: 'Moderate',
    aum: 1250000,
    lastActivity: '2024-01-15T14:30:00Z',
    avatar: null,
    panNumber: 'ABCDE1234F',
    aadhaarNumber: '1234-5678-9012',
    bankAccount: 'HDFC Bank - ****1234',
    nominee: 'John Johnson (Spouse)'
  }

  const portfolioData = [
    { month: 'Jul', value: 980000 },
    { month: 'Aug', value: 1050000 },
    { month: 'Sep', value: 1120000 },
    { month: 'Oct', value: 1080000 },
    { month: 'Nov', value: 1180000 },
    { month: 'Dec', value: 1220000 },
    { month: 'Jan', value: 1250000 }
  ]

  const assetAllocation = [
    { name: 'Equity', value: 60, amount: 750000, color: '#3b82f6' },
    { name: 'Debt', value: 25, amount: 312500, color: '#10b981' },
    { name: 'Gold', value: 10, amount: 125000, color: '#f59e0b' },
    { name: 'Cash', value: 5, amount: 62500, color: '#8b5cf6' }
  ]

  const recentTransactions = [
    {
      id: 'TXN-001',
      type: 'Investment',
      fund: 'HDFC Equity Fund',
      amount: 50000,
      date: '2024-01-15',
      status: 'Completed'
    },
    {
      id: 'TXN-002',
      type: 'Redemption',
      fund: 'SBI Debt Fund',
      amount: -25000,
      date: '2024-01-12',
      status: 'Completed'
    },
    {
      id: 'TXN-003',
      type: 'SIP',
      fund: 'ICICI Balanced Fund',
      amount: 10000,
      date: '2024-01-10',
      status: 'Completed'
    },
    {
      id: 'TXN-004',
      type: 'Investment',
      fund: 'Axis Gold Fund',
      amount: 30000,
      date: '2024-01-08',
      status: 'Processing'
    }
  ]

  const documents = [
    {
      id: 1,
      name: 'PAN Card',
      type: 'Identity',
      status: 'Verified',
      uploadDate: '2023-08-15',
      expiryDate: null
    },
    {
      id: 2,
      name: 'Aadhaar Card',
      type: 'Identity',
      status: 'Verified',
      uploadDate: '2023-08-15',
      expiryDate: null
    },
    {
      id: 3,
      name: 'Bank Statement',
      type: 'Financial',
      status: 'Verified',
      uploadDate: '2023-12-01',
      expiryDate: '2024-12-01'
    },
    {
      id: 4,
      name: 'Income Certificate',
      type: 'Financial',
      status: 'Pending',
      uploadDate: '2024-01-10',
      expiryDate: '2025-01-10'
    }
  ]

  const cases = [
    {
      id: 'CASE-1247',
      type: 'Document Verification',
      status: 'In Progress',
      created: '2024-01-15',
      priority: 'High'
    },
    {
      id: 'CASE-1203',
      type: 'KYC Update',
      status: 'Completed',
      created: '2024-01-10',
      priority: 'Medium'
    },
    {
      id: 'CASE-1156',
      type: 'Address Change',
      status: 'Completed',
      created: '2023-12-20',
      priority: 'Low'
    }
  ]

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getStatusBadge = (status) => {
    const colors = {
      'Active': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      'Inactive': 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300',
      'Verified': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      'Pending': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      'Completed': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      'In Progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
      'Processing': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
    }
    
    return (
      <Badge className={colors[status] || 'bg-gray-100 text-gray-800'}>
        {status}
      </Badge>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="sm">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Customers
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-foreground">{customer.name}</h1>
          <p className="text-muted-foreground">{customer.id} • {customer.segment} Customer</p>
        </div>
        <div className="flex items-center space-x-2">
          {getStatusBadge(customer.status)}
          {getStatusBadge(customer.kycStatus)}
        </div>
      </div>

      {/* Customer Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Customer Info Card */}
        <Card>
          <CardHeader>
            <CardTitle>Customer Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={customer.avatar} />
                <AvatarFallback className="text-lg">
                  {customer.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold text-lg">{customer.name}</h3>
                <p className="text-muted-foreground">{customer.segment} Customer</p>
              </div>
            </div>
            
            <Separator />
            
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{customer.email}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{customer.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{customer.address}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">Joined {formatDate(customer.joinDate)}</span>
              </div>
            </div>

            <Separator />

            <div className="flex space-x-2">
              <Button size="sm" className="flex-1">
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
              <Button variant="outline" size="sm" className="flex-1">
                <MessageSquare className="w-4 h-4 mr-2" />
                Message
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Portfolio Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Portfolio Summary</CardTitle>
            <CardDescription>Current investment overview</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <p className="text-3xl font-bold">{formatCurrency(customer.aum)}</p>
              <p className="text-muted-foreground">Total AUM</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-lg font-semibold text-green-600">+12.5%</p>
                <p className="text-xs text-muted-foreground">Returns (YTD)</p>
              </div>
              <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-lg font-semibold text-blue-600">{customer.riskProfile}</p>
                <p className="text-xs text-muted-foreground">Risk Profile</p>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium">Asset Allocation</h4>
              {assetAllocation.map((asset, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: asset.color }}
                    />
                    <span className="text-sm">{asset.name}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{asset.value}%</p>
                    <p className="text-xs text-muted-foreground">{formatCurrency(asset.amount)}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start">
              <Plus className="w-4 h-4 mr-2" />
              Create New Case
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <FileText className="w-4 h-4 mr-2" />
              Generate Report
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <MessageSquare className="w-4 h-4 mr-2" />
              Send Nudge
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Tabs */}
      <Tabs defaultValue="portfolio" className="space-y-4">
        <TabsList>
          <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="cases">Cases</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
        </TabsList>

        <TabsContent value="portfolio">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Portfolio Performance</CardTitle>
                <CardDescription>AUM growth over the last 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={portfolioData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => formatCurrency(value)} />
                    <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Asset Allocation</CardTitle>
                <CardDescription>Current portfolio distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={assetAllocation}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {assetAllocation.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value}%`} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex flex-wrap gap-4 mt-4">
                  {assetAllocation.map((item, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm">{item.name}: {item.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="transactions">
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Latest investment activities</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Fund</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentTransactions.map((txn) => (
                    <TableRow key={txn.id}>
                      <TableCell className="font-medium">{txn.id}</TableCell>
                      <TableCell>{txn.type}</TableCell>
                      <TableCell>{txn.fund}</TableCell>
                      <TableCell className={txn.amount > 0 ? 'text-green-600' : 'text-red-600'}>
                        {formatCurrency(Math.abs(txn.amount))}
                      </TableCell>
                      <TableCell>{formatDate(txn.date)}</TableCell>
                      <TableCell>{getStatusBadge(txn.status)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents">
          <Card>
            <CardHeader>
              <CardTitle>Customer Documents</CardTitle>
              <CardDescription>KYC and other important documents</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {documents.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{doc.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {doc.type} • Uploaded {formatDate(doc.uploadDate)}
                          {doc.expiryDate && ` • Expires ${formatDate(doc.expiryDate)}`}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusBadge(doc.status)}
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cases">
          <Card>
            <CardHeader>
              <CardTitle>Customer Cases</CardTitle>
              <CardDescription>Support cases and service requests</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Case ID</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cases.map((case_) => (
                    <TableRow key={case_.id}>
                      <TableCell className="font-medium">{case_.id}</TableCell>
                      <TableCell>{case_.type}</TableCell>
                      <TableCell>{getStatusBadge(case_.status)}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{case_.priority}</Badge>
                      </TableCell>
                      <TableCell>{formatDate(case_.created)}</TableCell>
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
        </TabsContent>

        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>Customer Profile</CardTitle>
              <CardDescription>Detailed customer information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Personal Information</h4>
                  <div className="space-y-2">
                    <div>
                      <p className="text-sm font-medium">Date of Birth</p>
                      <p className="text-sm text-muted-foreground">{formatDate(customer.dateOfBirth)}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">PAN Number</p>
                      <p className="text-sm text-muted-foreground">{customer.panNumber}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Aadhaar Number</p>
                      <p className="text-sm text-muted-foreground">{customer.aadhaarNumber}</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-medium">Financial Information</h4>
                  <div className="space-y-2">
                    <div>
                      <p className="text-sm font-medium">Bank Account</p>
                      <p className="text-sm text-muted-foreground">{customer.bankAccount}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Risk Profile</p>
                      <p className="text-sm text-muted-foreground">{customer.riskProfile}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Nominee</p>
                      <p className="text-sm text-muted-foreground">{customer.nominee}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default CustomerDetail
