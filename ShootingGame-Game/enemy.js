export class Enemy {
    constructor(game) {
        this.game = game;
        this.el = document.createElement("div");
        this.el.className = "enemy";

        this.x = -80;
        this.y = Math.random() * (game.area.clientHeight - 80);
        this.speed = 2 + Math.random() * 2;

        this.el.style.top = this.y + "px";

        this.el.addEventListener("click", e => this.hit(e));
        this.el.addEventListener("touchstart", e => this.hit(e));

        game.area.appendChild(this.el);
    }

    update() {
        this.x += this.speed;
        this.el.style.left = this.x + "px";

        if (this.x > this.game.area.clientWidth) {
            this.destroy();
        }
    }

    hit(e) {
        e.stopPropagation();

        let rect = this.el.getBoundingClientRect();
        let dx = e.clientX - rect.left - 35;
        let dy = e.clientY - rect.top - 35;
        let dist = Math.sqrt(dx*dx + dy*dy);

        let points = dist < 15 ? 3 : 1;

        if (this.game.player.shootHit(points)) {
            this.destroy();
        }
    }

    destroy() {
        this.el.remove();
    }
}