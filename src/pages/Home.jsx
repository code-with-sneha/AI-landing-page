import React, { useState, useEffect } from 'react'
import axios from 'axios'

const Home = () => {
    const [idea, setIdea] = useState('');
    const [category, setCategory] = useState('Blog');
    const [result, setResult] = useState('');
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState('');

    const handleGenerate = async () => {
         setToast('Generating landing page...');
        setLoading(true);
        setResult('');
        try {
            const response = await axios.post('https://openrouter.ai/api/v1/chat/completions', {
                model: "openai/gpt-3.5-turbo",
                messages: [
                    {
                        role: "user",
                        content: `Write a clean and responsive HTML landing page for a ${category} product called '${idea}'.
                        The page should include:
                        -A bold heading the change color center text
                        -A short subheading description
                        -Three feature cards
                        -A call-to-action button
                        Use pain HTML and Tailwind CSS. Return ONLY valid HTML.`,
                    },
                ],
            },
            {
                headers: {
                    Authorization: `Bearer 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`,
                    'Content-Type' : 'application/json',
                    'HTTP-Referer': 'http://localhost:5173',
                }
            }
        )
            setResult(response.data.choices[0].message.content);
        } catch (error) {
            setToast('Failed to generate landing page!');
        }
        setLoading(false);
    }

    const copyCode = () => {
        navigator.clipboard.writeText(result);
        setToast('Code copied to clipboard!');
    }

    useEffect(() => {
        if (toast) {
            const timer = setTimeout(() => setToast(''), 2000);
            return () => clearTimeout(timer);
        }
    }, [toast]);

    return (
        <div>
            {/* Toast Notification */}
            {toast && (
                <div className="fixed top-2 left-1/2 transform -translate-x-1/2 z-50 bg-green-700 text-white px-6 py-3 rounded-lg shadow-lg">
                    {toast} 
                </div>
            )}
            <div className='m-h-screen bg-[#F6F5FF] px-4 py-10 font-sans'>
                <div className='max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-6 '>
                    <h1 className='text-3xl font-bold text-center text-purple-700 mb-6'>AI Landing Page Generator</h1>
                    <input type="text" className='w-full border p-3 border-gray-300 rounded-lg mb-4' placeholder='Enter your product idea (e.g: Travel, Shopping)'
                        value={idea} onChange={(e) => setIdea(e.target.value)} />
                    <select className='w-full p-3 border-gray-300 rounded-lg mb-4'
                        value={category} onChange={(e) => setCategory(e.target.value)}>
                        <option value="Blog">Blog</option>
                        <option value="Ad Copy">Ad Copy</option>
                        <option value="Instagram Reel">Instagram Reel</option>
                    </select>
                    <button className='w-full bg-purple-700 text-white font-bold py-3 rounded-lg hover:bg-purple-800' onClick={handleGenerate}>{loading ? 'Generating...' : 'Generate Landing Page'}</button>
                    {result && (
                        <div className='mt-10'>
                            <h2 className='text-xl font-bold mb-3'>Live Preview</h2>
                            <div className='border p-5 rounded-lg mb-2' dangerouslySetInnerHTML={{__html:result}}/>
                            <div className='mt-6'>
                                <h3 className='text-lg font-semibold mb-2'>HTML Code: </h3>
                                <button className='bg-gray-700 text-white font-bold py-3 rounded-lg hover:bg-gray-800 px-4' onClick={copyCode}>Copy Code</button>
                                <pre className='bg-black text-white p-4 text-sm rounded-lg overflow-x-auto mt-6'>{result}</pre>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Home