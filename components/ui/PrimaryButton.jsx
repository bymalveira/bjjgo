

export default function PrimaryButton({ children, ...props }) {
    return (
        <button
            className="py-4 cursor-pointer bg-secundary text-white font-semibold px-6 rounded-3xl hover:bg-yellow-600 transition-colors duration-300 ease-in-out"
            {...props}
        >
            {children}
        </button>
    );
}