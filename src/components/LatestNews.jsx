import Marquee from "react-fast-marquee";
import { Link, useMatches } from "react-router";
import { useEffect, useMemo, useState } from "react";


const LatestNews = () => {
    const matches = useMatches();
    // Try to read current category id from route params; fallback to default "01"
    const categoryId = useMemo(() => {
        const m = matches?.find((mm) => mm?.params?.id);
        return m?.params?.id || "01";
    }, [matches]);

    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        let active = true;
        async function run() {
            try {
                setLoading(true);
                const res = await fetch(`https://openapi.programming-hero.com/api/news/category/${categoryId}`);
                const json = await res.json();
                const arr = Array.isArray(json?.data) ? json.data : [];
                if (active) setItems(arr);
            } catch {
                if (active) setItems([]);
            } finally {
                if (active) setLoading(false);
            }
        }
        run();
        return () => { active = false };
    }, [categoryId]);

    const list = items.slice(0, 12);

    return (
        <div className="flex gap-2 items-center bg-base-200">
            <p className="bg-[#D72050] text-base-100 px-3 py-2">Latest</p>
            <Marquee pauseOnHover={true} speed={100} className="space-x-10">
                {loading && (
                    <span className="text-base-content/60">Loading latest headlines…</span>
                )}
                {!loading && list.length === 0 && (
                    <span className="text-base-content/60">No headlines available.</span>
                )}
                {!loading && list.map((n) => (
                    <Link key={n._id} to={`/news/${n._id}`} className="font-semibold">
                        {n.title}
                    </Link>
                ))}
            </Marquee>
        </div>
    );
};

export default LatestNews;