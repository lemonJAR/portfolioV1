export default function Section({ id, title, children }) {
return (
    <section id={id} className="mx-auto max-w-5xl scroll-mt-20 px-6 py-20">
        <h2 className="mb-10 text-3xl font-bold tracking-tight text-slate-900">{title}</h2>
        {children}
    </section>
)
}