import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export function BrandPreview() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Logo Preview</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-center justify-center bg-gray-100 rounded-xl aspect-square">
                    <div className="text-center">
                        <div className="w-24 h-24 rounded-lg bg-gradient-to-br from-blue-400 to-purple-500 mx-auto flex items-center justify-center">
                            <span className="text-white text-3xl font-bold">BK</span>
                        </div>
                        <p className="mt-4 text-gray-500">Your AI-generated logo will appear here</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}