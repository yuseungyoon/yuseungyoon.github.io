export function Youtube({ videoId }: { videoId: string }) {
  const url = `https://www.youtube.com/embed/${videoId}`
  const caption = `Youtube Video - ${url}`

  return (
    <div className="my-6">
      <iframe
        className="aspect-video w-full"
        src={url}
        title={caption}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        aria-label={caption}
      />
    </div>
  )
}
