import { useLoaderData } from "react-router";
import NewsCard from "../components/NewsCard";

const CategoryNews = () => {
    const loader = useLoaderData();
    const news = Array.isArray(loader?.data) ? loader.data : [];

    return (
        <div>
            <h2 className="font-semibold mb-3">The Morning News Home</h2>
            <p className="text-gray-400 text-sm">{news.length} news found on this category</p>
            <div className="space-y-6">
                {news.map((singleNews) => (
                    <NewsCard key={singleNews._id} news={singleNews} />
                ))}
            </div>
        </div>
    );
};

export default CategoryNews;