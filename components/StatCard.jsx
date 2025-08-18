import { Card, CardContent } from './ui/card';

export function StatCard({ icon: IconComponent, number, label }) {
  return (
    <Card className="text-center p-6">
      <CardContent className="p-0">
        <div className="mx-auto mb-4 p-3 bg-blue-100 rounded-full w-fit">
          <IconComponent className="w-8 h-8 text-blue-600" />
        </div>
        <div className="text-3xl mb-2 text-blue-600">{number}</div>
        <p className="text-gray-600">{label}</p>
      </CardContent>
    </Card>
  );
}