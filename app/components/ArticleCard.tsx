import Image from "next/image";
import Link from "next/link";

interface ArticleCardProps {
  id: number;
  title: string;
  short_description: string;
  prompt: string;
  image_url: string;
  created_at: string;
}

export default function ArticleCard({ 
  id,
  title, 
  short_description, 
  prompt, 
  image_url, 
  created_at 
}: ArticleCardProps) {
  return (
    <Link href={`/article/${id}`} className="block h-full">
      <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group h-full w-full bg-gray-200">
        {/* Content Section - Top */}
        <div className="absolute z-10 p-10">
          {/* Prompt Tag */}
          <div className="mb-4">
            <span className="bg-black text-white px-4 py-2 rounded-lg text-sm font-semibold">
              {prompt}
            </span>
          </div>
          
          {/* Short Description */}
          <div>
            <p className="text-white text-base leading-relaxed font-medium line-clamp-3">
              {short_description}
            </p>
          </div>
        </div>
        
        {/* Background Image - Bottom */}
        <div className="relative h-full w-full">
          <img src={image_url} alt={title} className="object-cover transition-transform duration-300 relative w-full h-full" />
          
        </div>
      </div>
    </Link>
  );
}
