import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { 
  ArrowLeft, 
  User, 
  Clock, 
  FileText, 
  MessageSquare, 
  Zap, 
  CheckCircle, 
  AlertCircle,
  Edit,
  Send,
  Paperclip,
  Eye,
  Download
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'

const CaseDetails = () => {
  const { id } = useParams()
  const [newComment, setNewComment] = useState('')

  // Mock case data
  const caseData = {
    id: 'CASE-1247',
    customer: {
      name: 'Sarah Johnson',
      email: 'sarah.johnson@email.com',
      phone: '+1 (555) 123-4567',
      customerId: 'CUST-5678'
    },
    type: 'Document Verification',
    priority: 'High',
    status: 'In Progress',
    assignee: {
      name: 'John Doe',
      email: 'john.doe@secufi.com',
      avatar: null
    },
    created: '2024-01-15T10:30:00Z',
    lastUpdate: '2024-01-15T14:20:00Z',
    description: 'Customer submitted PAN card for verification. Document quality appears to be low and requires manual review.',
    playbookSuggestion: {
      name: 'KYC Verification Flow',
      confidence: 87,
      steps: [
        'Verify document authenticity',
        'Cross-check with government database',
        'Request additional documents if needed',
        'Update customer profile'
      ]
    }
  }

  const timeline = [
    {
      id: 1,
      type: 'created',
      title: 'Case Created',
      description: 'Case automatically created from document upload',
      timestamp: '2024-01-15T10:30:00Z',
      user: 'System'
    },
    {
      id: 2,
      type: 'assigned',
      title: 'Case Assigned',
      description: 'Assigned to John Doe for review',
      timestamp: '2024-01-15T10:35:00Z',
      user: 'Auto-Assignment'
    },
    {
      id: 3,
      type: 'playbook',
      title: 'Playbook Suggested',
      description: 'KYC Verification Flow suggested with 87% confidence',
      timestamp: '2024-01-15T10:36:00Z',
      user: 'AI Agent'
    },
    {
      id: 4,
      type: 'comment',
      title: 'Comment Added',
      description: 'Document quality is poor, requesting higher resolution scan',
      timestamp: '2024-01-15T11:15:00Z',
      user: 'John Doe'
    },
    {
      id: 5,
      type: 'status',
      title: 'Status Updated',
      description: 'Status changed to In Progress',
      timestamp: '2024-01-15T14:20:00Z',
      user: 'John Doe'
    }
  ]

  const documents = [
    {
      id: 1,
      name: 'PAN_Card_Sarah_Johnson.pdf',
      type: 'PAN Card',
      size: '2.4 MB',
      uploadedAt: '2024-01-15T10:30:00Z',
      status: 'Under Review'
    },
    {
      id: 2,
      name: 'Address_Proof_Sarah_Johnson.pdf',
      type: 'Address Proof',
      size: '1.8 MB',
      uploadedAt: '2024-01-15T10:32:00Z',
      status: 'Pending'
    }
  ]

  const comments = [
    {
      id: 1,
      user: {
        name: 'John Doe',
        avatar: null,
        role: 'Ops Analyst'
      },
      content: 'Document quality is poor, requesting higher resolution scan from customer.',
      timestamp: '2024-01-15T11:15:00Z'
    },
    {
      id: 2,
      user: {
        name: 'Sarah Wilson',
        avatar: null,
        role: 'Senior Analyst'
      },
      content: 'I agree. Also noticed some inconsistencies in the address field. Might need additional verification.',
      timestamp: '2024-01-15T12:30:00Z'
    }
  ]

  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    return `${Math.floor(diffInHours / 24)}d ago`
  }

  const getTimelineIcon = (type) => {
    switch (type) {
      case 'created': return <FileText className="w-4 h-4" />
      case 'assigned': return <User className="w-4 h-4" />
      case 'playbook': return <Zap className="w-4 h-4" />
      case 'comment': return <MessageSquare className="w-4 h-4" />
      case 'status': return <CheckCircle className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }

  const handleAddComment = () => {
    if (newComment.trim()) {
      // Add comment logic here
      setNewComment('')
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="sm">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Cases
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-foreground">{caseData.id}</h1>
          <p className="text-muted-foreground">{caseData.type} • {caseData.customer.name}</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300">
            {caseData.priority}
          </Badge>
          <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
            {caseData.status}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Case Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Case Overview</CardTitle>
              <CardDescription>Detailed information about this case</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Description</h4>
                <p className="text-muted-foreground">{caseData.description}</p>
              </div>
              
              <Separator />
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-1">Created</h4>
                  <p className="text-sm text-muted-foreground">
                    {formatTimeAgo(caseData.created)}
                  </p>
                </div>
                <div>
                  <h4 className="font-medium mb-1">Last Updated</h4>
                  <p className="text-sm text-muted-foreground">
                    {formatTimeAgo(caseData.lastUpdate)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Playbook Suggestion */}
          {caseData.playbookSuggestion && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Zap className="w-5 h-5 text-yellow-500" />
                    <CardTitle>Playbook Suggestion</CardTitle>
                  </div>
                  <Badge variant="outline">
                    {caseData.playbookSuggestion.confidence}% confidence
                  </Badge>
                </div>
                <CardDescription>AI-suggested workflow for this case</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <h4 className="font-medium">{caseData.playbookSuggestion.name}</h4>
                  <div className="space-y-2">
                    {caseData.playbookSuggestion.steps.map((step, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-xs font-medium">
                          {index + 1}
                        </div>
                        <span className="text-sm">{step}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Accept Playbook
                    </Button>
                    <Button variant="outline" size="sm">
                      Modify
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Tabs for Documents and Timeline */}
          <Tabs defaultValue="documents" className="space-y-4">
            <TabsList>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
              <TabsTrigger value="comments">Comments</TabsTrigger>
            </TabsList>

            <TabsContent value="documents">
              <Card>
                <CardHeader>
                  <CardTitle>Case Documents</CardTitle>
                  <CardDescription>All documents related to this case</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {documents.map((doc) => (
                      <div key={doc.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <FileText className="w-5 h-5 text-muted-foreground" />
                          <div>
                            <p className="font-medium">{doc.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {doc.type} • {doc.size} • {formatTimeAgo(doc.uploadedAt)}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline">{doc.status}</Badge>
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

            <TabsContent value="timeline">
              <Card>
                <CardHeader>
                  <CardTitle>Case Timeline</CardTitle>
                  <CardDescription>Chronological history of case activities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {timeline.map((event, index) => (
                      <div key={event.id} className="flex space-x-3">
                        <div className="flex flex-col items-center">
                          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                            {getTimelineIcon(event.type)}
                          </div>
                          {index < timeline.length - 1 && (
                            <div className="w-px h-8 bg-border mt-2" />
                          )}
                        </div>
                        <div className="flex-1 pb-4">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">{event.title}</h4>
                            <span className="text-xs text-muted-foreground">
                              {formatTimeAgo(event.timestamp)}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            {event.description}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            by {event.user}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="comments">
              <Card>
                <CardHeader>
                  <CardTitle>Comments</CardTitle>
                  <CardDescription>Discussion and notes about this case</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Existing Comments */}
                  <div className="space-y-4">
                    {comments.map((comment) => (
                      <div key={comment.id} className="flex space-x-3">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={comment.user.avatar} />
                          <AvatarFallback>
                            {comment.user.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <span className="font-medium text-sm">{comment.user.name}</span>
                            <span className="text-xs text-muted-foreground">{comment.user.role}</span>
                            <span className="text-xs text-muted-foreground">
                              {formatTimeAgo(comment.timestamp)}
                            </span>
                          </div>
                          <p className="text-sm mt-1">{comment.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  {/* Add New Comment */}
                  <div className="space-y-3">
                    <Textarea
                      placeholder="Add a comment..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      rows={3}
                    />
                    <div className="flex items-center justify-between">
                      <Button variant="outline" size="sm">
                        <Paperclip className="w-4 h-4 mr-2" />
                        Attach File
                      </Button>
                      <Button onClick={handleAddComment} disabled={!newComment.trim()}>
                        <Send className="w-4 h-4 mr-2" />
                        Add Comment
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Customer Info */}
          <Card>
            <CardHeader>
              <CardTitle>Customer Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-3">
                <Avatar className="w-10 h-10">
                  <AvatarFallback>
                    {caseData.customer.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{caseData.customer.name}</p>
                  <p className="text-sm text-muted-foreground">{caseData.customer.customerId}</p>
                </div>
              </div>
              <Separator />
              <div className="space-y-2">
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <p className="text-sm text-muted-foreground">{caseData.customer.email}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Phone</p>
                  <p className="text-sm text-muted-foreground">{caseData.customer.phone}</p>
                </div>
              </div>
              <Button variant="outline" className="w-full">
                <User className="w-4 h-4 mr-2" />
                View Customer Profile
              </Button>
            </CardContent>
          </Card>

          {/* Assignee Info */}
          <Card>
            <CardHeader>
              <CardTitle>Assigned To</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-3">
                <Avatar className="w-10 h-10">
                  <AvatarFallback>
                    {caseData.assignee.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{caseData.assignee.name}</p>
                  <p className="text-sm text-muted-foreground">{caseData.assignee.email}</p>
                </div>
              </div>
              <Button variant="outline" className="w-full">
                <Edit className="w-4 h-4 mr-2" />
                Reassign Case
              </Button>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full">
                <CheckCircle className="w-4 h-4 mr-2" />
                Mark as Resolved
              </Button>
              <Button variant="outline" className="w-full">
                <MessageSquare className="w-4 h-4 mr-2" />
                Contact Customer
              </Button>
              <Button variant="outline" className="w-full">
                <AlertCircle className="w-4 h-4 mr-2" />
                Escalate Case
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default CaseDetails
