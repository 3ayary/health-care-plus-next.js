import { useState } from 'react';
import { Save, Edit, FileText, Image, Globe } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { toast } from 'sonner';

export function ContentTab() {
  const [hospitalInfo, setHospitalInfo] = useState({
    name: 'MediCare Plus Hospital',
    tagline: 'Your Health, Our Priority',
    description: 'Leading healthcare provider offering comprehensive medical services with state-of-the-art facilities and experienced medical professionals.',
    address: '123 Healthcare Street, Medical District, City 12345',
    phone: '+1 (555) 123-4567',
    email: 'info@medicareplus.com',
    emergencyPhone: '+1 (555) 911-0000',
    workingHours: 'Mon-Fri: 8:00 AM - 8:00 PM, Sat-Sun: 9:00 AM - 6:00 PM'
  });

  const [services, setServices] = useState([
    {
      id: '1',
      title: 'Emergency Care',
      description: '24/7 emergency medical services with state-of-the-art equipment',
      imageUrl: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=400'
    },
    {
      id: '2',
      title: 'Cardiology',
      description: 'Comprehensive heart care services including diagnostics and surgery',
      imageUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=400'
    },
    {
      id: '3',
      title: 'Pediatrics',
      description: 'Specialized medical care for infants, children, and adolescents',
      imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400'
    }
  ]);

  const [isEditing, setIsEditing] = useState(false);

  const handleSaveHospitalInfo = () => {
    setIsEditing(false);
    toast.success('Hospital information updated successfully');
  };

  const handleUpdateService = (id, field, value) => {
    setServices(services.map(service => 
      service.id === id ? { ...service, [field]: value } : service
    ));
  };

  const handleSaveServices = () => {
    toast.success('Services updated successfully');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Content Management</h1>
          <p className="text-gray-600">Manage hospital information and website content</p>
        </div>
      </div>

      <Tabs defaultValue="hospital-info" className="space-y-6">
        <TabsList>
          <TabsTrigger value="hospital-info" className="flex items-center">
            <Globe className="w-4 h-4 mr-2" />
            Hospital Info
          </TabsTrigger>
          <TabsTrigger value="services" className="flex items-center">
            <FileText className="w-4 h-4 mr-2" />
            Services
          </TabsTrigger>
        </TabsList>

        <TabsContent value="hospital-info">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Hospital Information</CardTitle>
                <Button
                  variant={isEditing ? "default" : "outline"}
                  onClick={() => isEditing ? handleSaveHospitalInfo() : setIsEditing(true)}
                >
                  {isEditing ? (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </>
                  ) : (
                    <>
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </>
                  )}
                </Button>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Hospital Name</Label>
                  <Input
                    id="name"
                    value={hospitalInfo.name}
                    onChange={(e) => setHospitalInfo({ ...hospitalInfo, name: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
                <div>
                  <Label htmlFor="tagline">Tagline</Label>
                  <Input
                    id="tagline"
                    value={hospitalInfo.tagline}
                    onChange={(e) => setHospitalInfo({ ...hospitalInfo, tagline: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={hospitalInfo.description}
                  onChange={(e) => setHospitalInfo({ ...hospitalInfo, description: e.target.value })}
                  disabled={!isEditing}
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={hospitalInfo.address}
                  onChange={(e) => setHospitalInfo({ ...hospitalInfo, address: e.target.value })}
                  disabled={!isEditing}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={hospitalInfo.phone}
                    onChange={(e) => setHospitalInfo({ ...hospitalInfo, phone: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    value={hospitalInfo.email}
                    onChange={(e) => setHospitalInfo({ ...hospitalInfo, email: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
                <div>
                  <Label htmlFor="emergencyPhone">Emergency Phone</Label>
                  <Input
                    id="emergencyPhone"
                    value={hospitalInfo.emergencyPhone}
                    onChange={(e) => setHospitalInfo({ ...hospitalInfo, emergencyPhone: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="workingHours">Working Hours</Label>
                <Input
                  id="workingHours"
                  value={hospitalInfo.workingHours}
                  onChange={(e) => setHospitalInfo({ ...hospitalInfo, workingHours: e.target.value })}
                  disabled={!isEditing}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="services">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Services</CardTitle>
                <Button onClick={handleSaveServices}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Services
                </Button>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-6">
                {services.map((service) => (
                  <div key={service.id} className="border rounded-lg p-4">
                    <div className="flex items-start space-x-4">
                      <img
                        src={service.imageUrl}
                        alt={service.title}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      
                      <div className="flex-1 space-y-3">
                        <div>
                          <Label>Service Title</Label>
                          <Input
                            value={service.title}
                            onChange={(e) => handleUpdateService(service.id, 'title', e.target.value)}
                          />
                        </div>
                        
                        <div>
                          <Label>Description</Label>
                          <Textarea
                            value={service.description}
                            onChange={(e) => handleUpdateService(service.id, 'description', e.target.value)}
                            rows={2}
                          />
                        </div>
                        
                        <div>
                          <Label>Image URL</Label>
                          <Input
                            value={service.imageUrl}
                            onChange={(e) => handleUpdateService(service.id, 'imageUrl', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}