export default function SeparatorStar() {
    return (
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden lg:block z-20">
            {/* Neo star marker — bordered square with star */}
            <div className="border-2 border-black dark:border-white
                            bg-[#FFDE4D] p-1.5 shadow-neo-sm
                            animate-spin">
                <svg
                    width={32}
                    height={32}
                    viewBox="0 0 48 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="xMidYMid meet"
                >
                    <path
                        d="M11.65 42L14.9 27.95L4 18.5L18.4 17.25L24 4L29.6 17.25L44 18.5L33.1 27.95L36.35 42L24 34.55L11.65 42Z"
                        fill="#000000"
                    />
                </svg>
            </div>
        </div>
    )
}