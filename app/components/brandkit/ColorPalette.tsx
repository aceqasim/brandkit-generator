import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export function ColorPalette() {
    // Dummy colors for now
    const colors = [
        { name: 'Primary', value: '#3B82F6', text: 'text-white' },
        { name: 'Secondary', value: '#10B981', text: 'text-white' },
        { name: 'Accent', value: '#F59E0B', text: 'text-white' },
        { name: 'Neutral', value: '#6B7280', text: 'text-white' },
        { name: 'Light', value: '#F3F4F6', text: 'text-gray-800' },
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Color Palette</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {colors.map((color, index) => (
                        <div key={index} className="flex flex-col items-center">
                            <div
                                className="w-full h-20 rounded-lg shadow-sm"
                                style={{ backgroundColor: color.value }}
                            ></div>
                            <div className="mt-2 text-center">
                                <p className="text-sm font-medium">{color.name}</p>
                                <p className="text-xs text-gray-500">{color.value}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}