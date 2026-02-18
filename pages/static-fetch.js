import Link from "next/link";
import { useEffect, useState } from "react";

export default function ClientFetchPage() {
    const [posts,setPosts] = useState([]);
    const [loader, setLoader] = useState(false);
    const [errorMessage,setErrorMessage] = useState('');
    
    useEffect(() => {
        const fetchPosts = async () => {
            setLoader(true);
            
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
                const postsData = await response.json();
                setPosts(postsData);
            } catch (err) {
                setErrorMessage(err.message);
            }

            setLoader(false);
        };

        fetchPosts();
    }, []);

    return (

        <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center py-10 gap-4 overflow-x-hidden">
            <div className="w-full max-w-2xl bg-white shadow-lg rounded-lg p-6">
    
                <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
                    Static Fetch
                </h1>

                {
                    loader && (
                        <p className="text-blue-500 text-center font-medium mb-4">
                            Loading...
                        </p>
                    )
                }

                {
                    errorMessage && (
                        <p className="text-red-500 text-center font-medium mb-4">
                            Error: {errorMessage}
                        </p>
                    )
                }

                <div className="space-y-4">
                    {
                        posts.map(post => (
                            <div
                            key={post.id}
                            className="p-4 border rounded-md hover:shadow-md transition duration-200 bg-gray-50"
                            >
                                <Link href={`/posts-ssg/${post.id}`}>
                                    <h2 className="font-semibold text-lg text-gray-700">
                                        {post.title}
                                    </h2>
                                </Link>
                            </div>
                        ))
                    }
                </div>

            </div>

            <Link href={'/'}
            className="px-4 py-3 bg-gray-400 rounded-md">
                    GO TO HOME
            </Link>
        </div>

    );
}
