
const MAX_ENEMIES = 6;

// 敵を1体作る
function createEnemy(x, vx) {
  return {
    x: x,
    y: floor.y - 32,
    w: 32,
    h: 32,
    vx: vx,
    alive: true
  };
}

let enemies = [];

// 敵の出現タイマー
let spawnTimer = 0;

// 次の敵が出るまでの時間
let nextSpawn = 2;

// 安全ゾーンを超えたか
let spawnStarted = false;

// 最初の状態に戻す
function resetEnemies() {
  enemies = [];
  spawnTimer = 0;
  nextSpawn = 2;
  spawnStarted = false;
}

// 時間で敵を出現させる
function spawnEnemies(dt) {

  // プレイヤーが10列目に入ったら開始
  if (player.x >= 9 * TILE) {
    spawnStarted = true;
  }

  // 安全ゾーンでは何もしない
  if (!spawnStarted) {
    return;
  }

  // タイマーを進める
  spawnTimer += dt;

  // 設定した時間が経過したら
  if (spawnTimer >= nextSpawn) {

    // 敵が上限未満なら生成
    if (enemies.length < MAX_ENEMIES) {

      // 画面の右端から左向きに出現
      const x = camera.x + canvas.width;

      enemies.push(createEnemy(x, -100));
    }

    // タイマーをリセット
    spawnTimer = 0;

    // 次の出現時間を1～3秒に設定
    nextSpawn = 1 + Math.random() * 2;
  }
}

// 敵を動かす
function updateEnemies(dt) {
  for (const enemy of enemies) {
    enemy.x += enemy.vx * dt;

    // 左端で反転
    if (enemy.x < enemy.minX) {
      enemy.x = enemy.minX;
      enemy.vx = -enemy.vx;
    }

    // 右端で反転
    if (enemy.x > enemy.maxX) {
      enemy.x = enemy.maxX;
      enemy.vx = -enemy.vx;
    }
  }
}

// プレイヤーとの当たり判定
function collideWithEnemies(prevBottom) {
  for (const enemy of enemies) {
    if (aabb(player, enemy) && prevBottom <= enemy.y && player.vy > 0) {
      enemy.alive = false;
      player.vy = -JUMP_SPEED / 2;
      score = score + 1;

    } else if (aabb(player, enemy) && player.hitTimer <= 0) {
      player.hp = player.hp - 1;
      player.hitTimer = HIT_TIME;
    }
  }

  enemies = enemies.filter((enemy) => enemy.alive);
}

// 敵を描く
function drawEnemies() {
  ctx.fillStyle = "#ff6b6b";

  for (const enemy of enemies) {
    ctx.fillRect(enemy.x, enemy.y, enemy.w, enemy.h);
  }

  ctx.fillStyle = "#e8eeff";
  ctx.fillText("敵 = " + enemies.length, 10, 40);
}