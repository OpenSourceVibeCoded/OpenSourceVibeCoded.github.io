type AvatarProps = {
  login: string
  src?: string | null
  size?: number
}

function initialsOf(login: string) {
  const parts = login.replace(/[-_.]/g, " ").trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[1][0]).toUpperCase()
}

function hueOf(login: string) {
  let hash = 0
  for (let i = 0; i < login.length; i += 1) {
    hash = (hash * 31 + login.charCodeAt(i)) % 360
  }
  return hash
}

export function Avatar({ login, src, size = 44 }: AvatarProps) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className="avatar"
        src={src}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        referrerPolicy="no-referrer"
      />
    )
  }

  return (
    <span
      className="avatar avatar-fallback"
      aria-hidden="true"
      style={
        {
          width: size,
          height: size,
          fontSize: Math.max(12, Math.round(size * 0.32)),
          "--hue": String(hueOf(login)),
        } as React.CSSProperties
      }
    >
      {initialsOf(login)}
    </span>
  )
}
