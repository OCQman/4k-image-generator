import React, { useState, useCallback } from 'react';
import { generate4KImage } from '../services/geminiService';
import Spinner from './Spinner';

const ImageGenerator: React.FC = () => {
    const [keyword, setKeyword] = useState<string>('');
    const [lastGeneratedKeyword, setLastGeneratedKeyword] = useState<string>('');
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        if (!keyword.trim() || isLoading) {
            return;
        }
        
        setIsLoading(true);
        setError(null);
        setGeneratedImage(null);
        setLastGeneratedKeyword(keyword);

        try {
            const imageUrl = await generate4KImage(keyword);
            setGeneratedImage(imageUrl);
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("An unexpected error occurred.");
            }
        } finally {
            setIsLoading(false);
        }
    }, [keyword, isLoading]);

    return (
        <div className="w-full max-w-4xl p-6 md:p-8 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl shadow-2xl shadow-indigo-900/50">
            <form onSubmit={handleGenerate} className="flex flex-col sm:flex-row gap-4 mb-6">
                <label htmlFor="keyword-input" className="sr-only">
                    Enter a keyword to generate a 4K image
                </label>
                <input
                    id="keyword-input"
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="Enter one keyword (e.g., galaxy, castle, forest)"
                    className="flex-grow w-full px-4 py-3 bg-gray-900/70 border-2 border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300"
                    disabled={isLoading}
                    aria-label="Image keyword"
                />
                <button
                    type="submit"
                    disabled={isLoading || !keyword.trim()}
                    className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-bold rounded-lg shadow-lg hover:shadow-indigo-500/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none transition-all duration-300 transform hover:scale-105"
                >
                    {isLoading ? 'Generating...' : 'Generate'}
                </button>
            </form>

            <div role="status" className="w-full aspect-video bg-gray-900/70 border-2 border-dashed border-gray-600 rounded-lg flex items-center justify-center overflow-hidden">
                {isLoading && (
                    <div className="text-center">
                        <Spinner />
                        <p className="text-gray-400 mt-4">Conjuring your masterpiece... please wait.</p>
                    </div>
                )}
                {error && (
                    <div className="text-center text-red-400 p-4">
                        <p className="font-bold">Generation Failed</p>
                        <p className="text-sm">{error}</p>
                    </div>
                )}
                {!isLoading && !error && generatedImage && (
                    <img src={generatedImage} alt={`AI generated image for: ${lastGeneratedKeyword}`} className="w-full h-full object-contain" />
                )}
                {!isLoading && !error && !generatedImage && (
                    <div className="text-center text-gray-500">
                        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <p className="mt-2">Your 4K image will appear here</p>
                    </div>
                )}
            </div>
            
            {generatedImage && !isLoading && (
                <div className="mt-6 text-center">
                    <a
                        href={generatedImage}
                        download={`${lastGeneratedKeyword.replace(/\s+/g, '_')}_4k.png`}
                        className="inline-block px-8 py-3 bg-green-600 text-white font-bold rounded-lg shadow-lg hover:shadow-green-500/50 transition-all duration-300 transform hover:scale-105"
                    >
                        Download Image
                    </a>
                </div>
            )}
        </div>
    );
};

export default ImageGenerator;