import { Card, CardContent } from './ui/card';
import { Avatar } from './ui/avatar';

export function Testimonials() {
    const testimonials = [
        {
            name: 'Alex Johnson',
            role: 'Marketing Director',
            company: 'TechStart Inc.',
            content: 'BrandKit saved us weeks of work. Our brand identity has never been more consistent across all platforms.',
            avatar: 'AJ'
        },
        {
            name: 'Sarah Williams',
            role: 'Freelance Designer',
            company: 'Design Studio',
            content: 'As a designer, I love how easy it is to create professional brand kits for my clients. The color suggestions are spot on!',
            avatar: 'SW'
        },
        {
            name: 'Michael Chen',
            role: 'Startup Founder',
            company: 'InnovateCo',
            content: 'We needed a brand identity quickly for our investor pitch. BrandKit delivered everything we needed in just one afternoon.',
            avatar: 'MC'
        }
    ];

    return (
        <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">What Our Customers Say</h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Join thousands of satisfied customers who have transformed their brand identity.
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <Card key={index} className="h-full">
                            <CardContent className="pt-6">
                                <div className="flex items-center space-x-4">
                                    <Avatar initials={testimonial.avatar} size="lg" />
                                    <div>
                                        <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                                        <p className="text-sm text-gray-600">{testimonial.role}, {testimonial.company}</p>
                                    </div>
                                </div>
                                <p className="mt-6 text-gray-700 italic">&quot;{testimonial.content}&quot;</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}