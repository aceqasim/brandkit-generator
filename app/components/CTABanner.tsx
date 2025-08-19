import { Button } from './ui/button';

export function CTABanner() {
    return (
        <section className="py-16 bg-blue-600">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white">Start your brand journey today!</h2>
                <p className="mt-4 text-xl text-blue-100 max-w-2xl mx-auto">
                    Join thousands of businesses creating consistent, professional brand identities with BrandKit.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                    <Button size="lg" variant="secondary">Create Free Account</Button>
                    <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">Schedule a Demo</Button>
                </div>
            </div>
        </section>
    );
}