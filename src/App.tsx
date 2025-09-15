import { gameBoard } from "./static/gameBoard";
import Dice from "./components/Dice";
import { useState } from "react";

export type TDiceValue = 1 | 2 | 3 | 4 | 5 | 6;

export default function App() {
  const [dice1Value, setDice1Value] = useState<TDiceValue>(1);
  const [dice2Value, setDice2Value] = useState<TDiceValue>(1);

  return (
    <>
      <Dice
        dice1Value={dice1Value}
        dice2Value={dice2Value}
        setDice1Value={setDice1Value}
        setDice2Value={setDice2Value}
      />
      <section className="gameBoard">
        {gameBoard.map((gameSpacesList) => {
          return gameSpacesList.map((gameSpace) => {
            return (
              <div className="gameSpace" key={gameSpace}>
                {gameSpace}
              </div>
            );
          });
        })}
      </section>
    </>
  );
}
