export default function ButtonContactHero(props) {
    return (
        <a
            href={props.linkgoto}
            className="flex justify-center items-center
                       border-4 border-black dark:border-white
                       bg-white dark:bg-slate-700
                       p-3 shadow-neo
                       transition-all duration-150 cursor-pointer
                       hover:-translate-x-1 hover:-translate-y-1 hover:shadow-neo-lg
                       active:translate-x-0 active:translate-y-0 active:shadow-none"
            target="_blank"
        >
            <img
                src={props.logo}
                className="w-14 lg:w-18 2xl:w-22 h-auto"
                alt="logocontact"
            />
        </a>
    )
}