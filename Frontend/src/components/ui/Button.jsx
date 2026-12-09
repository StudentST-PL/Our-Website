export default function Button({
  children,
  type = 'button',
  onClick,
  className = '',
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-full sm:w-auto bg-blue-500 hover:bg-blue-400 text-white font-semibold px-7 py-3.5 rounded-lg border border-blue-400/50 transition-all duration-300 shadow-[0_0_25px_rgba(59,130,246,0.8),0_0_70px_rgba(37,99,235,0.65)] hover:shadow-[0_0_35px_rgba(59,130,246,1),0_0_95px_rgba(37,99,235,0.85)] cursor-pointer ${className}`}
    >
      {children}
    </button>
  )
}