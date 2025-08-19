"use client";
import { useState } from "react";

export default function AiChat() {
    const [prompt, setPrompt] = useState("");
    const [image, setImage] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!prompt.trim()) {
            setError("Please enter a prompt");
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const res = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt }),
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
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold text-center mb-8">AI Image Generator</h1>

            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                <div className="flex gap-2 mb-4">
                    <input
                        type="text"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Describe the image you want to generate..."
                        className="flex-1 border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        disabled={loading}
                    />
                    <button
                        onClick={handleGenerate}
                        disabled={loading}
                        className={`px-6 py-3 rounded-lg font-medium transition-colors ${loading
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-blue-600 hover:bg-blue-700 text-white'
                            }`}
                    >
                        {loading ? "Generating..." : "Generate Image"}
                    </button>
                </div>

                {error && (
                    <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
                        {error}
                    </div>
                )}

                {image && (
                    <div className="mt-6">
                        <h3 className="text-lg font-semibold mb-2">Generated Image:</h3>
                        <div className="border rounded-lg overflow-hidden">
                            <img
                                src={image}
                                alt="Generated"
                                className="w-full h-auto max-h-[70vh] object-contain"
                            />
                        </div>
                        <div className="mt-2 text-sm text-gray-600">
                            Prompt: {prompt}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}