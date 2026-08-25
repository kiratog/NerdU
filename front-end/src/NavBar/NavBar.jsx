import { useState, useEffect } from "react"
import {Menu, X} from "lucide-react"

export const NavBar = ({active, setActive}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        async function fetchCategories() {
            setLoading(true);
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL}/api/categories`);
                if (!response.ok) {
                    throw new Error("Failed to fetch video");
                }
                const data = await response.json();
                setCategories(data);
                setActive(null);
            } catch (error) {
                console.error("Failed to fetch categories: ", error);
            }finally{
                setLoading(false);
            }
        }
        fetchCategories();
    },[]);

    if(loading) return <p className="text-white/50 text-sm">Loading…</p>;

    return(
        <>
        <nav className="flex flex-row justify-between px-10 py-8">
            <div className="bg-indigo-500"><h1 className="font-doodle text-5xl text-amber-400 p-3 border border-neutral-950">NerdU</h1></div>
            <button
                onClick={() => setIsOpen(true)}
                aria-label="Open menu"
            >
                <Menu className=" p-1 border border-black  bg-indigo-500" size={30}/>
            </button>
        </nav>
        <aside
            className={`grid-bg flex flex-col fixed top-0 right-0 z-50 h-full w-100 max-w-[80%] px-10 py-13.5 transition-transform duration-300 ease-in-out motion-reduce:transition-none ${
            isOpen ? "translate-x-0" : "translate-x-full"
            }`}
        >
            <div className="flex justify-end items-cente pb-10">
                <button
                    onClick={() => setIsOpen(false)}
                    aria-label="Close menu"
                >
                    <X className=" p-1 border border-black  bg-indigo-500" size={30}/>
                </button>
            </div>
            <div className="flex flex-wrap gap-2 ">
                    <button
                        onClick={() => setActive(null)}
                        className={`text-slate-50 border border-slate-950 text-lg font-medium font-jersey px-2 whitespace-nowrap transition-all ${
                        active === null
                            ? "bg-slate-950"
                            : "bg-indigo-500"
                        }`}
                    >
        surprise-me
    </button>
                {
                    categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActive(cat)}
                            className={` text-slate-50 border border-slate-950 text-lg font-medium font-jersey px-2 whitespace-nowrap transition-all ${active == cat ? "bg-slate-950":"bg-indigo-500"}`}
                        >
                            {cat}
                        </button>
                    ))
                }
            </div>
        </aside>
        </>
    )
}
