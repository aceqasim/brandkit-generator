"use client";
import { useState } from "react";

export  function PromptForm() {
    // States for brand kit generation
    const [brandPrompt, setBrandPrompt] = useState('');
    const [brandKit, setBrandKit] = useState<any>(null);
    const [isBrandLoading, setIsBrandLoading] = useState(false);

    // States for image generation
    const [image, setImage] = useState<string | null>(null);
    const [isImageLoading, setIsImageLoading] = useState(false);

    // Shared error state
    const [error, setError] = useState<string | null>(null);

    // Handle brand kit generation
    const handleBrandKitSubmit = async () => {
        if (!brandPrompt.trim()) return;

        setIsBrandLoading(true);
        setBrandKit(null);
        setImage(null); // Clear previous image
        setError(null);

        try {
            const res = await fetch('/api/gemini', {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt: brandPrompt }),
            });

            const data = await res.json();

            if (data.error) throw new Error(data.error);
            setBrandKit(data);

            // After getting brand kit, automatically generate image using logo description
            if (data.Logo?.Description) {
                handleImageGenerate(data.Logo.Description);
            }
        } catch (err) {
            console.error(err);
            setError('Error: Could not fetch brand kit. Please try again.');
        } finally {
            setIsBrandLoading(false);
        }
    };

    // Handle image generation using logo description from brand kit
    const handleImageGenerate = async (logoDescription: string) => {
        setIsImageLoading(true);
        setError(null);

        try {
            const res = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt: logoDescription }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Failed to generate image");
            }

            if (data?.image) {
                setImage(data.image);
            } else {
                setError("No image received from server");
            }
        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : "Failed to generate image");
        } finally {
            setIsImageLoading(false);
        }
    };

    // Reusable components from original PromptForm
    const ColorSwatch = ({ color, label }: { color: string; label: string }) => (
        <div className="mb-2 flex items-center gap-2">
            <div
                className="w-10 h-10 rounded-md border-2 border-gray-200 shadow-sm"
                style={{ backgroundColor: color }}
            ></div>
            <div>
                <div className="text-sm font-medium text-gray-700">{label}</div>
                <div className="text-xs text-gray-500 font-mono">{color}</div>
            </div>
        </div>
    );

    const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
        <div className="bg-white rounded-xl p-6 mb-5 shadow-sm border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b-2 border-gray-200">
                {title}
            </h3>
            {children}
        </div>
    );

    return (
        <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
            <div className="bg-white rounded-xl p-8 mb-10 shadow-md border border-gray-200">
                <h1 className="text-3xl font-bold text-blue-900 mb-3">Brand Kit Generator</h1>
                <p className="text-gray-600 mb-8">
                    Describe your brand and we'll generate a complete brand kit with logo concept.
                </p>

                <div>
                    <textarea
                        value={brandPrompt}
                        onChange={(e) => setBrandPrompt(e.target.value)}
                        placeholder="A modern eco-friendly coffee shop with a minimalist vibe..."
                        disabled={isBrandLoading}
                        className="w-full text-black min-h-[120px] p-4 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none resize-none disabled:bg-gray-100"
                    />
                    <div className="mt-6 text-right">
                        <button
                            onClick={handleBrandKitSubmit}
                            disabled={!brandPrompt.trim() || isBrandLoading}
                            className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-blue-700 transition-all shadow-sm"
                        >
                            {isBrandLoading ? 'Generating Brand Kit...' : 'Generate Brand Kit'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Loading State */}
            {(isBrandLoading || isImageLoading) && (
                <div className="text-center py-16 bg-white rounded-xl shadow-sm">
                    <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600 text-lg">
                        {isBrandLoading ? 'Generating your brand kit...' : 'Creating your logo...'}
                    </p>
                </div>
            )}

            {/* Error Display */}
            {error && (
                <div className="mb-8 p-4 bg-red-100 text-red-700 rounded-lg">
                    {error}
                </div>
            )}

            {/* Brand Kit and Generated Image Display */}
            {brandKit && (
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Your Brand Kit</h2>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Brand Kit Section */}
                        <div>
                            {/* Brand Names */}
                            <Section title="Brand Names">
                                <div className="flex flex-wrap gap-3">
                                    {brandKit.BrandName.map((name: string, index: number) => (
                                        <div key={index} className="px-4 py-2 bg-blue-50 text-blue-800 font-medium rounded-lg border-2 border-blue-200">
                                            {name}
                                        </div>
                                    ))}
                                </div>
                            </Section>

                            {/* Brand Slogan */}
                            <Section title="Brand Slogan">
                                <div className="text-2xl font-semibold text-gray-800 italic text-center p-5 bg-gray-50 rounded-lg border border-gray-200">
                                    "{brandKit.BrandSlogan}"
                                </div>
                            </Section>

                            {/* Mission Statement */}
                            <Section title="Mission Statement">
                                <p className="text-gray-700 leading-relaxed p-4 bg-gray-50 rounded-lg border border-gray-200">
                                    {brandKit.MissionStatement}
                                </p>
                            </Section>

                            {/* Color Scheme */}
                            <Section title="Color Scheme">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <h4 className="text-base font-semibold text-gray-700 mb-3">Primary Colors</h4>
                                        {brandKit.ColorScheme.Primary.map((color: string, index: number) => (
                                            <ColorSwatch key={index} color={color} label={`Primary ${index + 1}`} />
                                        ))}
                                    </div>
                                    <div>
                                        <h4 className="text-base font-semibold text-gray-700 mb-3">Secondary Colors</h4>
                                        {brandKit.ColorScheme.Secondary.map((color: string, index: number) => (
                                            <ColorSwatch key={index} color={color} label={`Secondary ${index + 1}`} />
                                        ))}
                                    </div>
                                    <div>
                                        <h4 className="text-base font-semibold text-gray-700 mb-3">Button Colors</h4>
                                        {brandKit.ColorScheme.ButtonColors.map((color: string, index: number) => (
                                            <ColorSwatch key={index} color={color} label={`Button ${index + 1}`} />
                                        ))}
                                    </div>
                                </div>
                            </Section>
                        </div>

                        {/* Right Column - Logo Concept and Generated Image */}
                        <div>
                            {/* Logo Concept */}
                            <Section title="Logo Concept">
                                <div className="mb-5">
                                    <h4 className="text-base font-semibold text-gray-700 mb-2">Description</h4>
                                    <p className="text-gray-600 leading-relaxed p-3 bg-gray-50 rounded-md">
                                        {brandKit.Logo.Description}
                                    </p>
                                </div>
                                <div className="mb-5">
                                    <h4 className="text-base font-semibold text-gray-700 mb-2">Tone</h4>
                                    <p className="text-gray-600 italic">
                                        {brandKit.Logo.Tone}
                                    </p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-700 mb-2">Logo Colors</h4>
                                        {brandKit.Logo.PrimaryLogoColors.map((color: string, index: number) => (
                                            <ColorSwatch key={index} color={color} label={`Logo ${index + 1}`} />
                                        ))}
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-700 mb-2">Recommended Fonts</h4>
                                        {brandKit.Logo.Fonts.map((font: string, index: number) => (
                                            <div key={index} className="px-3 py-2 bg-gray-100 rounded-md mb-2 text-sm text-gray-700">
                                                {font}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </Section>

                            {/* Generated Image */}
                            {image && (
                                <Section title="Generated Logo">
                                    <div className="border rounded-lg overflow-hidden">
                                        <img
                                            src={image}
                                            alt="Generated Logo"
                                            className="w-full h-auto max-h-[60vh] object-contain"
                                        />
                                    </div>
                                    <div className="mt-3 text-sm text-gray-600">
                                        Based on: {brandKit.Logo.Description}
                                    </div>
                                </Section>
                            )}
                        </div>
                    </div>

                    {/* Additional Brand Kit Sections */}
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Typography */}
                        <Section title="Typography">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
                                    <h4 className="text-base font-semibold text-gray-700 mb-3">Heading Font</h4>
                                    <div className="text-2xl font-bold text-gray-800 mb-2">
                                        {brandKit.Typography.HeadingFont}
                                    </div>
                                    <p className="text-sm text-gray-600">Sample Heading Text</p>
                                </div>
                                <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
                                    <h4 className="text-base font-semibold text-gray-700 mb-3">Body Font</h4>
                                    <div className="text-xl font-medium text-gray-800 mb-2">
                                        {brandKit.Typography.BodyFont}
                                    </div>
                                    <p className="text-sm text-gray-600">Sample body text content</p>
                                </div>
                            </div>
                        </Section>

                        {/* Tone & Voice */}
                        <Section title="Tone & Voice">
                            <div className="mb-4">
                                <h4 className="text-base font-semibold text-gray-700 mb-2">Description</h4>
                                <p className="text-gray-600 p-3 bg-gray-50 rounded-md">
                                    {brandKit.ToneVoice.Description}
                                </p>
                            </div>
                            <div>
                                <h4 className="text-base font-semibold text-gray-700 mb-2">Emoji Usage</h4>
                                <p className="text-gray-600 p-3 bg-gray-50 rounded-md">
                                    {brandKit.ToneVoice.EmojiUsage}
                                </p>
                            </div>
                        </Section>
                    </div>

                    {/* Social Media Assets */}
                    <Section title="Social Media Assets">
                        <div className="mb-5">
                            <h4 className="text-base font-semibold text-gray-700 mb-2">Bio</h4>
                            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200 text-blue-900">
                                {brandKit.SocialMediaAssets.Bio}
                            </div>
                        </div>
                        <div>
                            <h4 className="text-base font-semibold text-gray-700 mb-2">About Section</h4>
                            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-gray-700 leading-relaxed">
                                {brandKit.SocialMediaAssets.AboutMe}
                            </div>
                        </div>
                    </Section>
                </div>
            )}
        </div>
    );
}