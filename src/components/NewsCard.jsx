import React from "react";
import { FiShare2, FiBookmark, FiEye } from "react-icons/fi";
import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";
import { Link } from "react-router";

const Stars = ({ value = 0 }) => {
    const full = Math.floor(value);
    const hasHalf = value - full >= 0.5;
    const empty = 5 - full - (hasHalf ? 1 : 0);
    return (
        <span className="inline-flex items-center text-amber-500">
            {Array.from({ length: full }).map((_, i) => (
                <FaStar key={`f-${i}`} />
            ))}
            {hasHalf && <FaStarHalfAlt />}
            {Array.from({ length: empty }).map((_, i) => (
                <FaRegStar key={`e-${i}`} />
            ))}
        </span>
    );
};

const NewsCard = ({ news }) => {
    if (!news) return null;
    const {
        _id,
        title = "",
        details = "",
        image_url,
        thumbnail_url,
        img,
        author = {},
        rating = {},
        total_view = 0,
    } = news;

    const cover = image_url || thumbnail_url || img;

    return (
        <article className="card bg-base-100 border border-base-200 shadow-sm rounded-xl overflow-hidden">
            {/* Header */}
            <div className="px-5 pt-5 pb-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <img
                        src={author?.img || "https://i.pravatar.cc/56"}
                        alt={author?.name || "Author"}
                        className="h-9 w-9 rounded-full object-cover border border-base-300"
                    />
                    <div className="leading-tight">
                        <p className="font-semibold text-base-content/90">
                            {author?.name || "Unknown Author"}
                        </p>
                        {author?.published_date && (
                            <p className="text-xs text-base-content/60">
                                {String(author.published_date).split(" ")[0]}
                            </p>
                        )}
                    </div>
                </div>
                <div className="flex items-center gap-2 text-base-content/70">
                    <button className="btn btn-ghost btn-sm btn-circle" aria-label="Bookmark">
                        <FiBookmark className="text-lg" />
                    </button>
                    <button className="btn btn-ghost btn-sm btn-circle" aria-label="Share">
                        <FiShare2 className="text-lg" />
                    </button>
                </div>
            </div>

            {/* Title */}
            <h2 className="px-5 text-lg md:text-xl font-extrabold leading-snug text-base-content">
                {title}
            </h2>

            {/* Cover Image */}
            {cover && (
                <div className="px-5 pt-4">
                    <img src={cover} alt={title} className="w-full rounded-xl object-cover" />
                </div>
            )}

            {/* Details */}
            <div className="px-5 pt-4 pb-2">
                <p className="text-sm md:text-base text-base-content/70">{details}</p>
                <Link to={`/news/${news._id}`} className="mt-2 text-primary font-semibold hover:underline">
                    Read More
                </Link>
            </div>

            {/* Footer */}
            <div className="px-5 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Stars value={Number(rating?.number) || 0} />
                    <span className="text-sm font-medium text-base-content/80">
                        {(Number(rating?.number) || 0).toFixed(1)}
                    </span>
                </div>
                <div className="flex items-center gap-2 text-base-content/70">
                    <FiEye />
                    <span className="text-sm">{total_view}</span>
                </div>
            </div>
        </article>
    );
};

export default NewsCard;