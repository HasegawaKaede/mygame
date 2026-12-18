
// トゲ玉の設定
const BALLA = 1;
const BALL_SIZEA = 30;

// トゲ玉の情報
let damageball;

// ① トゲ玉を作成する
function createdamageball() {
  return {
    // 天井の支点
    anchorX: 450,
    anchorY: 30,

    // 支点から玉までの長さ
    length: 130,

    // 振り子の角度
    angle: 0,

    // 振れる角度の大きさ
    amplitude: 0.7,

    // 揺れる速さS
    speed: 2,

    // 経過時間
    time: 0,

    // 玉の半径
    radius: BALL_SIZEA,

    // 玉の位置
    x: 450,
    y: 160,

    // トゲの数
    spikeCount: 12
  };
}

// ② 初期化する
function resetDamageball() {
  damageball = createdamageball();
}

// ③ トゲ玉を動かす
function updateDamageball(dt) {
  if (!damageball) return;

  // 経過時間を増やす
  damageball.time += dt;

  // 時間に合わせて角度を変える
  damageball.angle =
    Math.sin(damageball.time * damageball.speed)
    * damageball.amplitude;

  // 振り子の位置を計算する
  damageball.x =
    damageball.anchorX
    + Math.sin(damageball.angle) * damageball.length;

  damageball.y =
    damageball.anchorY
    + Math.cos(damageball.angle) * damageball.length;
}

// ④ トゲ玉を描画する
function drawDamageball() {
  if (!damageball) return;

  const x = damageball.x;
  const y = damageball.y;
  const r = damageball.radius;

  // 鎖を描画
  ctx.beginPath();
  ctx.moveTo(damageball.anchorX, damageball.anchorY);
  ctx.lineTo(x, y);
  ctx.strokeStyle = "#aaaaaa";
  ctx.lineWidth = 4;
  ctx.stroke();

  // トゲを描画する
  ctx.beginPath();

  for (let i = 0; i < damageball.spikeCount * 2; i++) {
    const angle = i * Math.PI / damageball.spikeCount
                  - Math.PI / 2;

    // 奇数番目をトゲの先端にする
    const radius = (i % 2 === 0) ? r : r * 1.5;

    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;

    if (i === 0) {
      ctx.moveTo(px, py);
    } else {
      ctx.lineTo(px, py);
    }
  }

  ctx.closePath();
  ctx.fillStyle = "#888888";
  ctx.fill();
  ctx.strokeStyle = "#333333";
  ctx.lineWidth = 2;
  ctx.stroke();

  // 玉の中心を描画
  ctx.beginPath();
  ctx.arc(x, y, r * 0.65, 0, Math.PI * 2);
  ctx.fillStyle = "#555555";
  ctx.fill();
  ctx.strokeStyle = "#222222";
  ctx.stroke();

  // 天井の支点を描画
  ctx.beginPath();
  ctx.arc(
    damageball.anchorX,
    damageball.anchorY,
    6,
    0,
    Math.PI * 2
  );
  ctx.fillStyle = "#cccccc";
  ctx.fill();
}