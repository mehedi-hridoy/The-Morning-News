import { useEffect, useState } from "react";
import { NavLink } from "react-router";


const LeftNavbar = () => {
    const [categories,setCategories] = useState([]);

    useEffect(() => {
        let active = true;
        fetch("https://openapi.programming-hero.com/api/news/categories")
        .then(res => res.json())
        .then(data => { if(active) setCategories(data.data.news_category || [])})
        .catch(() => { if(active) setCategories([]) });
        return () => { active = false };
    }, []);
    
    return (
        <div>
            <h2 className='font-semibold mb-3'>All Category({categories.length})</h2>
            <div className="flex flex-col gap-2">
                {
                    categories.map((category )=> (
                        <NavLink to={`/category/${category.category_id}`} className="btn bg-base-100 border-none justify-start" key={category.category_id} >
                            {category.category_name}
                        </NavLink>

                    ))
                }
            </div>
        </div>
    );
};

export default LeftNavbar;