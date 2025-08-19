'use client';

import { useState } from "react";
import { PromptForm } from "../components/brandkit/PromptForm";
import { BrandPreview } from "../components/brandkit/BrandPreview";
import { ColorPalette } from "../components/brandkit/ColorPalette";
import { TypographySection } from "../components/brandkit/TypographySection";
import { Guidelines } from "../components/brandkit/Guidelines";
import { Button } from "../components/ui/button";

export default function BrandKitPage() {
    const [isGenerated, setIsGenerated] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleGenerate = async (prompt: string) => {
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setIsGenerated(true);
        }, 1500);
    };

    const handleExport = () => {
        // Placeholder for export functionality
        alert('Export functionality will be implemented soon!');
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Brand Kit Generator</h1>
                    <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
                        Create a complete brand identity in seconds. Just describe your brand and let AI do the rest.
                    </p>
                </div>

                {/* Prompt Form */}
                <div className="mb-16">
                    <PromptForm onSubmit={handleGenerate} isLoading={isLoading} />
                </div>

                {/* Results Section */}
                {isGenerated && (
                    <div className="space-y-10">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <BrandPreview />
                            <ColorPalette />
                        </div>

                        <TypographySection />
                        <Guidelines />

                        <div className="flex justify-center mt-12">
                            <Button size="lg" onClick={handleExport}>
                                Download Brand Kit (PDF/ZIP)
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}