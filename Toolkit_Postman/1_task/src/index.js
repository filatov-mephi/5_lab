import { Application, Graphics } from 'pixi.js';

async function start() {
    const app = new Application();
    await app.init({ width: 1920, height: 1080, background: 0xffffff });
    document.body.appendChild(app.canvas);

    const rect = new Graphics();
    rect.rect(-50, -50, 100, 100).fill(0xff0000);
    rect.x = 300;
    rect.y = 200;
    app.stage.addChild(rect);

    app.ticker.add(function() {
        rect.rotation += 0.02;
    });
}

start();