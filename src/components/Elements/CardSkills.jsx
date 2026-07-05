export default function CardSkills(props) {
    const { skills, skillName, bgColor } = props;
    return (
        <div
            className={`relative mx-auto w-full p-4
                        border-2 border-black dark:border-white
                        ${bgColor || 'bg-white dark:bg-slate-700'}
                        shadow-neo-sm font-black
                        transition-all duration-150 cursor-pointer
                        hover:scale-105 hover:rotate-2 hover:shadow-neo
                        active:scale-100 active:rotate-0 active:shadow-none
                        flex flex-col items-center gap-2`}
        >
            <img className="w-12 h-12 lg:w-16 lg:h-16" src={skills} alt={skillName || "Skill"} />
            {skillName && (
                <span className="text-xs font-mono font-bold text-black dark:text-white uppercase tracking-wider">
                    {skillName}
                </span>
            )}
        </div>
    )
}