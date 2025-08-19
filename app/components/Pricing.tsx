import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export function Pricing() {
    const plans = [
        {
            name: 'Free',
            price: '$0',
            description: 'Perfect for individuals and small projects',
            features: [
                '1 Brand Kit',
                'Basic Color Palette',
                'Typography Suggestions',
                'Export as PDF'
            ],
            cta: 'Get Started',
            popular: false
        },
        {
            name: 'Pro',
            price: '$29',
            period: '/month',
            description: 'For growing businesses and teams',
            features: [
                'Unlimited Brand Kits',
                'Advanced Color Palette',
                'Font Pairing Suggestions',
                'Multiple Export Formats',
                'Brand Guidelines Template',
                'Priority Support'
            ],
            cta: 'Start Free Trial',
            popular: true
        },
        {
            name: 'Enterprise',
            price: 'Custom',
            description: 'For large organizations with specific needs',
            features: [
                'Everything in Pro',
                'Team Collaboration',
                'Custom Brand Templates',
                'API Access',
                'Dedicated Account Manager',
                'Onboarding & Training'
            ],
            cta: 'Contact Sales',
            popular: false
        }
    ];

    return (
        <section id="pricing" className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Simple, Transparent Pricing</h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Choose the plan that works best for your needs. Upgrade or downgrade at any time.
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <Card key={index} className={`h-full flex flex-col ${plan.popular ? 'border-2 border-blue-500 relative' : ''}`}>
                            {plan.popular && (
                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                    <Badge variant="success">Most Popular</Badge>
                                </div>
                            )}
                            <CardHeader className="text-center">
                                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                                <div className="mt-4">
                                    <span className="text-4xl font-bold">{plan.price}</span>
                                    {plan.period && <span className="text-gray-600">{plan.period}</span>}
                                </div>
                                <CardDescription className="mt-2">{plan.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-1 flex flex-col">
                                <ul className="space-y-3 flex-1">
                                    {plan.features.map((feature, featureIndex) => (
                                        <li key={featureIndex} className="flex items-start">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mt-0.5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Button
                                    className={`mt-8 w-full ${plan.popular ? '' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'}`}
                                >
                                    {plan.cta}
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}