export default function AppLogoIcon(
    props: React.SVGProps<SVGSVGElement>,
) {
    return (
        <svg
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <path
                d="M18 20C18 14 23 10 32 10C41 10 46 14 46 20V38C46 46 40 52 32 52C24 52 18 46 18 38V20Z"
                fill="currentColor"
            />

            <circle
                cx="25"
                cy="28"
                r="2"
                fill="white"
            />

            <circle
                cx="39"
                cy="28"
                r="2"
                fill="white"
            />

            <path
                d="M27 38C29 40 35 40 37 38"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
            />

            <path
                d="M18 18L10 10"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
            />

            <path
                d="M46 18L54 10"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
            />
        </svg>
    );
}