import Link from 'next/link';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function DoctorCard({id, name, specialty, description, imgUrl, showBookButton = false, index = 0 }) {
  const doctorId = id; 

  return (
    <Card className="h-full hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="text-center mb-4">
          <ImageWithFallback
            src={imgUrl}
            alt={name}
            className="w-32 h-32 object-cover rounded-full mx-auto mb-4"
          />
          <h3 className="text-xl font-bold text-gray-800 mb-2">{name}</h3>
          <Badge variant="secondary" className="mb-3">{specialty}</Badge>
          <p className="text-gray-600">{description}</p>
        </div>
        
        {showBookButton && (
          <div className="flex flex-col gap-2">
            <Link href={`/doctors/${doctorId}`}>
              <Button variant="outline" className="w-full">
                View Profile
              </Button>
            </Link>
            <Link href={`/doctors/${doctorId}/book`}>
              <Button className="w-full">
                Book Appointment
              </Button>
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  );
}