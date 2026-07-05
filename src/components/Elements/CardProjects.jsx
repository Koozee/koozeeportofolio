export default function CardProjects(props) {
    const { imgproject, techs, techNames, projectname, projectdesc, bgColor } = props;

    return (
        <div
            className={`mb-10 xl:mb-0 h-full
                        border-4 border-black dark:border-white
                        ${bgColor || 'bg-white dark:bg-slate-700'}
                        shadow-neo
                        transition-all duration-150 cursor-pointer
                        hover:-translate-x-1 hover:-translate-y-1 hover:shadow-neo-lg
                        active:translate-x-0 active:translate-y-0 active:shadow-none`}
        >
            {/* Project image — no rounded corners */}
            <div className="aspect-video w-full overflow-hidden border-b-4 border-black dark:border-white">
                <img
                    className="w-full h-full object-cover object-center"
                    src={imgproject}
                    alt={projectname}
                />
            </div>

            {/* Content area */}
            <div className="flex flex-col">
                {/* Tech stack badges */}
                <div className="flex flex-wrap gap-2 p-4 border-b-2 border-black dark:border-white">
                    {techNames && techNames.map((name, index) => (
                        <span
                            key={index}
                            className="neo-badge"
                        >
                            {name}
                        </span>
                    ))}
                    {/* Fallback: render logo images if no techNames provided */}
                    {!techNames && techs && techs.map((tech, index) => (
                        <span
                            key={index}
                            className="border-2 border-black bg-white px-2 py-1 inline-flex items-center"
                        >
                            <img className="w-6 h-6" src={tech} alt={`tech-${index}`} />
                        </span>
                    ))}
                </div>

                {/* Project name & description */}
                <div className="flex flex-col p-5">
                    <p className="text-black dark:text-white font-black font-mono text-xl mb-3">
                        {projectname}
                    </p>
                    <p className="text-black dark:text-white text-sm leading-relaxed">
                        {projectdesc}
                    </p>
                </div>
            </div>
        </div>
    );
}
