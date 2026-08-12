function SectionHeading({ eyebrow, title, intro, align = 'left', className = '' }) {
  return (
    <div className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#641B2C]">{eyebrow}</p>
      )}
      <h2 className="font-display text-3xl text-stone-900 sm:text-4xl lg:text-[2.75rem] leading-tight">
        {title}
      </h2>
      {intro && <p className="mt-4 text-base leading-7 text-stone-600">{intro}</p>}
    </div>
  )
}

export default SectionHeading
