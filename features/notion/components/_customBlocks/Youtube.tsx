export function Youtube({ videoId }: { videoId: string }) {
  const url = `https://www.youtube.com/embed/${videoId}`
  const caption = `Youtube Video - ${url}`

  return (
    <div>
      <iframe
        src={url}
        title={caption}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        aria-label={caption}
      />
    </div>
  )
}
