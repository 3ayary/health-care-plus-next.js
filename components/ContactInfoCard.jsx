import { Card, CardContent } from './ui/card';

export function ContactInfoCard({ icon: IconComponent, title, content }) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start">
          <IconComponent className="w-6 h-6 text-blue-600 mr-4 mt-1 flex-shrink-0" />
          <div>
            <h3 className="mb-2">{title}</h3>
            <div className="text-gray-600" dangerouslySetInnerHTML={{ __html: content }} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}