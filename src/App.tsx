import { gameBoard } from "./static/gameBoard";
export default function App() {
  
  return (
    <>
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

      {/* {diceBox.init().then(()=>{
  diceBox.roll('2d20')
})} */}
    </>
  );
}
