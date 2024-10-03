'use client';

export const Navbar = () => {
    return (
        <div className="fixed w-[50%] h-20 flex flex-row items-center justify-between bg-graphite-light/30 backdrop-blur-lg z-10 left-1/2 -translate-x-1/2 top-10 rounded-3xl p-8 border-[1px] border-slate-800 drop-shadow-xl">
            <h1 className="ml-2 text-white">Dunhão.dev</h1>

            <ul className="flex flex-row items-center w-[50%] justify-around">
                <li className="text-white">About</li>
                <li className="text-white">Experience</li>
                <li className="text-white">Contact</li>
            </ul>
        </div>
    )
}
