// 飲み会ゲーム集 - ゲーム一覧の設定ファイル
//
// 新しいゲームを追加する手順:
// 1. games/ フォルダに新しいゲームの html ファイルを追加する
// 2. 下の配列に、そのゲームの情報を1オブジェクト追加する
// 3. git add / git commit / git push すれば GitHub Pages に自動反映される
//
// 各項目の意味:
//   id       : 半角英数字のユニークなID(他のゲームと重複しないこと)
//   title    : ゲーム選択画面に表示されるタイトル
//   tagline  : ゲームの一言説明
//   emoji    : カードに表示するアイコン代わりの絵文字
//   accent   : カードのテーマカラー(そのゲーム自身のHTML内の --accent と合わせると統一感が出る)
//   file     : games/ からの相対パス
//
// ※ メニューには、この配列の並び順どおりに表示される。

window.GAMES = [
  {
    id: 'ecohiiki-roulette',
    title: 'えこひいきルーレット',
    tagline: '誰か1人だけ当たる確率アップ、誰か1人だけ当たったら2杯。',
    emoji: '🎯',
    accent: '#FF6B5B',
    file: 'games/ecohiiki-roulette.html'
  },
  {
    id: 'chinchiro',
    title: 'チンチロ',
    tagline: 'サイコロをお椀に投げ入れて出目を決める。',
    emoji: '🎲',
    accent: '#E8C24A',
    file: 'games/chinchiro.html'
  },
  {
    id: 'mine-babanuki',
    title: 'マインスイーパ',
    tagline: 'マスを順にめくる。地雷はたった1つ。引いたら、暗転。',
    emoji: '🚩',
    accent: '#5FD0A8',
    file: 'games/mine-babanuki.html'
  },
  {
    id: 'last-tap',
    title: '秒数ぴった',
    tagline: '指を置いて、目標の秒数で離せ。いちばんズレた人が飲む。',
    emoji: '⏱️',
    accent: '#8B8FF0',
    file: 'games/last-tap.html'
  },
  {
    id: 'five-game',
    title: 'ファイブゲーム',
    tagline: '5つのルールを同時に守れ。1つでも破ったらアウト。',
    emoji: '✋',
    accent: '#E8C24A',
    file: 'games/five-game.html'
  },
  {
    id: 'high-low',
    title: 'ハイ&ロー',
    tagline: '次のカードは今より強い?弱い?トランプ1デッキで対戦。',
    emoji: '🃏',
    accent: '#C8283C',
    file: 'games/high-low.html'
  },
  {
    id: 'bomb-tap',
    title: '爆弾タップゲーム',
    tagline: '爆発までのタップ回数はランダム。持っていたら負け。',
    emoji: '💣',
    accent: '#FF5A45',
    file: 'games/bomb-tap.html'
  },
  {
    id: 'horse-race',
    title: '競馬',
    tagline: '頭数を決めてスタート。ビリになった馬の番号を発表。',
    emoji: '🐎',
    accent: '#5BAE6B',
    file: 'games/horse-race.html'
  },
  {
    id: 'nanja-monja',
    title: 'なんじゃもんじゃ',
    tagline: '得体の知れない生物に名付けて、再登場したら早い者勝ち。',
    emoji: '👾',
    accent: '#C792EA',
    file: 'games/nanja-monja.html'
  },
  {
    id: 'kankaku-narabe',
    title: '感覚ならべ',
    tagline: 'お題に合う言葉だけで数字を伝えて、小さい順に並ぶ。いちばんズレた人が飲む。',
    emoji: '📏',
    accent: '#F17FB1',
    file: 'games/kankaku-narabe.html'
  },
  {
    id: 'itsuwari-tasuuketsu',
    title: '偽りの多数決',
    tagline: 'GO!!の合図で指の本数を出す。「みんなが選びそうな答え」から外れた人が飲む。',
    emoji: '🗳️',
    accent: '#4FC3D9',
    file: 'games/itsuwari-tasuuketsu.html'
  },
  {
    id: 'kanpai-gacha',
    title: '乾杯ガチャ',
    tagline: 'ハンドルを回してカプセルを開ける。色が変わるほどレア。景品は飲み方の指示。',
    emoji: '🎰',
    accent: '#E5484D',
    file: 'games/kanpai-gacha.html'
  },
  {
    id: 'seno-kaburi',
    title: 'せーのかぶり',
    tagline: 'お題に「せーの」で同時に答える。かぶったら飲む。たまに逆。',
    emoji: '🗣️',
    accent: '#4FA3E0',
    file: 'games/seno-kaburi.html'
  },
  {
    id: 'yubi-count',
    title: '指ルーレット',
    tagline: 'スタート役と向きを決め、指の合計の数だけ数えて指さし。最後に当たった人が飲む。',
    emoji: '☝️',
    accent: '#59C28A',
    file: 'games/yubi-count.html'
  },
  {
    id: 'shimei-tehai',
    title: '指名手配',
    tagline: '「この中で一番○○な人」を全員で同時に指さす。一番指された人が飲む。',
    emoji: '🕵️',
    accent: '#B3261E',
    file: 'games/shimei-tehai.html'
  },
  {
    id: 'kinku-time',
    title: '禁句タイム',
    tagline: '卓に置きっぱなし。禁句を言ったら飲む。画面が勝手に入れ替えや縛りを宣告。',
    emoji: '🚫',
    accent: '#E8E4DA',
    file: 'games/kinku-time.html'
  },
  {
    id: 'shirei-slot',
    title: '指令スロット',
    tagline: '4本のリールで「だれが・だれと・どうやって・どれだけ」の指令書が完成。',
    emoji: '📜',
    accent: '#B8261A',
    file: 'games/shirei-slot.html'
  },
  {
    id: 'vs-janken',
    title: '画面とじゃんけん',
    tagline: '全員が画面とじゃんけん。賭け方は毎回くじ引き。',
    emoji: '✌️',
    accent: '#FFD36B',
    file: 'games/vs-janken.html'
  },
  {
    id: 'dotchi-ha',
    title: 'どっち派',
    tagline: '二択で多数派・少数派を決める。上はグー、下はパー。',
    emoji: '⚖️',
    accent: '#C8341F',
    file: 'games/dotchi-ha.html'
  },
  {
    id: 'bin-mawashi',
    title: '瓶回し',
    tagline: '画面の瓶を指ではじく。止まった先の人にお題札。向きは暗号論的乱数で一様。',
    emoji: '🍾',
    accent: '#D79A4A',
    file: 'games/bin-mawashi.html'
  },
  {
    id: 'near-pin',
    title: 'ニアピン',
    tagline: '数字のお題に「せーの」で答える。答えに一番遠い人などが飲む。',
    emoji: '🎯',
    accent: '#F2C94C',
    file: 'games/near-pin.html'
  },
  {
    id: 'nomi-derby',
    title: '飲みダービー',
    tagline: '1頭を選んで声に出す。勝率と最下位率を見て決める。最下位の馬を選んだ人が飲む。実況つき。',
    emoji: '🏇',
    accent: '#FFB627',
    file: 'games/nomi-derby.html'
  },
  {
    id: 'unmei-roulette',
    title: '運命ルーレット',
    tagline: '店を出たあとの行き先を運命で決める。全員に拒否権が1回ずつ。決まったら全員が従う。',
    emoji: '🔮',
    accent: '#E8B84A',
    file: 'games/unmei-roulette.html'
  }

  // 新しいゲームはこの下に追加していく
  // {
  //   id: 'new-game',
  //   title: '新しいゲーム名',
  //   tagline: '一言説明',
  //   emoji: '🎲',
  //   accent: '#XXXXXX',
  //   file: 'games/new-game.html'
  // }
];

// ------------------------------------------------------------
// オンライン版(開発中)。各自のスマホで遊ぶ。上の安定版(window.GAMES)とは別枠で、メニューの下段に表示される。
// ------------------------------------------------------------
window.ONLINE_GAMES = [
  {
    id: 'online-lobby',
    title: 'オンライン ロビー',
    tagline: 'QRで1度参加すれば、ワードウルフ・最小ユニーク・秘密指名ゲーム・感覚ならべ・我慢くらべ入札・チキンレース・インディアンポーカー・メダル落とし4目並べ・ワンナイト人狼を選んで遊べる。',
    emoji: '📱',
    accent: '#4FC3D9',
    file: 'online/index.html'
  }
];
