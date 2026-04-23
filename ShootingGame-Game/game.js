import { Player } from "./player.js";
import { Enemy } from "./enemy.js";
import { UI } from "./ui.js";

export class Game {
    constructor() {
        this.area = document.getElementById("gameArea");
        this.ui = new UI();
        this.player = new Player(this);
        this.enemies = [];
        this.running = false;
    }

    start() {
        this.score = 0;
        this.time = 30;
        this.enemies = [];
        this.running = true;

        this.loop();
        this.spawnLoop();
        this.timer();
    }

    spawnLoop() {
        this.spawnInterval = setInterval(() => {
            if (!this.running) return;
            let enemy = new Enemy(this);
            this.enemies.push(enemy);
        }, 900);
    }

    loop() {
        if (!this.running) return;

        this.enemies.forEach(e => e.update());
        this.ui.update(this);

        requestAnimationFrame(() => this.loop());
    }

    timer() {
        this.timerInterval = setInterval(() => {
            this.time--;
            if (this.time <= 0) this.end();
        }, 1000);
    }

    end() {
        this.running = false;
        clearInterval(this.spawnInterval);
        clearInterval(this.timerInterval);
        alert("Game Over! Score: " + this.score);
    }
}