import React, { useState } from "react";

interface SlotsProps {
  result: string[] | null | undefined;
  spinning: boolean;
}

const Slots: React.FC<SlotsProps> = ({ result, spinning }) => {
  const getEmoji = (letter: string | undefined) => {
    switch (letter) {
      case "C":
        return "🍒";
      case "L":
        return "🍋";
      case "O":
        return "🍊";
      case "W":
        return "🍉";
      default:
        return "❓";
    }
  };

  const isWinner =
    result &&
    result.length > 0 &&
    result.every((val) => val === result[0] && val !== "❓");

  return (
    <div id="slots">
      <table>
        <tbody>
          <tr>
            {result.map((val, index) => (
              <td
                key={index}
                className={`${isWinner ? "win" : ""} ${
                  spinning ? "spinning" : ""
                }`}
              >
                {getEmoji(val)}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Slots;
