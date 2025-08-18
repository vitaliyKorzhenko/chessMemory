export interface Progress {
  points: number
  level: number
  streak: number
}

export interface ChessPosition {
  fen: string
  pieces: ChessPiece[]
}

export interface ChessPiece {
  type: 'k' | 'q' | 'r' | 'b' | 'n' | 'p'
  color: 'w' | 'b'
  square: string
}

export interface TrainingData {
  originalPosition: ChessPosition
  startTime: number
  endTime: number
}

export interface ResultData {
  userPosition: ChessPosition
  accuracy: number
  correctPieces: number
  totalPieces: number
  timeSpent: number
}

export interface HomeProps {
  onStartTraining: () => void
  progress: Progress
}

export interface TrainingProps {
  onFinish: (data: TrainingData) => void
  onShowResult: (data: ResultData) => void
}

export interface ResultProps {
  trainingData: TrainingData | null
  resultData: ResultData | null
  onNextLevel: () => void
  onGoHome: () => void
  onUpdateProgress: (progress: Partial<Progress>) => void
}

export interface ProgressBarProps {
  progress: Progress
}
