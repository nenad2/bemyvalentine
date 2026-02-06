import { useState } from "react";
/*import lovesvg from "./assets/All You Need Is Love SVG Cut File.svg";
import lovesvg2 from "./assets/Love In The Air SVG Cut File.svg";
*/
export default function Page() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const yesButtonSize = noCount * 20 + 16;

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const getNoButtonText = () => {
    const phrases = [
      "Ne",
      "Plizi?",
      "PLIZI PIPI?",
      "Jel sigi?!",
      "PIUUUU!",
      "Sigurno ne želiš?",
      "Zažalićeš!",
      "Razmisli dobro...",
      "Jesi li apsolutno sigurna?",
      "Ovo bi mogla biti greška!",
      "Imaj srca!",
      "Ne budi tako hladna!",
      "Možda se predomisliš?",
      "Zar nećeš razmisliti?",
      "Da li je to tvoj konačan odgovor?",
      "Slamaš mi srce ;(",
      "Ozbiljno? Baš konačno?",
      "Baš si surova...",
      "Plsss? :( Srce mi puca",
      "Plakaću... :(",
    ];

    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <div className="overflow-hidden flex flex-col items-center justify-center pt-4 h-screen -mt-16 selection:bg-rose-600 selection:text-white text-zinc-900">
      {yesPressed ? (
        <>
          <img src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExZDI3Y2J4OHpvYmxvcjJwdGZ3ZzJqd2l4ZjBnc3NibzViMmowYmVrMiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/vZhJTzc4xuI9kRAvAg/giphy.gif" />
          <div className="text-4xl md:text-6xl font-bold my-4">
            Ok Yayyyyy!!!
          </div>
        </>
      ) : (
        <>
          {/*<img
            src={lovesvg}
            className="fixed animate-pulse top-10 md:left-24 left-6 md:w-40 w-28"
          />
          <img
            src={lovesvg2}
            className="fixed bottom-16 -z-10 animate-pulse md:right-24 right-10 md:w-40 w-32"
          />*/}
          <img
            className="h-[230px] rounded-lg shadow-lg"
            src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExaXdkYjc2b2l6N21pdHNhcG14OGlkdTFwcnNnbHZqMXI5am03YTljdCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/EIpHa3LdR8Zr9Z11NZ/giphy.gif"
          />
          <h1 className="text-4xl md:text-6xl my-4 text-center">
            Will you be my Valentine?
          </h1>
          <div className="flex flex-wrap justify-center gap-2 items-center">
            <button
              className={`bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg mr-4`}
              style={{ fontSize: yesButtonSize }}
              onClick={() => setYesPressed(true)}
            >
              Yes
            </button>
            <button
              onClick={handleNoClick}
              className=" bg-rose-500 hover:bg-rose-600 rounded-lg text-white font-bold py-2 px-4"
            >
              {noCount === 0 ? "No" : getNoButtonText()}
            </button>
          </div>
        </>
      )}
    </div>
  );
}