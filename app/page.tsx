"use client"

import type React from "react"

import { useState, useEffect, useCallback, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

// Simple SVG icon components
const Trophy = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
    />
  </svg>
)

const Clock = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
)

const Footprints = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
)

const RotateCcw = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
    />
  </svg>
)

const Grid3x3 = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM14 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"
    />
  </svg>
)

const Search = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
)

const Star = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
)

const Zap = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
)

const ChevronUp = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
  </svg>
)

const ChevronDown = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
)

const ChevronLeft = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
)

const ChevronRight = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
)

type Cell = "wall" | "path" | "start" | "end"
type Position = { row: number; col: number }

function generateMaze(level: number): Cell[][] {
  // Progressieve grootte: level 1-100 = 7x7, 101-500 = 9x9, 501-1000 = 11x11, etc.
  const baseSize = 7
  let size = baseSize

  if (level <= 100) {
    size = 7 + Math.floor(level / 20) * 2
  } else if (level <= 500) {
    size = 11 + Math.floor((level - 100) / 100) * 2
  } else if (level <= 2000) {
    size = 17 + Math.floor((level - 500) / 300) * 2
  } else {
    size = 25 + Math.floor((level - 2000) / 1000) * 2
  }

  size = Math.min(Math.max(size, 7), 35) // Min 7x7, Max 35x35

  const maze: Cell[][] = Array(size)
    .fill(null)
    .map(() => Array(size).fill("wall"))

  // Recursive backtracking met seed voor consistentie
  const directions = [
    [0, 2],
    [2, 0],
    [0, -2],
    [-2, 0],
  ]

  // Simpele seeded random gebaseerd op level
  let seed = level
  function seededRandom() {
    seed = (seed * 9301 + 49297) % 233280
    return seed / 233280
  }

  function carve(row: number, col: number) {
    maze[row][col] = "path"

    const shuffled = [...directions].sort(() => seededRandom() - 0.5)

    for (const [dRow, dCol] of shuffled) {
      const newRow = row + dRow
      const newCol = col + dCol

      if (newRow >= 0 && newRow < size && newCol >= 0 && newCol < size && maze[newRow][newCol] === "wall") {
        maze[row + dRow / 2][col + dCol / 2] = "path"
        carve(newRow, newCol)
      }
    }
  }

  carve(1, 1)
  maze[1][1] = "start"
  maze[size - 2][size - 2] = "end"

  // Moeilijkheidsgraad: minder extra paden voor hogere levels (moeilijker)
  const extraPathsChance = Math.max(0.3 - (level / 10000) * 0.2, 0.1)
  const pathsToAdd = Math.floor(size * extraPathsChance)

  for (let i = 0; i < pathsToAdd; i++) {
    const row = Math.floor(seededRandom() * (size - 2)) + 1
    const col = Math.floor(seededRandom() * (size - 2)) + 1
    if (maze[row][col] === "wall") {
      maze[row][col] = "path"
    }
  }

  return maze
}

const MAX_LEVELS = 10000

function getDifficultyInfo(level: number) {
  let name = ""
  let color = ""

  if (level <= 100) {
    name = "Gemakkelijk"
    color = "text-green-500"
  } else if (level <= 500) {
    name = "Gemiddeld"
    color = "text-yellow-500"
  } else if (level <= 2000) {
    name = "Moeilijk"
    color = "text-orange-500"
  } else {
    name = "Zwaar"
    color = "text-red-500"
  }

  return { name, color }
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`
}

function getCellColor(rowIndex: number, colIndex: number, playerPos: Position, currentMaze: Cell[][]) {
  if (rowIndex === playerPos.row && colIndex === playerPos.col) {
    return "bg-blue-500"
  } else if (currentMaze[rowIndex][colIndex] === "start") {
    return "bg-green-500"
  } else if (currentMaze[rowIndex][colIndex] === "end") {
    return "bg-red-500"
  } else if (currentMaze[rowIndex][colIndex] === "wall") {
    return "bg-gray-800"
  } else {
    return "bg-gray-200 dark:bg-gray-900"
  }
}

export default function MazeGame() {
  const [currentLevel, setCurrentLevel] = useState(1)
  const [currentMaze, setCurrentMaze] = useState<Cell[][] | null>(null)
  const [playerPos, setPlayerPos] = useState<Position>({ row: 1, col: 1 })
  const [moves, setMoves] = useState(0)
  const [time, setTime] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasWon, setHasWon] = useState(false)
  const [showLevelSelector, setShowLevelSelector] = useState(false)
  const [searchLevel, setSearchLevel] = useState("")
  const [highestLevel, setHighestLevel] = useState(1)
  const [bestTimes, setBestTimes] = useState<{ [key: number]: number }>({})
  const [bestMoves, setBestMoves] = useState<{ [key: number]: number }>({})
  const [currentPage, setCurrentPage] = useState(0)
  const totalPages = Math.ceil(MAX_LEVELS / 100)
  const mazeContainerRef = useRef<HTMLDivElement>(null)
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("maze-game-progress")
    if (saved) {
      try {
        const data = JSON.parse(saved)
        setHighestLevel(data.highestLevel || 1)
        setBestTimes(data.bestTimes || {})
        setBestMoves(data.bestMoves || {})
      } catch (e) {
        console.error("Failed to load progress", e)
      }
    }
  }, [])

  const saveProgress = useCallback(() => {
    const data = {
      highestLevel,
      bestTimes,
      bestMoves,
    }
    localStorage.setItem("maze-game-progress", JSON.stringify(data))
  }, [highestLevel, bestTimes, bestMoves])

  useEffect(() => {
    saveProgress()
  }, [saveProgress])

  useEffect(() => {
    setCurrentMaze(generateMaze(currentLevel))
  }, [currentLevel])

  // Start positie vinden
  useEffect(() => {
    if (currentMaze) {
      const startPos = findPosition("start")
      if (startPos) {
        setPlayerPos(startPos)
      }
    }
  }, [currentMaze])

  // Timer
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying && !hasWon) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isPlaying, hasWon])

  useEffect(() => {
    if (hasWon && currentLevel < MAX_LEVELS) {
      const timer = setTimeout(() => {
        nextLevel()
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [hasWon, currentLevel])

  useEffect(() => {
    if (mazeContainerRef.current && currentMaze) {
      const container = mazeContainerRef.current
      const cellSizePixels = currentMaze.length > 15 ? 24 : currentMaze.length > 11 ? 32 : 40

      const playerCenterX = playerPos.col * cellSizePixels + cellSizePixels / 2
      const playerCenterY = playerPos.row * cellSizePixels + cellSizePixels / 2

      const containerWidth = container.clientWidth
      const containerHeight = container.clientHeight

      const scrollX = playerCenterX - containerWidth / 2
      const scrollY = playerCenterY - containerHeight / 2

      container.scrollTo({
        left: scrollX,
        top: scrollY,
        behavior: "smooth",
      })
    }
  }, [playerPos, currentMaze])

  const findPosition = (cellType: Cell): Position | null => {
    if (!currentMaze) return null
    for (let row = 0; row < currentMaze.length; row++) {
      for (let col = 0; col < currentMaze[row].length; col++) {
        if (currentMaze[row][col] === cellType) {
          return { row, col }
        }
      }
    }
    return null
  }

  const movePlayer = useCallback(
    (direction: "up" | "down" | "left" | "right") => {
      if (hasWon || !currentMaze) return

      if (!isPlaying) {
        setIsPlaying(true)
      }

      let newRow = playerPos.row
      let newCol = playerPos.col

      switch (direction) {
        case "up":
          newRow--
          break
        case "down":
          newRow++
          break
        case "left":
          newCol--
          break
        case "right":
          newCol++
          break
      }

      if (newRow >= 0 && newRow < currentMaze.length && newCol >= 0 && newCol < currentMaze[0].length) {
        const cell = currentMaze[newRow][newCol]
        if (cell !== "wall") {
          setPlayerPos({ row: newRow, col: newCol })
          setMoves((prev) => prev + 1)

          if (cell === "end") {
            setHasWon(true)
            setIsPlaying(false)

            if (currentLevel >= highestLevel) {
              setHighestLevel(currentLevel + 1)
            }

            if (!bestTimes[currentLevel] || time < bestTimes[currentLevel]) {
              setBestTimes((prev) => ({ ...prev, [currentLevel]: time }))
            }

            if (!bestMoves[currentLevel] || moves + 1 < bestMoves[currentLevel]) {
              setBestMoves((prev) => ({ ...prev, [currentLevel]: moves + 1 }))
            }
          }
        }
      }
    },
    [playerPos, currentMaze, hasWon, isPlaying, currentLevel, highestLevel, time, moves, bestTimes, bestMoves],
  )

  // Toetsenbord besturing
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowUp":
        case "w":
        case "W":
          e.preventDefault()
          movePlayer("up")
          break
        case "ArrowDown":
        case "s":
        case "S":
          e.preventDefault()
          movePlayer("down")
          break
        case "ArrowLeft":
        case "a":
        case "A":
          e.preventDefault()
          movePlayer("left")
          break
        case "ArrowRight":
        case "d":
        case "D":
          e.preventDefault()
          movePlayer("right")
          break
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [movePlayer])

  const resetLevel = () => {
    const startPos = findPosition("start")
    if (startPos) {
      setPlayerPos(startPos)
    }
    setMoves(0)
    setTime(0)
    setIsPlaying(false)
    setHasWon(false)
  }

  const nextLevel = () => {
    if (currentLevel < MAX_LEVELS) {
      setCurrentLevel((prev) => prev + 1)
      setMoves(0)
      setTime(0)
      setIsPlaying(false)
      setHasWon(false)
    }
  }

  const selectLevel = (level: number) => {
    if (level >= 1 && level <= MAX_LEVELS) {
      setCurrentLevel(level)
      setMoves(0)
      setTime(0)
      setIsPlaying(false)
      setHasWon(false)
      setShowLevelSelector(false)
    }
  }

  const handleSearchLevel = () => {
    const level = Number.parseInt(searchLevel, 10)
    if (!isNaN(level)) {
      selectLevel(level)
    }
  }

  const startLevel = currentPage * 100 + 1
  const endLevel = Math.min((currentPage + 1) * 100, MAX_LEVELS)
  const levelsToShow = Array.from({ length: endLevel - startLevel + 1 }, (_, i) => startLevel + i)

  useEffect(() => {
    // Detecteer of het een mobiel apparaat is
    const checkMobile = () => {
      setIsMobile("ontouchstart" in window || navigator.maxTouchPoints > 0)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0]
    touchStartRef.current = { x: touch.clientX, y: touch.clientY }
  }, [])

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (!touchStartRef.current) return

      const touch = e.changedTouches[0]
      const deltaX = touch.clientX - touchStartRef.current.x
      const deltaY = touch.clientY - touchStartRef.current.y

      const minSwipeDistance = 30

      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        if (Math.abs(deltaX) > minSwipeDistance) {
          movePlayer(deltaX > 0 ? "right" : "left")
        }
      } else {
        if (Math.abs(deltaY) > minSwipeDistance) {
          movePlayer(deltaY > 0 ? "down" : "up")
        }
      }

      touchStartRef.current = null
    },
    [movePlayer],
  )

  if (showLevelSelector) {
    const difficulty = getDifficultyInfo(currentLevel)

    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-500 to-purple-600">
        <Card className="max-w-4xl w-full">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Grid3x3 className="w-6 h-6" />
                Selecteer Level
              </span>
              <Button variant="outline" onClick={() => setShowLevelSelector(false)}>
                Terug
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                type="number"
                min="1"
                max={MAX_LEVELS}
                placeholder={`Zoek level (1-${MAX_LEVELS.toLocaleString()})`}
                value={searchLevel}
                onChange={(e) => setSearchLevel(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearchLevel()}
              />
              <Button onClick={handleSearchLevel}>
                <Search className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span>
                Hoogste level bereikt: <strong className="text-green-600">{highestLevel}</strong>
              </span>
              <span className={difficulty.color}>
                Moeilijkheid: <strong>{difficulty.name}</strong>
              </span>
            </div>

            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                onClick={() => setCurrentPage((prev) => Math.max(0, prev - 1))}
                disabled={currentPage === 0}
              >
                Vorige
              </Button>
              <span className="text-sm">
                Pagina {currentPage + 1} / {Math.ceil(MAX_LEVELS / 100)}
              </span>
              <Button
                variant="outline"
                onClick={() => setCurrentPage((prev) => Math.min(Math.ceil(MAX_LEVELS / 100) - 1, prev + 1))}
                disabled={currentPage >= Math.ceil(MAX_LEVELS / 100) - 1}
              >
                Volgende
              </Button>
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 max-h-96 overflow-y-auto">
              {levelsToShow.map((level) => {
                const hasBestScore = bestTimes[level] || bestMoves[level]
                const isLocked = false

                return (
                  <Button
                    key={level}
                    variant={currentLevel === level ? "default" : "outline"}
                    onClick={() => selectLevel(level)}
                    className="w-full aspect-square relative"
                    disabled={isLocked}
                  >
                    {level}
                    {hasBestScore && (
                      <Star className="w-3 h-3 absolute top-1 right-1 text-yellow-500 fill-yellow-500" />
                    )}
                  </Button>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!currentMaze) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600">
        <div className="text-white text-xl">Laden...</div>
      </div>
    )
  }

  const difficulty = getDifficultyInfo(currentLevel)
  const cellSize = currentMaze.length > 15 ? "w-6 h-6" : currentMaze.length > 11 ? "w-8 h-8" : "w-10 h-10"

  return (
    <div className="min-h-screen flex items-center justify-center p-2 sm:p-4 bg-gradient-to-br from-indigo-500 to-purple-600">
      <div className="w-full max-w-4xl space-y-2 sm:space-y-4">
        {/* Header Stats */}
        <Card>
          <CardContent className="pt-4 sm:pt-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4">
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />
                <div className="text-xs sm:text-sm">
                  <div className="font-semibold">Level {currentLevel}</div>
                  <div className="text-xs text-muted-foreground hidden sm:block">van {MAX_LEVELS.toLocaleString()}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Zap className={`w-4 h-4 sm:w-5 sm:h-5 ${difficulty.color}`} />
                <div className="text-xs sm:text-sm">
                  <div className="font-semibold">{difficulty.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {currentMaze.length}x{currentMaze.length}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
                <div className="text-xs sm:text-sm">
                  <div className="font-mono font-semibold">{formatTime(time)}</div>
                  {bestTimes[currentLevel] && (
                    <div className="text-xs text-muted-foreground hidden sm:block">
                      Best: {formatTime(bestTimes[currentLevel])}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Footprints className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                <div className="text-xs sm:text-sm">
                  <div className="font-mono font-semibold">{moves}</div>
                  {bestMoves[currentLevel] && (
                    <div className="text-xs text-muted-foreground hidden sm:block">Best: {bestMoves[currentLevel]}</div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Maze */}
        <Card>
          <CardContent className="pt-4 sm:pt-6">
            <div className="flex flex-col items-center gap-2 sm:gap-4">
              <div
                ref={mazeContainerRef}
                className="inline-grid gap-0.5 p-2 sm:p-4 bg-gray-200 dark:bg-gray-900 rounded-lg overflow-auto max-h-[50vh] sm:max-h-[60vh] max-w-full touch-none"
                style={{
                  gridTemplateColumns: `repeat(${currentMaze[0].length}, minmax(0, 1fr))`,
                }}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                {currentMaze.map((row, rowIndex) =>
                  row.map((_, colIndex) => (
                    <div
                      key={`${rowIndex}-${colIndex}`}
                      className={`${cellSize} rounded transition-all duration-200 ${getCellColor(rowIndex, colIndex, playerPos, currentMaze)}`}
                    />
                  )),
                )}
              </div>

              <div className="text-center text-xs sm:text-sm text-muted-foreground">
                {isMobile ? "Swipe om te bewegen" : "Gebruik pijltjestoetsen of WASD om te bewegen"}
              </div>
            </div>
          </CardContent>
        </Card>

        {isMobile && (
          <Card className="bg-gray-100 dark:bg-gray-900">
            <CardContent className="pt-4 pb-4">
              <div className="flex flex-col items-center gap-2">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-16 h-16 touch-none active:scale-95 transition-transform bg-transparent"
                  onTouchStart={(e) => {
                    e.preventDefault()
                    movePlayer("up")
                  }}
                >
                  <ChevronUp className="w-8 h-8" />
                </Button>
                <div className="flex gap-2">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-16 h-16 touch-none active:scale-95 transition-transform bg-transparent"
                    onTouchStart={(e) => {
                      e.preventDefault()
                      movePlayer("left")
                    }}
                  >
                    <ChevronLeft className="w-8 h-8" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-16 h-16 touch-none active:scale-95 transition-transform bg-transparent"
                    onTouchStart={(e) => {
                      e.preventDefault()
                      movePlayer("down")
                    }}
                  >
                    <ChevronDown className="w-8 h-8" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-16 h-16 touch-none active:scale-95 transition-transform bg-transparent"
                    onTouchStart={(e) => {
                      e.preventDefault()
                      movePlayer("right")
                    }}
                  >
                    <ChevronRight className="w-8 h-8" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Controls */}
        <Card>
          <CardContent className="pt-4 sm:pt-6">
            <div className="flex gap-2 justify-center flex-wrap">
              <Button
                onClick={() => setShowLevelSelector(true)}
                variant="outline"
                className="gap-2 h-12 px-6 text-base"
                size="lg"
              >
                <Grid3x3 className="w-5 h-5" />
                Levels
              </Button>
              <Button
                onClick={resetLevel}
                variant="outline"
                className="gap-2 bg-transparent h-12 px-6 text-base"
                size="lg"
              >
                <RotateCcw className="w-5 h-5" />
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>

        {hasWon && (
          <Card className="border-green-500 bg-green-50 dark:bg-green-950">
            <CardContent className="pt-4 sm:pt-6 text-center space-y-2">
              <p className="text-base sm:text-lg font-semibold text-green-700 dark:text-green-300">
                Level {currentLevel} voltooid!
              </p>
              <p className="text-sm text-green-600 dark:text-green-400">
                {moves} zetten in {formatTime(time)}
                {(bestTimes[currentLevel] === time || bestMoves[currentLevel] === moves) && " - Nieuw record!"}
              </p>
              {currentLevel < MAX_LEVELS && (
                <p className="text-xs text-green-500 dark:text-green-400 animate-pulse">
                  Ga naar level {currentLevel + 1} over 0.5 sec...
                </p>
              )}
            </CardContent>
          </Card>
        )}

        {/* Legend */}
        <Card>
          <CardContent className="pt-4 sm:pt-6">
            <div className="flex gap-2 sm:gap-4 justify-center flex-wrap text-xs sm:text-sm">
              <div className="flex items-center gap-1 sm:gap-2">
                <div className="w-3 h-3 sm:w-4 sm:h-4 bg-blue-500 rounded" />
                <span>Speler</span>
              </div>
              <div className="flex items-center gap-1 sm:gap-2">
                <div className="w-3 h-3 sm:w-4 sm:h-4 bg-green-500 rounded" />
                <span>Start</span>
              </div>
              <div className="flex items-center gap-1 sm:gap-2">
                <div className="w-3 h-3 sm:w-4 sm:h-4 bg-red-500 rounded" />
                <span>Doel</span>
              </div>
              <div className="flex items-center gap-1 sm:gap-2">
                <div className="w-3 h-3 sm:w-4 sm:h-4 bg-gray-800 rounded" />
                <span>Muur</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
