import { createContext, useContext } from 'react'

export type SlideMeta = {
  sectionNum: string
  sectionTitle: string
  page: number
  total: number
}

export const SlideMetaContext = createContext<SlideMeta>({ sectionNum: '', sectionTitle: '', page: 1, total: 12 })
export const useSlideMeta = () => useContext(SlideMetaContext)
