"use client"

import React, { useMemo, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

export interface GalleryPhotoItem {
  name: string
  localPath?: string
  cloudinaryUrl: string
  caption: string
  tag: string
  isCover?: boolean
  isVIP?: boolean
  width?: number
  height?: number
}

interface PhotoGalleryProps {
  photos: GalleryPhotoItem[]
  filterTags: string[]
  initialCount?: number
  eyebrow?: string
  heading?: string
  description?: string
}

export default function PhotoGallery({
  photos,
  filterTags,
  initialCount = 12,
  eyebrow = "Visual Documentation",
  heading = "Event Photo Gallery",
  description,
}: PhotoGalleryProps) {
  const [activeFilter, setActiveFilter] = useState("All Photos")
  const [showAll, setShowAll] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [fallbackIds, setFallbackIds] = useState<Record<string, boolean>>({})
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({})

  const uniquePhotos = useMemo(() => {
    const seen = new Set<string>()
    return photos.filter((photo) => {
      const key = (photo.cloudinaryUrl || photo.localPath || photo.name).trim()
      if (!key || seen.has(key)) return false
      seen.add(key)
      return true
    })
  }, [photos])

  const filteredPhotos = useMemo(() => {
    const byTag =
      activeFilter === "All Photos"
        ? uniquePhotos
        : uniquePhotos.filter((p) => p.tag === activeFilter)
    return byTag.filter((p) => !failedIds[p.name])
  }, [uniquePhotos, activeFilter, failedIds])

  const visiblePhotos = showAll ? filteredPhotos : filteredPhotos.slice(0, initialCount)
  const remainingCount = Math.max(filteredPhotos.length - visiblePhotos.length, 0)
  const currentLightboxPhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null

  const getSrc = (photo: GalleryPhotoItem) =>
    fallbackIds[photo.name] && photo.localPath ? photo.localPath : photo.cloudinaryUrl

  const handleImageError = (photo: GalleryPhotoItem) => {
    if (!fallbackIds[photo.name] && photo.localPath) {
      setFallbackIds((prev) => ({ ...prev, [photo.name]: true }))
    } else {
      setFailedIds((prev) => ({ ...prev, [photo.name]: true }))
    }
  }

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (lightboxIndex !== null && filteredPhotos.length > 0) {
      setLightboxIndex((prev) => (prev! > 0 ? prev! - 1 : filteredPhotos.length - 1))
    }
  }

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (lightboxIndex !== null && filteredPhotos.length > 0) {
      setLightboxIndex((prev) => (prev! < filteredPhotos.length - 1 ? prev! + 1 : 0))
    }
  }

  return (
    <section className="py-16 bg-[#f3ede0]/70 border-t border-[#00521a]/10">
      <div className="home-shell max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#00521a] block mb-2">
            {eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#173421] font-medium">
            {heading} ({uniquePhotos.length} Photos)
          </h2>
          {description && (
            <p className="mt-3 text-sm sm:text-base text-[#173421]/75">{description}</p>
          )}

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {filterTags.map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  setActiveFilter(tag)
                  setShowAll(false)
                  setLightboxIndex(null)
                }}
                className={`text-xs font-semibold px-4 py-2 rounded-full transition-all ${
                  activeFilter === tag
                    ? "bg-[#00521a] text-white shadow-md scale-105"
                    : "bg-white text-[#173421]/80 hover:bg-[#00521a]/10 border border-[#00521a]/15"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePhotos.map((photo, index) => (
            <button
              key={photo.name}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#ede8db] shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-[#00521a]/15 text-left"
              aria-label={`View photo: ${photo.caption}`}
            >
              <Image
                src={getSrc(photo)}
                alt={photo.caption}
                fill
                loading="lazy"
                onError={() => handleImageError(photo)}
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-end">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#f6ce40] text-[#142118] self-start mb-1.5">
                  {photo.tag}
                </span>
                <p className="text-xs text-white line-clamp-2 leading-relaxed font-medium">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

        {filteredPhotos.length > initialCount && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-full bg-[#173421] hover:bg-[#00521a] text-[#faf7f0] px-7 py-3 text-xs font-bold uppercase tracking-wider shadow-md transition-colors"
            >
              {showAll
                ? "Show fewer photos"
                : `Show all ${filteredPhotos.length} photos (+${remainingCount} more)`}
            </button>
          </div>
        )}

        <div className="mt-5 text-center text-xs text-[#173421]/65">
          Showing {visiblePhotos.length} of {filteredPhotos.length} event photographs · Click any photo to expand in lightbox
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && currentLightboxPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
            aria-label="Close photo preview"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50 hidden sm:block"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50 hidden sm:block"
            aria-label="Next photo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            className="relative max-w-4xl max-h-[85vh] w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full aspect-[4/3] max-h-[70vh] rounded-2xl overflow-hidden bg-black shadow-2xl">
              <Image
                src={getSrc(currentLightboxPhoto)}
                alt={currentLightboxPhoto.caption}
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="mt-4 text-center text-white px-4 max-w-2xl">
              <span className="text-xs uppercase font-bold tracking-wider text-[#f6ce40] block mb-1">
                {currentLightboxPhoto.tag} · Photo {lightboxIndex + 1} of {filteredPhotos.length}
              </span>
              <p className="text-sm text-white/90">{currentLightboxPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
