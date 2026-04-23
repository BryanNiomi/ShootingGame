import { Game } from "./game.js";

const game = new Game();

document.getElementById("startBtn").onclick = () => {
    game.start();
};