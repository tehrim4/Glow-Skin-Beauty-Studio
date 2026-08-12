function Button({ children, variant = 'primary', className = '', ...props }) {
  const variants = {
    primary: 'bg-[#641B2C] text-white hover:bg-[#4f1424] shadow-[0_14px_28px_rgba(100,27,44,0.16)]',
    secondary: 'border border-[#641B2C] bg-white text-[#641B2C] hover:bg-[#f7eef1]',
    dark: 'bg-[#201b1b] text-white hover:bg-[#2a2323]',
    ghost: 'bg-transparent text-[#641B2C] hover:bg-[#f7eef1]',
  }

  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold tracking-[0.02em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#641B2C] focus-visible:ring-offset-2 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  )
}

export default Button
