import { useState } from 'react'
import { ArrowLeft, Send, Eye, Users, MessageSquare } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'

const CreateCampaign = () => {
  const [campaignData, setCampaignData] = useState({
    name: '',
    type: '',
    segment: '',
    message: '',
    attachments: false,
    schedule: 'immediate'
  })

  const segments = [
    { id: 'missing-nominees', name: 'Missing Nominees', count: 156 },
    { id: 'pending-kyc', name: 'Pending KYC', count: 89 },
    { id: 'inactive-users', name: 'Inactive Users', count: 234 },
    { id: 'high-value', name: 'High Value Customers', count: 45 }
  ]

  const messageTemplates = {
    'whatsapp': {
      'missing-nominees': 'Hi {name}, we noticed your nominee information is incomplete. Please update it to secure your investments. Click here: {link}',
      'pending-kyc': 'Hello {name}, your KYC verification is pending. Complete it now to continue investing: {link}'
    },
    'email': {
      'missing-nominees': 'Dear {name},\n\nWe hope this email finds you well. We noticed that your nominee information is incomplete...',
      'pending-kyc': 'Dear {name},\n\nYour KYC verification is currently pending. To ensure uninterrupted access...'
    }
  }

  const handleInputChange = (field, value) => {
    setCampaignData(prev => ({
      ...prev,
      [field]: value
    }))

    // Auto-populate message template
    if (field === 'type' || field === 'segment') {
      const newType = field === 'type' ? value : campaignData.type
      const newSegment = field === 'segment' ? value : campaignData.segment
      
      if (newType && newSegment && messageTemplates[newType] && messageTemplates[newType][newSegment]) {
        setCampaignData(prev => ({
          ...prev,
          message: messageTemplates[newType][newSegment]
        }))
      }
    }
  }

  const getSelectedSegmentCount = () => {
    const segment = segments.find(s => s.id === campaignData.segment)
    return segment ? segment.count : 0
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="sm">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Campaigns
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-foreground">Create Campaign</h1>
          <p className="text-muted-foreground">Design and launch a new customer outreach campaign</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Campaign Configuration */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Campaign Details</CardTitle>
              <CardDescription>Configure your campaign settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Campaign Name</Label>
                <Input
                  id="name"
                  placeholder="Enter campaign name"
                  value={campaignData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Channel</Label>
                  <Select value={campaignData.type} onValueChange={(value) => handleInputChange('type', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select channel" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="whatsapp">WhatsApp</SelectItem>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="sms">SMS</SelectItem>
                      <SelectItem value="push">Push Notification</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="segment">Target Segment</Label>
                  <Select value={campaignData.segment} onValueChange={(value) => handleInputChange('segment', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select segment" />
                    </SelectTrigger>
                    <SelectContent>
                      {segments.map((segment) => (
                        <SelectItem key={segment.id} value={segment.id}>
                          {segment.name} ({segment.count} customers)
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Message Content</CardTitle>
              <CardDescription>Craft your message content</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Enter your message content"
                  rows={6}
                  value={campaignData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Use {'{name}'} for customer name, {'{link}'} for action links
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="attachments"
                  checked={campaignData.attachments}
                  onCheckedChange={(checked) => handleInputChange('attachments', checked)}
                />
                <Label htmlFor="attachments">Include packet attachments</Label>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Scheduling</CardTitle>
              <CardDescription>When should this campaign be sent?</CardDescription>
            </CardHeader>
            <CardContent>
              <Select value={campaignData.schedule} onValueChange={(value) => handleInputChange('schedule', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select schedule" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="immediate">Send Immediately</SelectItem>
                  <SelectItem value="scheduled">Schedule for Later</SelectItem>
                  <SelectItem value="optimal">Send at Optimal Time</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
        </div>

        {/* Preview and Actions */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Campaign Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">
                  <strong>{getSelectedSegmentCount()}</strong> recipients
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <MessageSquare className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">
                  {campaignData.type || 'No channel selected'}
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium">Estimated Reach:</p>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>• Delivery: ~{Math.floor(getSelectedSegmentCount() * 0.95)} messages</p>
                  <p>• Open Rate: ~{Math.floor(getSelectedSegmentCount() * 0.65)} opens</p>
                  <p>• Response Rate: ~{Math.floor(getSelectedSegmentCount() * 0.18)} responses</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Message Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-sm">
                  {campaignData.message || 'Your message will appear here...'}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full">
                <Eye className="w-4 h-4 mr-2" />
                Preview Campaign
              </Button>
              
              <Button variant="outline" className="w-full">
                Save as Draft
              </Button>
              
              <Button 
                className="w-full" 
                disabled={!campaignData.name || !campaignData.type || !campaignData.segment || !campaignData.message}
              >
                <Send className="w-4 h-4 mr-2" />
                Launch Campaign
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default CreateCampaign
