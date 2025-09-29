import React from "react";
import Header from "../components/Header";
import RightNavbar from "../components/layout-component/RightNavbar";
import { Link, useLoaderData } from "react-router";

const NewsDetails = () => {
  const data = useLoaderData();
  const news = data.data[0];
  
  return (
    <div>
      <header>
        <Header></Header>
      </header>
      <main className="w-11/12 mx-auto grid grid-cols-12 gap-5">
        <section className="col-span-12 md:col-span-9">
          <h2 className="font-semibold mb-3">The Morning News</h2>

          <div className="card bg-base-100 shadow-sm overflow-hidden">
            <figure className="px-4 pt-4 md:px-10 md:pt-10">
              <img
                src={news.image_url}
                alt={news?.title || "News cover"}
                className="rounded-xl w-full h-auto object-cover"
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title text-lg md:text-xl">{news?.title}</h2>
              <p className="text-sm md:text-base text-base-content/80 leading-relaxed">
               {news?.details}
              </p>
              <div className="card-actions pt-2">
                <Link to={`/category/${news?.category_id || news?.category}`}  className="btn btn-primary btn-sm md:btn-md">Back to Category</Link>
              </div>
            </div>
          </div>
        </section>
        <aside className="hidden md:block col-span-3">
          <RightNavbar></RightNavbar>
        </aside>
      </main>
    </div>
  );
};

export default NewsDetails;
