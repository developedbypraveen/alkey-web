"use client";

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Image from "next/image";
import Header from "../../components/header";

// TypeScript interface for API article data
interface Article {
  id: number;
  title: string;
  created_at: string;
  prompt: string;
  short_description: string;
  content: string;
  image_url: string;
}

export default function ArticlePage() {
  const params = useParams();
  const router = useRouter();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://alkye-test-422384984803.us-central1.run.app/myapp/list/`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch article');
        }
        
        const articles: Article[] = await response.json();
        const foundArticle = articles.find(article => article.id === parseInt(params.id as string));
        
        if (!foundArticle) {
          throw new Error('Article not found');
        }
        
        setArticle(foundArticle);
      } catch (error) {
        console.error('Error fetching article:', error);
        setError('Failed to load article');
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchArticle();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
          <p className="text-gray-600">Loading article...</p>
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Article Not Found</h1>
          <p className="text-gray-600 mb-6">The article you're looking for doesn't exist.</p>
          <button 
            onClick={() => router.back()}
            className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <Header />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Back Button */}
        <button 
          onClick={() => router.back()}
          className="mb-6 flex items-center text-gray-600 hover:text-black transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Articles
        </button>

        {/* Article Content */}
        <article className="bg-white rounded-3xl overflow-hidden shadow-lg">
          {/* Hero Image */}
          <div className="relative">
            <img src={article.image_url} alt={article.title} className="object-cover relative w-full h-full" />
          </div>

          {/* Article Body */}
          <div className="p-8">
          <div className="mb-4">
                <span className="bg-black text-white px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-sm">
                  {article.prompt}
                </span>
              </div>
              <h1 className="text-black text-3xl font-bold mb-4">
                {article.title}
              </h1>
            <p className="text-black leading-relaxed mb-4">
                {article.short_description}
            </p>
            <div className="prose prose-lg max-w-none">
              <div 
                className="text-gray-800 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            </div>
            
            {/* Article Meta */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                Published on {new Date(article.created_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}
