export class Player {
    constructor(game) {
        this.game = game;
        this.ammo = 6;
        this.reloading = false;

        game.area.addEventListener("click", () => this.shootMiss());
        window.addEventListener("keydown", e => {
            if (e.key === "r") this.reload();
        });
    }

    shootHit(points) {
        if (this.ammo <= 0 || this.reloading) return false;

        this.ammo--;
        this.game.score += points;
        return true;
    }

    shootMiss() {
        if (this.ammo <= 0 || this.reloading) return;
        this.ammo--;
    }

    reload() {
        if (this.reloading || this.ammo === 6) return;

        this.reloading = true;
        setTimeout(() => {
            this.ammo = 6;
            this.reloading = false;
        }, 1500);
    }
}