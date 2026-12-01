import Section from './Section'

const skills = ['JavaScript', 'React', 'Tailwind CSS', 'HTML & CSS', 'Git', 'Node.js']

export default function About() {
    return (
        <Section id="about" title="About me">
            <div className="grid gap-10 md:grid-cols-3">
                <div className="space-y-4 text-lg leading-relaxed md:col-span-2">
                    <p>
                        I'm a developer based in Cebu, Philippines. I love building products that are
                        simple to use and pleasant to look at.
                    </p>
                    <p>
                        When I'm not coding, you'll find me learning something new, exploring new tools,
                        or working on side projects.
                    </p>
                </div>

                <div>
                    <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-500">
                        Skills
                    </h3>
                    <ul className="flex flex-wrap gap-2">
                        {skills.map((skill) => (
                        <li
                            key={skill}
                            className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700"
                        >
                            {skill}
                        </li>
                        ))}
                    </ul>
                </div>
            </div>
        </Section>
    )
}