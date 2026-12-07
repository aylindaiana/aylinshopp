import { useState } from 'react'
import { Package } from 'lucide-react'

function ProductImage({
  src,
  alt,
  className = '',
  loading = 'lazy'
}) {
  const [failedSrc, setFailedSrc] = useState(null)

  const showImage = src && failedSrc !== src

  return (
    <div
      className={`relative overflow-hidden bg-[#F0E8FA] ${className}`}
    >

      {showImage ? (

        <img
          src={src}
          alt={alt}
          loading={loading}
          onError={() => setFailedSrc(src)}
          className="w-full h-full object-contain"
        />

      ) : (

        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#8966C5]">

          <Package size={50} strokeWidth={1.3} />

          <span className="text-xs">
            Imagen próximamente
          </span>

        </div>

      )}

    </div>
  )
}

export default ProductImage
