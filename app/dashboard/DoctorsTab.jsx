import { useState, useEffect } from 'react';
import { Plus, Search, Edit, Trash2, User } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { DoctorForm } from './DoctorForm';
import { toast } from 'sonner';
import { getDoctors, addDoctor, updateDoctor, deleteDoctor } from "@/lib/services/doctorService";

export function DoctorsTab() {
  const [doctors, setDoctors] = useState([]);

  const fetchDoctors = async () => {
    try {
      const data = await getDoctors();
      setDoctors(data);
    } catch (err) {
      console.error("Fetch error:", err.message);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const [searchTerm, setSearchTerm] = useState('');
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredDoctors = doctors.filter(doctor =>
    doctor.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialty?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Add doctor from Supabase
const handleAddDoctor = async (newDoctor) => {
  const doctor = await addDoctor(newDoctor); // بيرجع object من Supabase فيه id حقيقي
  setDoctors([...doctors, doctor]);
  setIsDialogOpen(false);
  toast.success("Doctor added successfully");
};


  // ✅ Update doctor from Supabase
const handleEditDoctor = async (updatedDoctor) => {
  const doctor = await updateDoctor(updatedDoctor.id, updatedDoctor);
  setDoctors(doctors.map(d => d.id === doctor.id ? doctor : d));
  setEditingDoctor(null);
  setIsDialogOpen(false);
  toast.success("Doctor updated successfully");
};


// ✅ Delete doctor from Supabase
const handleDeleteDoctor = async (id) => {
  try {
    await deleteDoctor(id);
    setDoctors(doctors.filter(doc => doc.id !== id));
    toast.success("Doctor removed successfully");
  } catch (err) {
    console.error("Delete error:", err.message);
    toast.error("Failed to delete doctor");
  }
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
                    src={doctor.imgUrl}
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
                        <Badge variant="secondary">{doctor.specialty}</Badge>
                      </div>
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-2" />
                        {doctor.experience} experience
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
