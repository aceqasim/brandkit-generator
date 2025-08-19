import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export function TypographySection() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Typography</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-8">
                    <div>
                        <h3 className="text-lg font-medium text-gray-700 mb-2">Heading Font: Inter Bold</h3>
                        <h1 className="text-4xl font-bold text-gray-900">The Quick Brown Fox</h1>
                        <p className="text-gray-500 mt-2">Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz</p>
                        <p className="text-gray-500 mt-1">0 1 2 3 4 5 6 7 8 9</p>
                    </div>

                    <div>
                        <h3 className="text-lg font-medium text-gray-700 mb-2">Body Font: Inter Regular</h3>
                        <p className="text-gray-700">
                            The quick brown fox jumps over the lazy dog. This pangram contains all letters of the English alphabet,
                            making it perfect for testing typography and readability. Your brand&apos;s body text should be clear,
                            legible, and consistent across all platforms.
                        </p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}