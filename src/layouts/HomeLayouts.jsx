import { Outlet } from "react-router";
import Header from "../components/Header";
import LatestNews from "../components/LatestNews";
import LeftNavbar from "../components/layout-component/LeftNavbar";
import RightNavbar from "../components/layout-component/RightNavbar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const HomeLayouts = () => {
    return (
        <div>
            <header>
                <Header></Header>
                <section className="w-11/12 mx-auto">
                    <LatestNews></LatestNews>
                </section>
               
            </header>

            <nav className="w-11/12 mx-auto py-3"><Navbar></Navbar></nav>

            <main className="w-11/12 mx-auto pt-5 grid md:grid-cols-12 gap-3">
                <aside className="left hidden md:block col-span-3">
                    <LeftNavbar></LeftNavbar>
                </aside>
                <section className="col-span-12 md:col-span-6"><Outlet></Outlet></section>
                <aside className="hidden md:block col-span-3"><RightNavbar></RightNavbar></aside>
            </main>
            <Footer />
        </div>
    );
};

export default HomeLayouts;