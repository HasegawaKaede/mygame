// 爆発アニメーションの設定
const EXPLOSION_FRAME_WIDTH = 64;
const EXPLOSION_FRAME_HEIGHT = 64;
const EXPLOSION_FRAME_COUNT = 8;
const EXPLOSION_FRAME_TIME = 0.08;

// 爆発画像を読み込む
const explosionImage = new Image();
explosionImage.src = "explosion.png";

// 爆発を管理する配列
let explosions = [];

function createExplosion(x, y) {
  explosions.push({
    x: x,
    y: y,

    frameIndex: 0,
    frameTimer: 0,

    finished: false
  });
}

function updateExplosions(dt) {

  for (const e of explosions) {

    e.frameTimer += dt;

    if (e.frameTimer >= EXPLOSION_FRAME_TIME) {

      e.frameTimer -= EXPLOSION_FRAME_TIME;

      e.frameIndex++;

      // 最後のコマまで表示したら終了
      if (e.frameIndex >= EXPLOSION_FRAME_COUNT) {
        e.finished = true;
      }
    }
  }

  // 終了した爆発を削除
  explosions = explosions.filter((e) => !e.finished);
}

function drawExplosions() {

  for (const e of explosions) {

    ctx.drawImage(
      explosionImage,

      // 画像から切り取る範囲
      e.frameIndex * EXPLOSION_FRAME_WIDTH,
      0,
      EXPLOSION_FRAME_WIDTH,
      EXPLOSION_FRAME_HEIGHT,

      // canvasに表示する位置とサイズ
      e.x,
      e.y,
      EXPLOSION_FRAME_WIDTH,
      EXPLOSION_FRAME_HEIGHT
    );
  }
}