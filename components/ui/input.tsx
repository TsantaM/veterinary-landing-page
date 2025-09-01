export default function Input({placeholder, className} : {placeholder?: string, className?: string}) {
    return (
        <input type="text" placeholder={placeholder && placeholder} className={`p-2.5 bg-[var(--yellow-primary)] text-white placeholder:text-white ${className}`}/>
    )
}