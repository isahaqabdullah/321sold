import React, { useState } from 'react'

const ERROR_IMG_SRC =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg=='

export function ImageWithFallback(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  const [didError, setDidError] = useState(false)

  const handleError = () => {
    setDidError(true)
  }

  const { src, alt, style, className, ...rest } = props

  return didError ? (
    <span className="relative block size-full overflow-hidden" style={style}>
      <span className={`flex size-full items-center justify-center bg-gray-100 text-center align-middle ${className ?? ''}`}>
        <img src={ERROR_IMG_SRC} alt="Error loading image" {...rest} data-original-url={src} />
      </span>
      <BrandWatermark />
    </span>
  ) : (
    <span className="relative block size-full overflow-hidden" style={style}>
      <img src={src} alt={alt} className={className} {...rest} onError={handleError} />
      <BrandWatermark />
    </span>
  )
}

function BrandWatermark() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-2 left-2 z-10 max-w-[calc(100%-1rem)] text-[0.5rem] font-medium uppercase leading-none tracking-[0.12em] text-white/85 drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)] sm:text-[0.625rem]"
      data-brand-watermark
    >
      321SOLD
    </span>
  )
}
