// 弾：作る・入れる・動かす・描く（足すものの形）（１０-５）
// 持つもの：（関数や変数の名前）:createBullet,resetBullet,shoot(),updateBullet(dt),colliedBullet(),DrawBullet
// 毎回どう変えるか：（関数の名前）:shoot(),collide,updateBullet(dt),DrawBullet
// どう描くか：（関数の名前）:DrawBullet


const BULLET_SPEED = 500;     // 弾の速さ（px/秒）
const BULLET_SIZE = 8;
const SHOOT_TIME = 0.25;      // 次に撃てるまでの時間（秒）

// ① 作る：中心の位置と、向き（角度）から弾を作る
function createBullet(cx, cy, angle,type) {
  const isAccelerating = type === "accelerating";

  return {
    x: cx - BULLET_SIZE / 2,
    y: cy - BULLET_SIZE / 2,
    w: BULLET_SIZE,
    h: BULLET_SIZE,

    type:type,
    angle:angle,
    // 普通の弾と加速する弾で初速を変える
    speed: isAccelerating ? 150 : BULLET_SPEED,

    acceleration: isAccelerating ? 600 : 0,
    maxSpeed: isAccelerating ? 900 : BULLET_SPEED,

    vx: Math.cos(angle) * (isAccelerating ? 150 : BULLET_SPEED),
    vy: Math.sin(angle) * (isAccelerating ? 150 : BULLET_SPEED),

    alive: true
  };
}

// ② 入れる
let bullets = [];
let shootTimer = 0;   // 次に撃てるまでの残り時間（タイマーの形・続ける）

// 最初の値（★ main.js の resetGame から呼ばれる）
function resetBullets() {
  bullets = [];
  shootTimer = 0;
}

// 撃つ：砲身の先から、照準の向きに1発
function shoot(type) {
  if (shootTimer > 0) {
    return;
  }

  const pcx = player.x + player.w / 2;
  const pcy = player.y + player.h / 2;

  const tipX = pcx + Math.cos(player.aim) * 28;
  const tipY = pcy + Math.sin(player.aim) * 28;

  bullets.push(createBullet(tipX, tipY, player.aim, type));

  shootTimer = SHOOT_TIME;
}

// プレイ中にクリックしたら撃つ
canvas.addEventListener("pointerdown", (e) => {
  if (gameState !== "play") {
    return;
  }

  if (e.button === 0) {
    // 左クリック：普通の弾
    shoot("normal");
  }

  if (e.button === 2) {
    // 右クリック：加速する弾
    shoot("accelerating");
  }
});

// 右クリックのメニューを無効化
canvas.addEventListener("contextmenu", (e) => {
  e.preventDefault();
});

// ③ 動かす：全部の弾を進め、画面の外に出た弾は外す
function updateBullets(dt) {

  if (shootTimer > 0) {
    shootTimer -= dt;
  }

  for (const b of bullets) {

    // 加速弾だけ速度を上げる
    if (b.type === "accelerating") {
      b.speed += b.acceleration * dt;
      b.speed = Math.min(b.speed, b.maxSpeed);
    }

    // 移動方向と速度を計算
    b.vx = Math.cos(b.angle) * b.speed;
    b.vy = Math.sin(b.angle) * b.speed;

    // 移動
    b.x += b.vx * dt;
    b.y += b.vy * dt;

    // 画面外なら削除
    if (
      b.x < -20 ||
      b.x > canvas.width + 20 ||
      b.y < -20 ||
      b.y > canvas.height + 20
    ) {
      b.alive = false;
    }
  }

  bullets = bullets.filter((b) => b.alive);
}

// 弾が敵に当たったら、両方を消して点数

// 弾が敵に当たったら、両方を消して点数
function collideBullets() {

  // すべての弾を調べる
  for (const b of bullets) {

    // すべての敵を調べる
    for (const enemy of enemies) {

      // 弾と敵が生きていて、当たり判定が重なったら
      if (b.alive && enemy.alive && aabb(b, enemy)) {

        // 弾と敵を消す
        b.alive = false;
        enemy.alive = false;

        // 敵の中心に爆発を生成
        createExplosion(
          enemy.x + enemy.w / 2 - EXPLOSION_FRAME_WIDTH / 2,
          enemy.y + enemy.h / 2 - EXPLOSION_FRAME_HEIGHT / 2
        );

        // 点数を増やす
        score++;

        // この弾の当たり判定を終了
        break;
      }
    }
  }

  // 倒された敵を配列から削除
  enemies = enemies.filter((enemy) => enemy.alive);

  // 消えた弾を配列から削除
  bullets = bullets.filter((b) => b.alive);
}

// ④ 描く
function drawBullets() {
  for (const b of bullets) {

    if (b.type === "normal") {
      ctx.fillStyle = "#ffd166";  // 黄色
    } else {
      ctx.fillStyle = "#ff5555";  // 赤色
    }

    ctx.fillRect(b.x, b.y, b.w, b.h);
  }

  ctx.fillStyle = "#e8eeff";
  ctx.fillText("弾 = " + bullets.length, 10, 60);
}