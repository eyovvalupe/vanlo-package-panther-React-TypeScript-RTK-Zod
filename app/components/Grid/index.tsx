import type { ReactNode, CSSProperties } from "react"

import './Grid.scss'

type GridProps = {
  cols?: number
  gap?: string | number
  children: ReactNode
  className?: string
  style?: CSSProperties
}

export default function Grid({
  cols = 2,
  gap = "1rem",
  children,
  className = "",
  style = {},
}: GridProps) {
  return (
    <div
      className={`grid ${className}`}
      style={{
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        gap,
        ...style,
      }}
    >
      {children}
    </div>
  )
}
