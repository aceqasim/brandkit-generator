export function HowItWorks() {
    const steps = [
        {
            title: 'Upload Your Logo',
            description: 'Start by uploading your logo or creating one with our simple tools.',
            step: '1'
        },
        {
            title: 'Customize Your Brand',
            description: 'Adjust colors, fonts, and other brand elements to match your vision.',
            step: '2'
        },
        {
            title: 'Export & Share',
            description: 'Download your brand kit and share it with your team and stakeholders.',
            step: '3'
        }
    ];

    return (
        <section id="how-it-works" className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">How It Works</h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Create your professional brand kit in just three simple steps.
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {steps.map((step, index) => (
                        <div key={index} className="flex flex-col items-center text-center">
                            <div className="relative">
                                <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl font-bold">
                                    {step.step}
                                </div>
                                {index < steps.length - 1 && (
                                    <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gray-300 transform -translate-y-1/2"></div>
                                )}
                            </div>
                            <h3 className="mt-6 text-xl font-semibold text-gray-900">{step.title}</h3>
                            <p className="mt-3 text-gray-600">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}