import Link from 'next/link';
import { Button } from './ui/button';

export function Navbar() {
    return (
        <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center space-x-2">
                            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                                <span className="text-white font-bold text-lg">B</span>
                            </div>
                            <span className="text-xl font-bold text-gray-900">BrandKit</span>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/brandkit" className="text-gray-600 hover:text-gray-900 transition-colors">
                            BrandKit
                        </Link>
                        <Link href="/pricing" className="text-gray-600 hover:text-gray-900 transition-colors">
                            Pricing
                        </Link>
                        <Link href="/about" className="text-gray-600 hover:text-gray-900 transition-colors">
                            About
                        </Link>
                    </div>

                    <div className="flex items-center space-x-4">
                        <Button variant="outline">Sign In</Button>
                        <Button>Get Started</Button>
                    </div>
                </div>
            </div>
        </nav>
    );
}