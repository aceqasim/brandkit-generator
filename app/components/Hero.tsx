import { Button } from './ui/button';

export function Hero() {
    return (
        <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                            Create Your <span className="text-blue-600">Perfect Brand</span> in Minutes
                        </h1>
                        <p className="mt-6 text-lg text-gray-600 max-w-lg">
                            Build a consistent brand identity with our all-in-one brand kit generator.
                            Upload your logo, generate color palettes, and create typography guidelines.
                        </p>
                        <div className="mt-8 flex flex-col sm:flex-row gap-4">
                            <Button size="lg">Create Your Brand Kit</Button>
                            <Button variant="outline" size="lg">View Demo</Button>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="bg-gray-200 rounded-2xl aspect-video flex items-center justify-center">
                            <span className="text-gray-500">Brand Kit Preview</span>
                        </div>
                        <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-4">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-medium">Brand Consistency</p>
                                    <p className="text-sm text-gray-500">Keep your brand aligned</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}