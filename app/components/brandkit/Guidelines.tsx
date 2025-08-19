import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export function Guidelines() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Brand Guidelines</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="prose max-w-none">
                    <h3 className="text-lg font-medium text-gray-900">Brand Voice & Personality</h3>
                    <p className="text-gray-700">
                        Your brand is modern, eco-friendly, and minimalist. Communicate with clarity and purpose.
                        Use simple, direct language that reflects your commitment to sustainability and clean design.
                    </p>

                    <h3 className="text-lg font-medium text-gray-900 mt-6">Visual Style</h3>
                    <p className="text-gray-700">
                        Embrace whitespace and clean lines. Use high-quality imagery that reflects natural elements
                        and sustainable practices. Maintain consistency in all visual communications.
                    </p>

                    <h3 className="text-lg font-medium text-gray-900 mt-6">Logo Usage</h3>
                    <p className="text-gray-700">
                        Use the primary logo on light backgrounds and the inverted version on dark backgrounds.
                        Maintain clear space around the logo equal to at least half the logo's height.
                    </p>

                    <h3 className="text-lg font-medium text-gray-900 mt-6">Color Application</h3>
                    <p className="text-gray-700">
                        Primary blue should be used for main branding elements and calls to action. Secondary green
                        reinforces your eco-friendly values. Use neutral colors for text and backgrounds to maintain
                        readability and a clean aesthetic.
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}