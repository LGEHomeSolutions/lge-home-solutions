import type { WorkCategoryId } from './works'

export interface WorkComparison {
  id: string
  category: WorkCategoryId
  title: string
  description: string
  beforeAlt: string
  afterAlt: string
  beforeSrc: string
  afterSrc: string
}

export interface WorkComparisonSliderProps {
  comparison: WorkComparison
}
