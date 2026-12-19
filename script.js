// ===== むずかしさごとの設定 =====
// totalTime: ゲーム全体の秒数 / wordTime: 1つの言葉にかけられる秒数 / words: ひらがなの言葉(ローマ字は自動で作る)
const LEVELS = {
  easy: {
    name: "かんたん",
    totalTime: 60,
    clearScore: 700,    // このスコアをこえるとクリア
    wordTime: 20,
    words: [
      "ねこ", "いぬ", "うみ", "そら", "やま", "はな", "とり", "さかな", "りんご", "みかん",
      "くるま", "つき", "ほし", "かさ", "たこ", "いえ", "あめ", "かわ", "もち", "ぱん",
      "ひと", "くち", "めだか", "うさぎ", "きつね", "たぬき", "くま", "さる", "ぞう", "ぶた",
      "うし", "うま", "ひつじ", "りす", "かえる", "かめ", "へび", "あひる", "ひよこ", "すし",
      "かに", "えび", "たまご", "みず", "ゆき", "くも", "かぜ", "にじ", "もり", "いし",
      "はし", "くつ", "ほん", "つくえ", "いす", "とけい", "てがみ", "ごはん", "おにぎり", "ぼうし",
      "めがね", "ぶどう", "もも", "なし", "かき", "いちご", "みそ", "のり", "ぞうり", "ふね"
    ]
  },
  normal: {
    name: "ふつう",
    totalTime: 60,
    clearScore: 900,
    wordTime: 14,
    words: [
      "さくら", "たまご", "すいか", "ひこうき", "でんしゃ", "がっこう", "ともだち", "うちゅう",
      "かみなり", "にんじん", "ちきゅう", "はなび", "おんがく", "ひるごはん", "ぼうけん", "ゆうやけ",
      "どうぶつ", "こうえん", "たいよう", "えんぴつ", "ひまわり", "ちょうちょ", "きゅうり", "なっとう",
      "はみがき", "くじら", "いるか", "ふじさん", "まくら", "せんたく", "おべんとう", "たんじょうび",
      "ゆうえんち", "どうろ", "こうばん", "ほうき", "ざぶとん", "ふうせん", "ぬいぐるみ", "しゃしん",
      "せんせい", "ともだち", "ひみつ", "たからもの", "おもちゃ", "おかし", "ちょうちん", "てんぷら",
      "ぎゅうにゅう", "ふとん", "みかづき", "おおかみ", "らいおん", "ぺんぎん", "こあら", "ぱんだ",
      "ほたる", "とんぼ", "せみ", "あじさい", "こいのぼり", "おまつり", "しんごう", "えほん",
      "うどん", "おすし", "さんま", "すいえい", "うんどう", "りょこう", "かいだん", "ひなまつり"
    ]
  },
  hard: {
    name: "むずかしい",
    totalTime: 60,
    clearScore: 1100,
    wordTime: 11,
    words: [
      "しんかんせん", "たこやき", "きょうりゅう", "しゅくだい", "じてんしゃ", "おりがみ", "かぶとむし", "じゃんけん",
      "ふるさと", "ちゅうがっこう", "にじのはし", "ひなんくんれん", "ゆめのせかい", "ばすけ", "とうきょう", "ほしぞら",
      "さんすう", "たいいく", "みらい", "ちょうちょ", "うんどうかい", "ゆうびんきょく", "しょうぼうしゃ", "きゅうきゅうしゃ",
      "ほうれんそう", "じどうはんばいき", "おおきなかぶ", "ありがとうございます", "おはようございます", "いただきます", "ごちそうさま", "はっぴょうかい",
      "たのしいえんそく", "なつやすみ", "ふゆやすみ", "かんじのれんしゅう", "りかのじっけん", "ずがこうさく", "おんがくかい", "としょかん",
      "こくごのじゅぎょう", "さんすうのもんだい", "しゃかいけんがく", "ゆうしょうおめでとう", "ぎゅうにゅうびん", "きしゃぽっぽ", "ちきゅうぎ", "うちゅうひこうし",
      "ひゃくてんまんてん", "じゅうたい", "ぎんがてつどう", "しゅうがくりょこう", "ぼうさいずきん", "きゅうしょくとうばん", "はやくちことば", "なぞなぞ",
      "せいかつかがくしゅう", "どうぶつえん", "すいぞくかん", "かがくはくぶつかん", "じゃがいも", "ちゃわんむし", "しゃくとりむし", "ひゃっかじてん"
    ]
  }
};

// ===== 画面の部品 =====
const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const resultScreen = document.getElementById("resultScreen");
const scoreText = document.getElementById("scoreText");
const comboText = document.getElementById("comboText");
const goalText = document.getElementById("goalText");
const timeText = document.getElementById("timeText");
const wordTimerBar = document.getElementById("wordTimerBar");
const wordArea = document.getElementById("wordArea");
const wordJapanese = document.getElementById("wordJapanese");
const wordRomaji = document.getElementById("wordRomaji");
const keyboardArea = document.getElementById("keyboard");

// ===== ゲームの状態 =====
let currentLevelKey = "easy";
let score, combo, maxCombo, typedCount, missCount;
let timeLeft, wordTimeLeft;
let currentWord;
let wordUnits, unitIndex, typedInUnit, doneText; // 打ち方の候補・いま何文字目か・打った文字
let lastWordIndex;
let alreadyCleared = false; // このゲームで、もうクリアしたか
let timerId = null;
let playing = false;

// ===== 画面キーボードを作る =====
const keyRows = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
const keyButtons = {};
function buildKeyboard() {
  keyRows.forEach(function (row) {
    const rowDiv = document.createElement("div");
    rowDiv.className = "keyRow";
    row.split("").forEach(function (letter) {
      const button = document.createElement("button");
      button.className = "key";
      button.textContent = letter;
      // タップでもマウスでも反応するように pointerdown を使う
      button.addEventListener("pointerdown", function (event) {
        event.preventDefault();
        handleKey(letter);
      });
      rowDiv.appendChild(button);
      keyButtons[letter] = button;
    });
    keyboardArea.appendChild(rowDiv);
  });
}

// ===== ベストスコアの保存・表示 =====
function loadBest(levelKey) {
  return Number(localStorage.getItem("typing_best_" + levelKey)) || 0;
}
function showBestScores() {
  const lines = Object.keys(LEVELS).map(function (key) {
    const star = localStorage.getItem("typing_clear_" + key) ? " ⭐クリア" : "";
    return LEVELS[key].name + ": " + loadBest(key) + "てん" + star;
  });
  document.getElementById("bestScores").innerHTML = "ベストスコア<br>" + lines.join("<br>");
}

// ===== ゲーム開始 =====
function startGame(levelKey) {
  currentLevelKey = levelKey;
  score = 0; combo = 0; maxCombo = 0; typedCount = 0; missCount = 0;
  timeLeft = LEVELS[levelKey].totalTime;
  lastWordIndex = -1;
  alreadyCleared = false;
  playing = true;

  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");

  updateStatus();
  nextWord();

  // 0.1秒ごとに残り時間を減らす
  clearInterval(timerId);
  timerId = setInterval(tick, 100);
}

// ===== 次の言葉を出す(同じ言葉が続かないようにする) =====
function nextWord() {
  const words = LEVELS[currentLevelKey].words;
  let index;
  do {
    index = Math.floor(Math.random() * words.length);
  } while (index === lastWordIndex);
  lastWordIndex = index;

  currentWord = words[index];
  // ひらがなを「1文字ずつの打ち方の候補」に分ける(例: も→[mo], ち→[chi, ti])
  wordUnits = kanaToUnits(currentWord);
  unitIndex = 0;
  typedInUnit = "";
  doneText = "";
  missedInThisWord = false;
  wordTimeLeft = LEVELS[currentLevelKey].wordTime;
  wordJapanese.textContent = currentWord;
  drawWord();
}

// ===== ローマ字の打ち方の候補(「し」は shi でも si でもOKなど) =====
const KANA_TABLE = {
  "あ": ["a"], "い": ["i"], "う": ["u"], "え": ["e"], "お": ["o"],
  "か": ["ka"], "き": ["ki"], "く": ["ku"], "け": ["ke"], "こ": ["ko"],
  "さ": ["sa"], "し": ["shi", "si"], "す": ["su"], "せ": ["se"], "そ": ["so"],
  "た": ["ta"], "ち": ["chi", "ti"], "つ": ["tsu", "tu"], "て": ["te"], "と": ["to"],
  "な": ["na"], "に": ["ni"], "ぬ": ["nu"], "ね": ["ne"], "の": ["no"],
  "は": ["ha"], "ひ": ["hi"], "ふ": ["fu", "hu"], "へ": ["he"], "ほ": ["ho"],
  "ま": ["ma"], "み": ["mi"], "む": ["mu"], "め": ["me"], "も": ["mo"],
  "や": ["ya"], "ゆ": ["yu"], "よ": ["yo"],
  "ら": ["ra"], "り": ["ri"], "る": ["ru"], "れ": ["re"], "ろ": ["ro"],
  "わ": ["wa"], "を": ["wo"],
  "が": ["ga"], "ぎ": ["gi"], "ぐ": ["gu"], "げ": ["ge"], "ご": ["go"],
  "ざ": ["za"], "じ": ["ji", "zi"], "ず": ["zu"], "ぜ": ["ze"], "ぞ": ["zo"],
  "だ": ["da"], "ぢ": ["di"], "づ": ["du"], "で": ["de"], "ど": ["do"],
  "ば": ["ba"], "び": ["bi"], "ぶ": ["bu"], "べ": ["be"], "ぼ": ["bo"],
  "ぱ": ["pa"], "ぴ": ["pi"], "ぷ": ["pu"], "ぺ": ["pe"], "ぽ": ["po"]
};
// 「きゃ・しゅ・ちょ」など小さい ゃゅょ がつく文字の、子音の部分
const YOUON_STEMS = {
  "き": ["ky"], "ぎ": ["gy"], "し": ["sh", "sy"], "じ": ["j", "zy", "jy"],
  "ち": ["ch", "ty", "cy"], "に": ["ny"], "ひ": ["hy"], "び": ["by"],
  "ぴ": ["py"], "み": ["my"], "り": ["ry"]
};
const SMALL_YA = { "ゃ": "a", "ゅ": "u", "ょ": "o" };

// ひらがなの文字列を、打ち方の候補のリストに変える
function kanaToUnits(kana) {
  const units = [];
  let doubleNext = false; // 「っ」のあとは次の子音を2回打つ
  for (let i = 0; i < kana.length; i++) {
    const ch = kana.charAt(i);
    let options;
    if (ch === "っ") {
      doubleNext = true;
      continue;
    } else if (ch === "ん") {
      // 「ん」のあとが母音・や行・なにぬねのだと n 1回ではダメなので nn にする
      const nextKana = kana.charAt(i + 1);
      const nextRomaji = KANA_TABLE[nextKana] ? KANA_TABLE[nextKana][0].charAt(0) : "";
      if (nextKana === "" ) options = ["n", "nn"];
      else if ("aiueoyn".indexOf(nextRomaji) >= 0 || nextKana === "ゃ") options = ["nn"];
      else options = ["nn", "n"];
    } else if (SMALL_YA[kana.charAt(i + 1)] && YOUON_STEMS[ch]) {
      options = YOUON_STEMS[ch].map(function (stem) { return stem + SMALL_YA[kana.charAt(i + 1)]; });
      i++;
    } else {
      options = KANA_TABLE[ch] || [ch];
    }
    if (doubleNext) {
      options = options.map(function (text) { return text.charAt(0) + text; });
      doubleNext = false;
    }
    units.push(options);
  }
  return units;
}

// いま打っている文字の、のこりを返す(表示用)
function getRestText() {
  let rest = "";
  if (unitIndex < wordUnits.length) {
    const options = wordUnits[unitIndex];
    let chosen = options[0];
    for (let i = 0; i < options.length; i++) {
      if (options[i].indexOf(typedInUnit) === 0) { chosen = options[i]; break; }
    }
    rest = chosen.slice(typedInUnit.length);
    for (let j = unitIndex + 1; j < wordUnits.length; j++) rest += wordUnits[j][0];
  }
  return rest;
}

// 1文字うって、あっているか調べる(あっていれば true)
function tryTypeLetter(letter) {
  const options = wordUnits[unitIndex];
  const attempt = typedInUnit + letter;
  const stillPossible = options.filter(function (text) { return text.indexOf(attempt) === 0; });

  if (stillPossible.length > 0) {
    typedInUnit = attempt;
    doneText += letter;
    // もっと長い打ち方が残っていなければ、この文字は完成
    const longer = stillPossible.filter(function (text) { return text.length > attempt.length; });
    const isLastUnit = unitIndex === wordUnits.length - 1;
    if (stillPossible.indexOf(attempt) >= 0 && (longer.length === 0 || isLastUnit)) {
      unitIndex++;
      typedInUnit = "";
    }
    return true;
  }
  // 「n」だけで「ん」が完成していた場合は、次の文字として打ちなおす
  if (typedInUnit !== "" && options.indexOf(typedInUnit) >= 0) {
    unitIndex++;
    typedInUnit = "";
    if (unitIndex < wordUnits.length) return tryTypeLetter(letter);
  }
  return false;
}

// ===== 言葉の表示を更新(打った文字は緑、次の文字は青) =====
function drawWord() {
  const done = doneText;
  const restAll = getRestText();
  const next = restAll.charAt(0);
  const rest = restAll.slice(1);
  wordRomaji.innerHTML =
    '<span class="done">' + done + "</span>" +
    '<span class="next">' + next + "</span>" +
    '<span class="rest">' + rest + "</span>";
  highlightNextKey(next);
}

// ===== 次に押すキーを黄色で教える =====
function highlightNextKey(letter) {
  Object.keys(keyButtons).forEach(function (key) {
    keyButtons[key].classList.toggle("hint", key === letter);
  });
}

// ===== 1文字入力されたときの処理 =====
function handleKey(letter) {
  if (!playing) return;
  flashKey(letter);

  if (tryTypeLetter(letter)) {
    // 正解:コンボが増えるほど点が多くもらえる
    typedCount++;
    combo++;
    if (combo > maxCombo) maxCombo = combo;
    // フィーバー中は点が2ばい
    const feverRate = combo >= FEVER_COMBO ? 2 : 1;
    score += (10 + Math.min(combo, 20)) * feverRate;
    playSound(520 + Math.min(combo, 30) * 20, 0.08);
    spawnParticles(feverRate === 2 ? 10 : 5);
    checkComboEvent();
    checkClear();
    if (unitIndex >= wordUnits.length) {
      // 言葉を打ちきったらボーナス+じかんボーナス
      score += doneText.length * 5 * feverRate;
      timeLeft += TIME_BONUS;
      playSound(880, 0.2);
      // ノーミスで打てたら「パーフェクト」
      if (!missedInThisWord) {
        score += 50;
        showPopup("パーフェクト! +50", "#ffd84d");
      } else {
        showPopup("+" + TIME_BONUS + "びょう!", "#81e07a");
      }
      nextWord();
    } else {
      drawWord();
    }
  } else {
    // まちがい:コンボがとぎれる
    missCount++;
    missedInThisWord = true;
    combo = 0;
    playSound(150, 0.15, "sawtooth");
    // まちがえると じかんがへる
    timeLeft -= MISS_PENALTY;
    showPopup("ミス! -" + MISS_PENALTY + "びょう", "#ff6b6b");
    wordArea.classList.remove("miss");
    void wordArea.offsetWidth; // アニメーションをやりなおすため
    wordArea.classList.add("miss");
  }
  updateStatus();
}

// ===== もりあがり要素 =====
const FEVER_COMBO = 15;   // このコンボ数でフィーバー(点が2ばい)
const TIME_BONUS = 1;     // 言葉を打ちきるともらえる秒数
const MISS_PENALTY = 2;   // まちがえたときにへる秒数
let missedInThisWord = false;
let audioContext = null;

// 効果音(ピッ!という音)を鳴らす。音を出せない環境では何もしない
function playSound(frequency, length, waveType) {
  try {
    if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = waveType || "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.15, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + length);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + length);
  } catch (error) {
    // 音が出せなくてもゲームは続ける
  }
}

// 画面の真ん中に大きな文字をポンと出す
function showPopup(text, color) {
  const popup = document.createElement("div");
  popup.className = "popup";
  popup.textContent = text;
  popup.style.color = color;
  gameScreen.appendChild(popup);
  setTimeout(function () { popup.remove(); }, 900);
}

// 正解したときにキラキラを飛ばす
function spawnParticles(count) {
  const emojis = ["✨", "⭐", "💥", "🌟"];
  for (let i = 0; i < count; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    particle.style.left = (30 + Math.random() * 40) + "%";
    particle.style.setProperty("--dx", (Math.random() * 200 - 100) + "px");
    particle.style.setProperty("--dy", (-40 - Math.random() * 120) + "px");
    wordArea.appendChild(particle);
    setTimeout(function () { particle.remove(); }, 700);
  }
}

// コンボの節目(10, 20, 30...)でおうえんメッセージを出す
function checkComboEvent() {
  if (combo === FEVER_COMBO) {
    showPopup("🔥 フィーバー! 点が2ばい!", "#ff8a65");
    playSound(1000, 0.4, "square");
  } else if (combo % 10 === 0) {
    const messages = ["いいぞ!", "すごい!", "てんさい!", "むてき!"];
    const message = messages[Math.min(combo / 10 - 1, messages.length - 1)];
    showPopup(combo + "コンボ " + message, "#4fc3f7");
    playSound(1200, 0.25);
  }
}

// フィーバー中・ラスト10びょうの見た目を切りかえる
function updateEffects() {
  document.body.classList.toggle("fever", playing && combo >= FEVER_COMBO);
  document.body.classList.toggle("lastSpurt", playing && timeLeft <= 10);
}

// ===== 押したキーを一瞬光らせる =====
function flashKey(letter) {
  const button = keyButtons[letter];
  if (!button) return;
  button.classList.add("pressed");
  setTimeout(function () { button.classList.remove("pressed"); }, 100);
}

// ===== 0.1秒ごとの処理 =====
function tick() {
  timeLeft -= 0.1;
  wordTimeLeft -= 0.1;

  // 1つの言葉の制限時間が切れたら、ミス扱い(じかんもへる)で次へ
  if (wordTimeLeft <= 0) {
    missCount++;
    timeLeft -= MISS_PENALTY;
    combo = 0;
    nextWord();
  }
  if (timeLeft <= 0) {
    timeLeft = 0;
    endGame();
    return;
  }
  updateStatus();
}

// ===== スコアなどの表示を更新 =====
function updateStatus() {
  scoreText.textContent = score;
  goalText.textContent = LEVELS[currentLevelKey].clearScore;
  comboText.textContent = combo;
  timeText.textContent = Math.ceil(timeLeft);
  updateEffects();
  const ratio = Math.max(0, wordTimeLeft / LEVELS[currentLevelKey].wordTime);
  wordTimerBar.style.width = (ratio * 100) + "%";
  // 時間が少なくなると赤くする
  wordTimerBar.style.background = ratio < 0.3 ? "#ff6b6b" : "#81e07a";
}

// ===== ゲーム終了 =====
function endGame() {
  playing = false;
  clearInterval(timerId);

  updateEffects();
  const best = loadBest(currentLevelKey);
  const isNewRecord = score > best;
  if (isNewRecord) localStorage.setItem("typing_best_" + currentLevelKey, score);

  // スコアに応じたランク(むずかしさで基準を変える)
  const border = { easy: 1400, normal: 1800, hard: 2200 }[currentLevelKey];
  let rank = "🌱 がんばろう";
  if (score >= border) rank = "👑 てんさい!";
  else if (score >= border * 0.7) rank = "⭐ すごい!";
  else if (score >= border * 0.4) rank = "😊 いいね!";

  // クリア判定(もくひょうスコアに届いたらクリア)
  const target = LEVELS[currentLevelKey].clearScore;
  const resultClear = document.getElementById("resultClear");
  if (score >= target) {
    localStorage.setItem("typing_clear_" + currentLevelKey, "1");
    resultClear.textContent = "🎉 ステージクリア!";
    resultClear.className = "resultClear cleared";
  } else {
    resultClear.textContent = "ざんねん… あと " + (target - score) + "てんでクリア!";
    resultClear.className = "resultClear";
  }
  document.getElementById("resultRank").textContent = rank;
  document.getElementById("resultScore").textContent = score;
  document.getElementById("resultTyped").textContent = typedCount;
  document.getElementById("resultMiss").textContent = missCount;
  document.getElementById("resultCombo").textContent = maxCombo;
  document.getElementById("resultNew").textContent = isNewRecord ? "🎉 ベストスコアこうしん!" : "";

  gameScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  showBestScores();
}

// ===== ボタンの設定 =====
document.querySelectorAll(".levelButton[data-level]").forEach(function (button) {
  button.addEventListener("pointerdown", function (event) {
    event.preventDefault();
    startGame(button.dataset.level);
  });
});
document.getElementById("retryButton").addEventListener("pointerdown", function (event) {
  event.preventDefault();
  startGame(currentLevelKey);
});
document.getElementById("menuButton").addEventListener("pointerdown", function (event) {
  event.preventDefault();
  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
});

// ===== パソコンのキーボード入力 =====
document.addEventListener("keydown", function (event) {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const letter = event.key.toLowerCase();
  if (letter.length === 1 && letter >= "a" && letter <= "z") {
    handleKey(letter);
  }
});

buildKeyboard();
showBestScores();

// ===== クリア判定:もくひょうスコアに初めて届いたら、お祝いする =====
function checkClear() {
  if (alreadyCleared) return;
  if (score >= LEVELS[currentLevelKey].clearScore) {
    alreadyCleared = true;
    showPopup("🎉 クリア! もくひょうたっせい!", "#81e07a");
    playSound(660, 0.15);
    setTimeout(function () { playSound(880, 0.15); }, 150);
    setTimeout(function () { playSound(1320, 0.3); }, 300);
    spawnParticles(20);
  }
}
