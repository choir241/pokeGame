import { type TDiceValue } from "../App";

export default function RollDiceButton({
  setDice1Value,
  setDice2Value,
}: {
  setDice1Value: (e: TDiceValue) => void;
  setDice2Value: (e: TDiceValue) => void;
}) {
  function randomlyRollDice(min = 1, max = 6) {
    return Math.round(Math.random() * (max - min) + min) as TDiceValue;
  }

  function rollDice() {
    setDice1Value(randomlyRollDice());
    setDice2Value(randomlyRollDice());
  }

  return <button onClick={() => rollDice()}>Roll Dice</button>;
}
