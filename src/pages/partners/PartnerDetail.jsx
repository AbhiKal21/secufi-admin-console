import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { ArrowLeft, Building2, Mail, Phone, MapPin, Calendar, DollarSign, Users, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const PartnerDetail = () => {
  const { id } = useParams()

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="sm">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Partners
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-foreground">Wealth Management Solutions</h1>
          <p className="text-muted-foreground">PART-001 • MFD Partner</p>
        </div>
        <Badge className="bg-green-100 text-green-800">Active</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Partner Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                <Building2 className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Wealth Management Solutions</h3>
                <p className="text-muted-foreground">MFD Partner</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Performance Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <p className="text-3xl font-bold">₹12.5Cr</p>
              <p className="text-muted-foreground">Total AUM</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Client Base</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <p className="text-3xl font-bold">1,250</p>
              <p className="text-muted-foreground">Active Clients</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default PartnerDetail
