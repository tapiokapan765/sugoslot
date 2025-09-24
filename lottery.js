// 設定（今回は1のみ）
let currentSetting = 1;

// 子役リスト
const yakuList = [
  "ハズレ","リプレイ","ベル","チェリー","スイカ",
  "チャンス目","裏リプレイ","裏ベル","裏チェリー",
  "裏スイカ","中段チェリー","中段スイカ"
];

// 設定1の確率テーブル
const yakuTables = {
  1: {
    "ハズレ": 0.6252,
    "リプレイ": 0.2222,
    "ベル": 0.1099,
    "チェリー": 0.00777,
    "スイカ": 0.00726,
    "チャンス目": 0.00802,
    "裏リプレイ": 0.00401,
    "裏ベル": 0.00651,
    "裏チェリー": 0.00401,
    "裏スイカ": 0.00401,
    "中段チェリー": 0.000503,
    "中段スイカ": 0.000503,
  }
};

// 抽選関数
function lotteryYaku(setting) {
  const table = yakuTables[setting];
  const r = Math.random();
  let acc = 0;
  for (const [yaku, prob] of Object.entries(table)) {
    acc += prob;
    if (r < acc) return yaku;
  }
  return "ハズレ";
}

// 現在の当選役
let currentYaku = null;

// リールスタート時
function startReels() {
  currentYaku = lotteryYaku(currentSetting);
  console.log("今回の子役:", currentYaku);
  return currentYaku;
  // → このあと currentYaku に応じた停止位置を指定する処理を入れる
}
