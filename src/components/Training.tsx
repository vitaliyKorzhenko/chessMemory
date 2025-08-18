import { useState, useEffect, useCallback } from 'react'
import { Chessboard } from 'react-chessboard'
import { TrainingProps, ChessPosition, TrainingData, ChessPiece } from '../types'

const Training: React.FC<TrainingProps> = ({ onFinish, onShowResult }) => {
  const [timeLeft, setTimeLeft] = useState(10)
  const [isMemorizing, setIsMemorizing] = useState(true)
  const [originalPosition, setOriginalPosition] = useState<ChessPosition>({ fen: '', pieces: [] })
  const [userPosition, setUserPosition] = useState<ChessPosition>({ fen: '', pieces: [] })
  const [startTime, setStartTime] = useState<number>(Date.now())

  // Convert pieces array to FEN notation
  const convertPiecesToFEN = (pieces: ChessPiece[]): string => {
    const board = Array(8).fill(null).map(() => Array(8).fill(''))
    
    pieces.forEach(piece => {
      const file = piece.square.charCodeAt(0) - 97
      const rank = 8 - parseInt(piece.square[1])
      const symbol = piece.color === 'w' ? piece.type.toUpperCase() : piece.type.toLowerCase()
      board[rank][file] = symbol
    })
    
    let fen = ''
    for (let rank = 0; rank < 8; rank++) {
      let emptyCount = 0
      for (let file = 0; file < 8; file++) {
        if (board[rank][file] === '') {
          emptyCount++
        } else {
          if (emptyCount > 0) {
            fen += emptyCount
            emptyCount = 0
          }
          fen += board[rank][file]
        }
      }
      if (emptyCount > 0) {
        fen += emptyCount
      }
      if (rank < 7) fen += '/'
    }
    
    return fen + ' w KQkq - 0 1'
  }

  // Generate random chess position
  const generateRandomPosition = useCallback((): ChessPosition => {
    const pieces: ChessPiece[] = []
    const pieceTypes: Array<'k' | 'q' | 'r' | 'b' | 'n' | 'p'> = ['k', 'q', 'r', 'b', 'n', 'p']
    
    const numPieces = Math.floor(Math.random() * 8) + 3 // 3-10 pieces
    const squares = new Set<string>()
    
    while (pieces.length < numPieces) {
      const file = String.fromCharCode(97 + Math.floor(Math.random() * 8)) // a-h
      const rank = Math.floor(Math.random() * 8) + 1 // 1-8
      const square = `${file}${rank}`
      
      if (!squares.has(square)) {
        squares.add(square)
        const piece: ChessPiece = {
          type: pieceTypes[Math.floor(Math.random() * pieceTypes.length)],
          color: Math.random() > 0.5 ? 'w' : 'b',
          square
        }
        pieces.push(piece)
      }
    }
    
    // Convert to FEN
    const fen = convertPiecesToFEN(pieces)
    return { fen, pieces }
  }, [convertPiecesToFEN])

  // Initialize training
  useEffect(() => {
    const position = generateRandomPosition()
    setOriginalPosition(position)
    setStartTime(Date.now())
  }, [generateRandomPosition])

  // Countdown timer
  useEffect(() => {
    if (timeLeft > 0 && isMemorizing) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0 && isMemorizing) {
      setIsMemorizing(false)
      setTimeLeft(10)
    }
  }, [timeLeft, isMemorizing])

  // Handle piece placement
  const onDrop = (sourceSquare: string, targetSquare: string, piece: string) => {
    if (isMemorizing) return false
    
    const pieceType = piece.charAt(1) as ChessPiece['type']
    const pieceColor = piece.charAt(0) === 'w' ? 'w' : 'b'
    
    const newPieces = [...userPosition.pieces]
    const existingIndex = newPieces.findIndex(p => p.square === targetSquare)
    
    if (existingIndex >= 0) {
      newPieces.splice(existingIndex, 1)
    }
    
    newPieces.push({ type: pieceType, color: pieceColor, square: targetSquare })
    const newFen = convertPiecesToFEN(newPieces)
    
    setUserPosition({ fen: newFen, pieces: newPieces })
    return true
  }

  // Check result
  const handleCheckResult = () => {
    const endTime = Date.now()
    const trainingData: TrainingData = {
      originalPosition,
      startTime,
      endTime
    }
    
    // Calculate result data
    let correct = 0
    originalPosition.pieces.forEach(originalPiece => {
      const userPiece = userPosition.pieces.find(p => p.square === originalPiece.square)
      if (userPiece && userPiece.type === originalPiece.type && userPiece.color === originalPiece.color) {
        correct++
      }
    })
    
    const accuracy = Math.round((correct / originalPosition.pieces.length) * 100)
    
    const resultData = {
      userPosition,
      accuracy,
      correctPieces: correct,
      totalPieces: originalPosition.pieces.length,
      timeSpent: endTime - startTime
    }
    
    onFinish(trainingData)
    onShowResult(resultData)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col items-center justify-center p-6">
      <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-8 text-center max-w-4xl w-full border border-white/20">
        <h2 className="text-4xl font-bold text-white mb-6">
          {isMemorizing ? '🧠 Memorize the Position' : '🎯 Recreate the Position'}
        </h2>
        
        {isMemorizing && (
          <div className="mb-8">
            <div className="text-3xl font-bold text-red-400 mb-3 bg-red-500/20 rounded-2xl py-3 px-6 inline-block">
              ⏰ Time: {timeLeft}s
            </div>
            <div className="text-xl text-gray-300">
              Study the position carefully! Focus on piece types, colors, and locations.
            </div>
          </div>
        )}
        
        {!isMemorizing && (
          <div className="mb-8">
            <div className="text-xl text-gray-300 mb-6">
              Drag and drop pieces to recreate the position. You can also remove pieces by dragging them off the board.
            </div>
            
            <button
              onClick={handleCheckResult}
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-4 px-8 rounded-2xl text-xl transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              🎯 Check Result
            </button>
          </div>
        )}
        
        <div className="flex justify-center mb-6">
          <div className="w-96 h-96">
            <Chessboard
              position={isMemorizing ? originalPosition.fen : userPosition.fen}
              onPieceDrop={onDrop}
              boardWidth={384}
              customBoardStyle={{
                borderRadius: '12px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
              }}
              customDarkSquareStyle={{ backgroundColor: '#779556' }}
              customLightSquareStyle={{ backgroundColor: '#edeed1' }}
            />
          </div>
        </div>
        
        <div className="text-lg text-gray-300 bg-white/10 rounded-2xl py-3 px-6 inline-block">
          {isMemorizing 
            ? `📊 ${originalPosition.pieces.length} pieces to remember`
            : `🎯 ${userPosition.pieces.length} pieces placed`
          }
        </div>
      </div>
    </div>
  )
}

export default Training
