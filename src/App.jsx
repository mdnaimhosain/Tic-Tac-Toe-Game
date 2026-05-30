import { useState } from "react";

function calculateWinner(square) {
  const line = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < line.length; i++) {
    const [a, b, c] = line[i];
    if (square[a] && square[a] === square[b] && square[a] === square[c]) {
      return square[a];
    }
  }
  return null;
}

function Square({ data, onSquareClick }) {
  //UI Update Korar State Nicher ta

  return (
    <div>
      <button
        onClick={onSquareClick}
        className=" flex border pl-1.5 pr-1.5 h-8 w-8"
      >
        {data}
      </button>
    </div>
  );
}
export default function Board() {
  //Board er current value dhore rakhar State Nicher ta
  const [square, setIsSquare] = useState(Array(9).fill(null));
  //age M naki N khelbe setar jonno Nicher State ta
  const [mIsNext, setmIsNext] = useState(true);

  //onSquareClick Props ta hocche Board components theke Square Componennts a data
  //pathanor Function Props
  function handleClick(i) {
    if(square[i] || calculateWinner(square)) return null
    const nextSquare = square.slice();
    setIsSquare(nextSquare);
    if (mIsNext) nextSquare[i] = "M";
    else nextSquare[i] = "N";
    setmIsNext(!mIsNext);
  }
  const winner = calculateWinner(square);
  let status;
  if(winner) status = "winner:" + winner;
  else status = "Next Player:" + (mIsNext ? "M" : "N")

  return (
    <>
      <div>
        <div className=" mt-5 ml-5">{status}</div>
        <div className="flex mt-5 ml-7 ">
          
          <Square data={square[0]} onSquareClick={() => handleClick(0)} />
          <Square data={square[1]} onSquareClick={() => handleClick(1)} />
          <Square data={square[2]} onSquareClick={() => handleClick(2)} />
        </div>
        <div className="flex ml-7">
          <Square data={square[3]} onSquareClick={() => handleClick(3)} />
          <Square data={square[4]} onSquareClick={() => handleClick(4)} />
          <Square data={square[5]} onSquareClick={() => handleClick(5)} />
        </div>
        <div className="flex ml-7">
          <Square data={square[6]} onSquareClick={() => handleClick(6)} />
          <Square data={square[7]} onSquareClick={() => handleClick(7)} />
          <Square data={square[8]} onSquareClick={() => handleClick(8)} />
        </div>
      </div>
    </>
  );
}
