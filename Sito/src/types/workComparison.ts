import type { WorkCategoryId } from './works'

export interface WorkComparison {
  id: string
  category: WorkCategoryId
  title: string
  paragraphs: readonly string[]
  beforeAlt: string
  afterAlt: string
  beforeSrc: string
  afterSrc: string
  width: number
  height: number
}

export interface WorkComparisonSliderProps {
  comparison: WorkComparison
}
