import MoonDiceGame from './components/MoonDiceGame'
import { GameStage } from '@/components/game'

const MOON_DICE_RULES = [
  '双方轮流摇六颗骰子，按博饼规则判定奖项并对比。',
  '每轮双方各摇一次，比较本轮奖项高低。',
  '奖项对应不同金额，累计总分更高者更旺。',
]

export default function MoonDicePage() {
  return (
    <GameStage
      gameId="moon-dice"
      title="月饼骰子"
      rules={MOON_DICE_RULES}
      contentClassName="items-center pt-3 sm:pt-5"
    >
      <MoonDiceGame />
    </GameStage>
  )
}
