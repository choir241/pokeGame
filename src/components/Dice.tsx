import Dice1 from "../assets/dice/dice-six-faces-one.png";
import Dice2 from "../assets/dice/dice-six-faces-two.png";
import Dice3 from "../assets/dice/dice-six-faces-three.png";
import Dice4 from "../assets/dice/dice-six-faces-four.png";
import Dice5 from "../assets/dice/dice-six-faces-five.png";
import Dice6 from "../assets/dice/dice-six-faces-six.png";
import RollDiceButton from "./RollDiceButton";
import { type TDiceValue } from "../App";

export default function Dice({
  setDice1Value,
  setDice2Value,
  dice1Value,
  dice2Value,
  gamePiecePosition,
  setGamePiecePosition,
}: {
  setDice1Value: (e: TDiceValue) => void;
  setDice2Value: (e: TDiceValue) => void;
  dice1Value: TDiceValue;
  dice2Value: TDiceValue;
  gamePiecePosition: number;
  setGamePiecePosition: (e: number) => void;
}) {
  const diceSides = {
    1: Dice1,
    2: Dice2,
    3: Dice3,
    4: Dice4,
    5: Dice5,
    6: Dice6,
  };

  return (
    <>
      <RollDiceButton
        gamePiecePosition={gamePiecePosition}
        setGamePiecePosition={setGamePiecePosition}
        setDice1Value={setDice1Value}
        setDice2Value={setDice2Value}
      />
      <div className="diceContainer">
        <img
          className="dice"
          src={diceSides[dice1Value]}
          alt={`Flat face view of ${dice1Value} dice dots`}
        />
        <img
          className="dice"
          src={diceSides[dice2Value]}
          alt={`Flat face view of ${dice1Value} dice dots`}
        />
      </div>
    </>
  );
}
