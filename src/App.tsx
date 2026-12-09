import { MotionConfig } from 'motion/react'
import { urlFlags } from './deck/context'
import { Deck } from './deck/Deck'
import { PrintDeck } from './deck/PrintDeck'

export default function App() {
  return <MotionConfig reducedMotion="user">{urlFlags.print ? <PrintDeck /> : <Deck />}</MotionConfig>
}
