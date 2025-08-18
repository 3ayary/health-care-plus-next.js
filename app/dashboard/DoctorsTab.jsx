import { useState } from 'react';
import { Plus, Search, Edit, Trash2, User, Star, MapPin } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { DoctorForm } from './DoctorForm';
import { toast } from 'sonner';

export function DoctorsTab() {
  const [doctors, setDoctors] = useState([
    {
      id: '1',
      name: 'Dr. Sarah Johnson',
      specialization: 'Cardiologist',
      experience: '15 years',
      education: 'Harvard Medical School',
      location: 'Cardiology Department',
      rating: 4.9,
      imageUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400',
      description: 'Specialized in cardiovascular diseases and interventional cardiology.'
    },
    {
      id: '2',
      name: 'Dr. Michael Chen',
      specialization: 'Pediatrician',
      experience: '12 years',
      education: 'Johns Hopkins University',
      location: 'Pediatrics Department',
      rating: 4.8,
      imageUrl: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400',
      description: 'Expert in child healthcare and developmental pediatrics.'
    },
    {
      id: '3',
      name: 'Dr. Emily Davis',
      specialization: 'Orthopedic Surgeon',
      experience: '18 years',
      education: 'Stanford Medical School',
      location: 'Orthopedics Department',
      rating: 4.9,
      imageUrl: 'https://images.unsplash.com/photo-1594824835047-89def89c2d3d?w=400',
      description: 'Specializes in joint replacement and sports medicine.'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredDoctors = doctors.filter(doctor =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddDoctor = (newDoctor) => {
    const doctor = {
      ...newDoctor,
      id: Date.now().toString()
    };
    setDoctors([...doctors, doctor]);
    setIsDialogOpen(false);
    toast.success('Doctor added successfully');
  };

  const handleEditDoctor = (updatedDoctor) => {
    if (editingDoctor) {
      setDoctors(doctors.map(doc => 
        doc.id === editingDoctor.id 
          ? { ...updatedDoctor, id: editingDoctor.id }
          : doc
      ));
      setEditingDoctor(null);
      setIsDialogOpen(false);
      toast.success('Doctor updated successfully');
    }
  };

  const handleDeleteDoctor = (id) => {
    setDoctors(doctors.filter(doc => doc.id !== id));
    toast.success('Doctor removed successfully');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Doctors</h1>
          <p className="text-gray-600">Manage hospital doctors and staff</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingDoctor(null)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Doctor
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editingDoctor ? 'Edit Doctor' : 'Add New Doctor'}
              </DialogTitle>
            </DialogHeader>
            <DoctorForm
              doctor={editingDoctor}
              onSubmit={editingDoctor ? handleEditDoctor : handleAddDoctor}
              onCancel={() => setIsDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search doctors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredDoctors.map((doctor) => (
              <div key={doctor.id} className="border rounded-lg p-4 hover:bg-gray-50">
                <div className="flex items-start space-x-4">
                  <img
                    src={doctor.imageUrl}
                    alt={doctor.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-gray-900">{doctor.name}</h3>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setEditingDoctor(doctor);
                            setIsDialogOpen(true);
                          }}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteDoctor(doctor.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Badge variant="secondary">{doctor.specialization}</Badge>
                      </div>
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-2" />
                        {doctor.experience} experience
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        {doctor.location}
                      </div>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 mr-2 text-yellow-500" />
                        {doctor.rating} rating
                      </div>
                    </div>
                    
                    <p className="mt-2 text-sm text-gray-500 line-clamp-2">
                      {doctor.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            
            {filteredDoctors.length === 0 && (
              <div className="col-span-full text-center py-8 text-gray-500">
                No doctors found
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}