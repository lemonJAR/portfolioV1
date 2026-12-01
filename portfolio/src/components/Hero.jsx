export default function Hero() {
    return (
        <section className="mx-auto flex min-h-[80vh] max-w-5xl flex-col justify-center px-6 py-20">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-indigo-600">
                Hello, I'm
            </p>
            <h1 className="text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
                Your Name
            </h1>
            <p className="mt-4 text-2xl font-medium text-slate-500 sm:text-3xl">
                I build fast, accessible web experiences.
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">
                I'm a front-end developer who enjoys turning ideas into clean, responsive interfaces
                using React and Tailwind CSS.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
                <a
                    href="#projects"
                    className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                >
                    View my work    
                </a>
                <a
                    href="#contact"
                    className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:border-indigo-600 hover:text-indigo-600"
                >
                    Get in touch
                </a>
            </div>
        </section>
    )
}