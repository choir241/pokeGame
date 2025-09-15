import { type TDiceValue } from "../App";

export default function RollDiceButton({
  setDice1Value,
  setDice2Value,
  gamePiecePosition,
  setGamePiecePosition,
}: {
  setDice1Value: (e: TDiceValue) => void;
  setDice2Value: (e: TDiceValue) => void;
  gamePiecePosition: number;
  setGamePiecePosition: (e: number) => void;
}) {
  function randomlyRollDice(min = 1, max = 6) {
    return Math.round(Math.random() * (max - min) + min) as TDiceValue;
  }

  function rollDice() {
    const rollDice1Value = randomlyRollDice();
    const rollDice2Value = randomlyRollDice();
    setDice1Value(rollDice1Value);
    setDice2Value(rollDice2Value);

    const updatedGamePiecePosition =
      gamePiecePosition + rollDice1Value + rollDice2Value;
    if (updatedGamePiecePosition >= 54) {
      setGamePiecePosition(0);
    } else {
      setGamePiecePosition(updatedGamePiecePosition);
    }
  }

  return <button onClick={() => rollDice()}>Roll Dice</button>;
}
