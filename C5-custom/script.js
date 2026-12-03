// 1. 初期ローディングのフェードアウト
window.addEventListener('load', () => {
  const loadingElement = document.querySelector('#loading');
  loadingElement.classList.add('loaded');
});

// 2. ハートクリック時の0→100%ローディング
const heartContainer = document.getElementById('heart-container');
const heartPercent = document.getElementById('heart-percent');
const fillRect = document.getElementById('fill-rect');

let animationFrameId = null; // アニメーション管理用ID
let hideTimeoutId = null;    // 数字消去用タイマーID
const duration = 3000;       // 0→100%にかかる全体時間（ミリ秒：2000 = 2秒）

heartContainer.addEventListener('click', () => {
  // 進行中のアニメーションやタイマーがあればリセット
  cancelAnimationFrame(animationFrameId);
  clearTimeout(hideTimeoutId);

  // 状態と見た目を0%にリセット
  heartPercent.textContent = '0%';
  fillRect.setAttribute('y', 90);
  fillRect.setAttribute('height', 0);
  heartContainer.classList.remove('half-filled');

  const startTime = performance.now();

  // 画面のリフレッシュレートに合わせて毎フレーム滑らかに更新
  function animate(currentTime) {
    const elapsed = currentTime - startTime;
    // 進捗率を 0.0 〜 1.0 の小数で細かく算出
    const rate = Math.min(elapsed / duration, 1);

    // 数字は整数（0〜100%）で表示
    const percent = Math.floor(rate * 100);
    heartPercent.textContent = percent + '%';

    // 赤い塗りの高さは小数点レベルで滑らかに計算
    const fillHeight = 90 * rate;
    const fillY = 90 - fillHeight;
    fillRect.setAttribute('y', fillY);
    fillRect.setAttribute('height', fillHeight);

    // 50%を超えたら文字を白くする
    if (percent >= 50) {
      heartContainer.classList.add('half-filled');
    }

    // 100%未満なら次のフレームも継続
    if (rate < 1) {
      animationFrameId = requestAnimationFrame(animate);
    } else {
      // 100%完了後、1秒後に数字を消去
      hideTimeoutId = setTimeout(() => {
        heartPercent.textContent = '';
      }, 200);
    }
  }

  // アニメーション開始
  animationFrameId = requestAnimationFrame(animate);
});

//setIntervalからrequestAnimationFrameに変えました。経過時間に合わせて滑らかに変化させるためです。
//また繰り返しができるように変化しました。
//以下の２点に関してはAIに頼りました。