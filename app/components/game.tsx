"use client"
import { useState, useEffect } from "react"
import GridItem from "./GridItem"

export default function MemoryGame() {
  const [gridSize, setGridSize] = useState(4)
  const [cards, setCards] = useState<{ id: number; num: number }[]>([])
  const [flipped, setFlipped] = useState<number[]>([])
  const [matched, setMatched] = useState<number[]>([])
  const [disableClick, setDisableClick] = useState(false)
  const [win, setWin] = useState(false)
  const [errMsg, setErrMsg] = useState("")
  // Generate new cards

  const handleGridSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const size = parseInt(e.target.value)
    if (size >= 2 && size <= 12 && size % 2 === 0) {
      setGridSize(size)
      setErrMsg("")
    } else {
      const msg =
        size % 2 !== 0
          ? "grid size must have even"
          : "Grid size must be between 2 and 12"
      setErrMsg(msg)
      setGridSize(size)
      setCards((prev) => prev)
    }
  }

  const generateCards = (hasReset?: boolean) => {
    const total = gridSize * gridSize
    if (total % 2 !== 0) {
      setErrMsg("Grid must have an even number of cards (2x2, 4x4, etc.)")
      return
    }
    if (!hasReset) {
      const pairsNeeded = Math.floor(total / 2)
      const numbers: number[] = []
      for (let i = 1; i <= pairsNeeded; i++) {
        const num = Math.floor(Math.random() * 100) + 1
        numbers.push(num, num)
      }
      const shuffled = numbers
        .sort(() => Math.random() - 0.5)
        .map((num, index) => ({ id: index, num }))
      setCards(shuffled)
    } else {
      setCards((prev) => prev)
    }
    setFlipped([])
    setMatched([])
    setWin(false)
  }

  useEffect(() => {
    if (gridSize % 2 !== 0) return
    setTimeout(generateCards, 0)
  }, [gridSize])

  const handleFlip = (id: number) => {
    if (disableClick) return
    if (flipped.includes(id) || matched.includes(id)) return

    const newFlipped = [...flipped, id]
    setFlipped(newFlipped)

    if (newFlipped.length === 2) {
      setDisableClick(true)
      const [first, second] = newFlipped.map((i) =>
        cards.find((c) => c.id === i),
      )
      if (first && second && first.num === second.num) {
        setMatched((prev) => [...prev, first.id, second.id])
      }
      setTimeout(() => {
        setFlipped([])
        setDisableClick(false)
      }, 800)
    }
  }

  useEffect(() => {
    if (matched.length === cards.length && cards.length > 0) {
      setTimeout(() => setWin(true), 0)
    }
  }, [matched, cards])

  return (
    <div className="flex flex-col items-center justify-center text-text p-6 w-full h-full">
      <h1 className="text-3xl font-bold mb-6">Memory Game</h1>

      <div className="flex items-center gap-2 mb-4">
        <label htmlFor="gridSize" className="font-bold text-xl">
          Grid Size:
        </label>
        <input
          id="gridSize"
          type="number"
          min="2"
          value={gridSize}
          onChange={handleGridSizeChange}
          style={{
            MozAppearance: "textfield", // Firefox
            WebkitAppearance: "none", // Safari/Chrome (usually done via CSS)
            appearance: "textfield",
          }}
          className="w-20 border-1 border-gray-300 rounded-md text-center px-1 py-1 text-xl"
        />
      </div>

      {errMsg && (
        <h4 className="mt-4 text-4xl font-bold text-red-800 animate-bounce">
          {errMsg}
        </h4>
      )}
      <div
        className={`grid gap-2 mb-6`}
        style={{
          gridTemplateColumns: `repeat(${
            gridSize % 2 === 0 ? gridSize : gridSize - 1
          }, minmax(0, 1fr))`,
          width: `min(${gridSize * 5}rem, 100%)`,
        }}
      >
        {cards.map((card) => {
          const isFlipped =
            flipped.includes(card.id) || matched.includes(card.id)
          return (
            <GridItem
              key={card.id}
              id={card.id}
              num={card.num}
              isFlipped={isFlipped}
              isMatched={matched.includes(card.id)}
              isWin={win}
              onClick={() => handleFlip(card.id)}
            />
          )
        })}
      </div>
      {win && (
        <div className="mt-4 text-4xl font-bold text-green-600 animate-bounce">
          🎉 You Won the Game!
        </div>
      )}
      <button
        onClick={() => generateCards(!win)}
        className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-md font-semibold"
      >
        {win ? "Play Again" : "Reset Game"}
      </button>
    </div>
  )
}
