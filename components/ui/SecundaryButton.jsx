export default function SecundaryButton({ children, ...props }) {
    return (
        <button
            className="cursor-pointer bg-white/50 backdrop-blur-sm border-solid border-2 border-white/50 text-white font-semibold py-2 px-4 transition-colors duration-300 ease-in-out hover:text-amber-300 hover:border-amber-300"
            {...props}
        >
            {children}
        </button>
    );
}