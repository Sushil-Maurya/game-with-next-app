import React from "react"
import { useTheme } from "./ThemeProvider"

type Props = {
  id: number
  num: number
  isFlipped: boolean
  isMatched: boolean
  onClick: () => void
  isWin?: boolean
}

const GridItem = ({ id, num, isFlipped, isMatched, onClick, isWin }: Props) => {
  const { theme } = useTheme()
  return (
    <div
      key={id}
      onClick={onClick}
      style={{
        backgroundColor: theme === "dark" ? "bg-gray-800" : "bg-gray-300",
      }}
      className={`aspect-square flex items-center justify-center text-xl font-bold rounded-lg ${
        isWin ? "transition-all duration-300 " : ""
      } cursor-pointer  select-none ${
        isFlipped
          ? "bg-blue-400 text-black"
          : theme === "dark"
          ? "bg-gray-800 text-transparent hover:bg-gray-700"
          : "bg-gray-300 text-transparent hover:bg-gray-400"
      } ${isMatched ? "pointer-events-none opacity-50 bg-green-400" : ""}`}
    >
      {num}
    </div>
  )
}

export default GridItem
