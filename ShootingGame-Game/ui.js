export class UI {
    constructor() {
        this.el = document.getElementById("ui");
    }

    update(game) {
        this.el.innerHTML = `
        Score: ${game.score} |
        Time: ${game.time} |
        Ammo: ${game.player.ammo}
        `;
    }
}