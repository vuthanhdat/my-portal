export type OmikujiRankId =
  | 'daikichi'
  | 'chukichi'
  | 'shokichi'
  | 'kichi'
  | 'suekichi'
  | 'kyo'
  | 'daikyo'

export type OmikujiTier = 'high' | 'mid' | 'caution'

export interface BilingualText {
  ja: string
  vi: string
}

export interface OmikujiRankMeta {
  id: OmikujiRankId
  kanji: string
  reading: string
  vi: string
  tier: OmikujiTier
  weight: number
  accentClass: string
  badgeClass: string
}

export interface LuckyColorItem {
  ja: string
  vi: string
  hex: string
}

export interface OmikujiFortune {
  dateKey: string
  slipNumber: number
  rankId: OmikujiRankId
  verse: BilingualText
  work: BilingualText
  finance: BilingualText
  health: BilingualText
  relation: BilingualText
  luckyColor: LuckyColorItem
  luckyAction: BilingualText
  tied?: boolean
}

export const OMIKUJI_RANKS: OmikujiRankMeta[] = [
  {
    id: 'daikichi',
    kanji: '大吉',
    reading: 'だいきち',
    vi: 'Đại Cát',
    tier: 'high',
    weight: 12,
    accentClass: 'text-rose-700 dark:text-rose-300',
    badgeClass: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-400/40',
  },
  {
    id: 'chukichi',
    kanji: '中吉',
    reading: 'ちゅうきち',
    vi: 'Trung Cát',
    tier: 'high',
    weight: 22,
    accentClass: 'text-amber-700 dark:text-amber-300',
    badgeClass: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-400/40',
  },
  {
    id: 'shokichi',
    kanji: '小吉',
    reading: 'しょうきち',
    vi: 'Tiểu Cát',
    tier: 'mid',
    weight: 24,
    accentClass: 'text-emerald-700 dark:text-emerald-300',
    badgeClass: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-400/40',
  },
  {
    id: 'kichi',
    kanji: '吉',
    reading: 'きち',
    vi: 'Cát',
    tier: 'mid',
    weight: 20,
    accentClass: 'text-teal-700 dark:text-teal-300',
    badgeClass: 'bg-teal-500/15 text-teal-800 dark:text-teal-300 border-teal-400/40',
  },
  {
    id: 'suekichi',
    kanji: '末吉',
    reading: 'すえきち',
    vi: 'Mạt Cát',
    tier: 'mid',
    weight: 14,
    accentClass: 'text-sky-700 dark:text-sky-300',
    badgeClass: 'bg-sky-500/15 text-sky-800 dark:text-sky-300 border-sky-400/40',
  },
  {
    id: 'kyo',
    kanji: '凶',
    reading: 'きょう',
    vi: 'Hung',
    tier: 'caution',
    weight: 6,
    accentClass: 'text-stone-700 dark:text-stone-300',
    badgeClass: 'bg-stone-500/15 text-stone-700 dark:text-stone-300 border-stone-400/40',
  },
  {
    id: 'daikyo',
    kanji: '大凶',
    reading: 'だいきょう',
    vi: 'Đại Hung',
    tier: 'caution',
    weight: 2,
    accentClass: 'text-stone-800 dark:text-stone-200',
    badgeClass: 'bg-stone-600/20 text-stone-800 dark:text-stone-200 border-stone-500/40',
  },
]

export function getOmikujiRank(id: OmikujiRankId): OmikujiRankMeta {
  return OMIKUJI_RANKS.find((r) => r.id === id) ?? OMIKUJI_RANKS[3]
}

const VERSES: Record<OmikujiTier, BilingualText[]> = {
  high: [
    {
      ja: '朝霧が晴れ、遠くの山並みまでくっきりと見える日。',
      vi: 'Sương sớm tan dần, tầm nhìn sáng rõ tới tận dãy núi xa — thuận lợi để bắt đầu điều quan trọng.',
    },
    {
      ja: '静かな水に月が映るように、落ち着いた心が良い結果を引き寄せる。',
      vi: 'Như trăng in đáy nước lặng, tâm trí bình tĩnh hôm nay sẽ tự nhiên kéo về kết quả tốt đẹp.',
    },
    {
      ja: '蒔いた種に確かな芽が出る時。積み重ねを信じて進もう。',
      vi: 'Hạt giống đã gieo bắt đầu nảy mầm — hãy tin vào những tích lũy bền bỉ của mình.',
    },
    {
      ja: '追い風が吹く一日。迷わず最初の一歩を踏み出すと道が開ける。',
      vi: 'Gió thuận đang thổi — đừng chần chừ, bước đi đầu tiên sẽ mở ra cả đoạn đường phía trước.',
    },
    {
      ja: '小さな工夫が大きな実りにつながる、澄んだ春の光のような日。',
      vi: 'Một cải tiến nhỏ hôm nay có thể tạo ra trái ngọt lớn, trong trẻo như nắng xuân đầu ngày.',
    },
  ],
  mid: [
    {
      ja: '急がば回れ。丁寧な一歩が結局いちばんの近道になる。',
      vi: 'Muốn nhanh thì cứ từ từ — từng bước chỉn chu rốt cuộc lại là con đường ngắn nhất.',
    },
    {
      ja: '雲の間から柔らかな光が差すように、焦らず待てば流れが整う。',
      vi: 'Như nắng dịu xuyên qua mây, giữ nhịp đều và kiên nhẫn thì mọi việc sẽ dần vào guồng.',
    },
    {
      ja: '足元を整える日。派手さよりも、静かな継続が力になる。',
      vi: 'Ngày để củng cố nền tảng — sự bền bỉ thầm lặng hôm nay đáng giá hơn mọi bước nhảy vội.',
    },
    {
      ja: '小さな違和感に気づけたら、それだけで今日は十分に良い日。',
      vi: 'Chỉ cần tinh ý nhận ra và chỉnh sửa một chi tiết nhỏ, hôm nay đã là một ngày trọn vẹn.',
    },
    {
      ja: '季節が少しずつ移ろうように、変化は静かに良い方向へ進んでいる。',
      vi: 'Như mùa đổi trong lặng lẽ, mọi thay đổi vẫn đang âm thầm dịch chuyển theo hướng tích cực.',
    },
  ],
  caution: [
    {
      ja: '雨の日は傘をさして歩けばいい。無理に走らず、心を整える時。',
      vi: 'Ngày mưa chỉ cần mở ô đi chậm lại — không cần ép mình chạy nhanh, hãy giữ sự tỉnh táo.',
    },
    {
      ja: '冬の土の下で根が伸びるように、表に出ない準備が未来を支える。',
      vi: 'Như rễ cây âm thầm lớn dưới đất mùa đông, sự chuẩn bị lặng lẽ hôm nay sẽ nâng đỡ ngày mai.',
    },
    {
      ja: '立ち止まって深呼吸すれば、見えていなかった選択肢に気づける。',
      vi: 'Dừng lại một nhịp và hít sâu, bạn sẽ thấy những lựa chọn mà lúc vội vàng dễ bỏ sót.',
    },
    {
      ja: '大きな決断は一晩寝かせて吉。今日は守りと確認を大切に。',
      vi: 'Quyết định lớn nên để qua một đêm — hôm nay ưu tiên phòng thủ và rà soát kỹ lưỡng.',
    },
  ],
}

const WORK_ADVICE: Record<OmikujiTier, BilingualText[]> = {
  high: [
    {
      ja: '思考が冴えている。最も難しい課題を午前中に片付けると勢いがつく。',
      vi: 'Đầu óc đang sáng rõ — xử lý dứt điểm việc khó nhất trước buổi trưa sẽ tạo đà rất tốt.',
    },
    {
      ja: '温めていたアイデアを形にする好機。完璧を待たずまず試作してみよう。',
      vi: 'Thời điểm đẹp để hiện thực hóa ý tưởng ấp ủ; đừng chờ hoàn hảo, cứ làm bản nháp đầu tiên.',
    },
    {
      ja: '集中力が高まりやすい日。通知を切って深い作業時間を確保すると吉。',
      vi: 'Khả năng tập trung cao — tắt bớt thông báo để dành một khung giờ làm việc sâu sẽ rất hiệu quả.',
    },
    {
      ja: '周囲との連携がスムーズ。短い共有や提案が予想以上に歓迎されそう。',
      vi: 'Phối hợp trôi chảy — một chia sẻ ngắn gọn hoặc đề xuất chủ động hôm nay dễ được đón nhận.',
    },
    {
      ja: '地道な改善が評価につながる時。細部の仕上げに少しだけこだわる価値あり。',
      vi: 'Sự chỉn chu sẽ ghi điểm rõ rệt — dành thêm chút tâm sức cho chi tiết cuối sẽ rất đáng giá.',
    },
  ],
  mid: [
    {
      ja: 'タスクを3つに絞ると迷いが減る。同時進行より一つずつ完了させよう。',
      vi: 'Gom gọn lại đúng 3 việc quan trọng nhất; làm xong dứt điểm từng việc tốt hơn làm dàn trải.',
    },
    {
      ja: '派手な成果より、ルーティンや整理整頓が後の効率を大きく上げてくれる。',
      vi: 'Đừng chạy theo kết quả ồn ào — dọn dẹp tài liệu và giữ nhịp đều hôm nay sẽ tiết kiệm rất nhiều thời gian sau này.',
    },
    {
      ja: '詰まったら画面から離れてメモに書き出すと、意外とあっさり解決する。',
      vi: 'Nếu gặp điểm nghẽn, hãy rời màn hình viết ngắn ra giấy — hướng giải quyết sẽ hiện ra nhanh hơn.',
    },
    {
      ja: '学びの吸収が良い日。気になっていた記事や本を少しだけでも読むとヒントあり。',
      vi: 'Khả năng tiếp thu tốt — đọc thêm vài trang sách hoặc tài liệu đang để dành sẽ có gợi ý hay.',
    },
    {
      ja: '予定を詰め込みすぎないのがコツ。余白を残すほど質が安定する。',
      vi: 'Đừng xếp lịch quá dày; giữ lại khoảng thở giữa các đầu việc sẽ giúp chất lượng ổn định hơn.',
    },
  ],
  caution: [
    {
      ja: '急いで出した結論ほど見直しが必要になりやすい。送信前の再確認を丁寧に。',
      vi: 'Càng vội chốt càng dễ phải làm lại — kiểm tra kỹ một lượt trước khi gửi hoặc triển khai.',
    },
    {
      ja: '進みが遅く感じても焦らなくて大丈夫。小さなバグや漏れを潰す日に向いている。',
      vi: 'Nếu tiến độ hơi chậm cũng đừng sốt ruột — hôm nay rất hợp để rà soát lỗi nhỏ và dọn nợ kỹ thuật.',
    },
    {
      ja: '新しいことを増やすより、今ある作業を安全に畳むことを優先すると安心。',
      vi: 'Hạn chế ôm thêm đầu việc mới; ưu tiên hoàn tất gọn gàng những gì đang dang dở.',
    },
    {
      ja: '予想外の割り込みがあっても落ち着いて優先順位を引き直せば問題なし。',
      vi: 'Nếu có việc phát sinh bất ngờ, chỉ cần bình tĩnh sắp xếp lại thứ tự ưu tiên là ổn.',
    },
  ],
}

const FINANCE_ADVICE: Record<OmikujiTier, BilingualText[]> = {
  high: [
    {
      ja: '長期の視点が冴える日。目先の値動きより本質的な価値を見極めると吉。',
      vi: 'Góc nhìn dài hạn rất sáng — tập trung vào giá trị nội tại thay vì nhiễu động ngắn hạn.',
    },
    {
      ja: '自己投資や道具のアップデートに良い巡り合わせ。長く使えるものを選ぼう。',
      vi: 'Thuận lợi cho việc đầu tư vào kiến thức hoặc công cụ dùng lâu dài phục vụ công việc.',
    },
    {
      ja: '数字の整理がはかどる。ポートフォリオや家計を軽く見直すと良い気づきあり。',
      vi: 'Rất hợp để rà lại danh mục hoặc kế hoạch tài chính — bạn dễ nhận ra điểm tối ưu hay.',
    },
    {
      ja: '規律ある判断が実を結ぶ時。事前に決めたルール通りに動くのがいちばん強い。',
      vi: 'Kỷ luật phát huy tác dụng — bám sát nguyên tắc đã đặt sẵn luôn là lợi thế lớn nhất.',
    },
  ],
  mid: [
    {
      ja: '焦って飛び乗る必要なし。静観と情報収集に徹する方が結果的に得をする。',
      vi: 'Không cần vội FOMO — kiên nhẫn quan sát và thu thập dữ liệu kỹ sẽ có lợi hơn nhiều.',
    },
    {
      ja: '小さな固定費や不要なサブスクを見直すと、思った以上にスッキリする。',
      vi: 'Rà lại các khoản chi nhỏ định kỳ hoặc gói dịch vụ ít dùng sẽ giúp dòng tiền gọn gàng hơn.',
    },
    {
      ja: '収支のバランスは穏やか。衝動買いだけ一呼吸おいて考えれば安心。',
      vi: 'Tài chính ở trạng thái cân bằng — chỉ cần dừng vài giây trước các khoản mua cảm tính là ổn.',
    },
    {
      ja: '良い話ほど根拠を数字で確かめる習慣が、長い目で見て資産を守ってくれる。',
      vi: 'Thói quen kiểm chứng mọi nhận định bằng số liệu thực tế luôn là lá chắn tốt nhất cho tài sản.',
    },
  ],
  caution: [
    {
      ja: '感情が揺れている時の売買や大きな出費は控えめに。今日は現金と余力を守る日。',
      vi: 'Tránh giao dịch hay chi tiêu lớn lúc tâm lý chưa thật vững — hôm nay ưu tiên giữ biên an toàn.',
    },
    {
      ja: '「今すぐ買わないと損」と感じる時ほど一度ブラウザを閉じて冷静になろう。',
      vi: 'Càng thấy cảm giác "không mua ngay kẻo lỡ" thì càng nên đóng tab lại hít thở một nhịp.',
    },
    {
      ja: '明細や条件の細かい文字を見落としやすい日。契約や決済は落ち着いて確認を。',
      vi: 'Dễ bỏ sót chi tiết nhỏ khi thanh toán hoặc xem điều khoản — đọc kỹ từng con số trước khi xác nhận.',
    },
  ],
}

const HEALTH_ADVICE: Record<OmikujiTier, BilingualText[]> = {
  high: [
    {
      ja: '心身の巡りが良い日。軽い散歩やストレッチを足すとさらに快調になる。',
      vi: 'Năng lượng cơ thể đang tốt — thêm 15 phút đi bộ hoặc giãn cơ nhẹ sẽ càng sảng khoái.',
    },
    {
      ja: '集中しすぎて水分補給を忘れがち。手元に温かい飲み物を置いておくと◎。',
      vi: 'Mải làm việc dễ quên uống nước — để sẵn một cốc nước hoặc trà ấm ngay trên bàn nhé.',
    },
    {
      ja: '夜の睡眠の質が明日のパフォーマンスを決める。就寝前は画面を少し早めに閉じよう。',
      vi: 'Giấc ngủ tối nay quyết định phong độ ngày mai — giảm màn hình sớm hơn một chút trước khi ngủ.',
    },
  ],
  mid: [
    {
      ja: '目と肩に疲れが溜まりやすい。1時間に一度、遠くを眺めて肩を回そう。',
      vi: 'Mắt và vai gáy dễ mỏi nếu ngồi liền mạch — mỗi tiếng nhớ nhìn xa 20 giây và xoay nhẹ vai.',
    },
    {
      ja: '午後の眠気にはコーヒーを増やすより、5分の深呼吸か短い仮眠が効く。',
      vi: 'Nếu chiều hơi oải, 5 phút hít thở sâu hoặc chợp mắt ngắn hiệu quả hơn uống thêm cữ cà phê.',
    },
    {
      ja: '食事のリズムを整えると集中力も安定する。温かい汁物があると心がほぐれる。',
      vi: 'Ăn đúng bữa giúp giữ năng lượng ổn định suốt ngày — một món ấm nóng sẽ rất dễ chịu.',
    },
  ],
  caution: [
    {
      ja: '少し疲れが表に出やすい日。無理に夜更かしせず、意識的に休息を優先して。',
      vi: 'Cơ thể có thể hơi thấm mệt — tránh thức khuya cố sức, chủ động nghỉ sớm để hồi pin.',
    },
    {
      ja: '姿勢が前かがみになりがち。背筋を伸ばしてゆっくり息を吐くだけでも楽になる。',
      vi: 'Dễ bị gù lưng khi tập trung cao — chỉnh lại tư thế ngồi và thở chậm ra sẽ thấy nhẹ người ngay.',
    },
    {
      ja: '冷えや乾燥に注意。こまめな水分補給と温かいシャワーで疲れを流そう。',
      vi: 'Chú ý giữ ấm và uống đủ nước; tắm nước ấm cuối ngày sẽ giúp xả hết căng thẳng.',
    },
  ],
}

const RELATION_ADVICE: Record<OmikujiTier, BilingualText[]> = {
  high: [
    {
      ja: '何気ない一言が相手に喜ばれる日。感謝は短い言葉でもそのまま伝えてみて。',
      vi: 'Một lời cảm ơn ngắn gọn hôm nay có thể mang lại năng lượng rất tích cực cho người đối diện.',
    },
    {
      ja: '久しく連絡していない人に軽く近況を送ると、心地よい会話が広がりそう。',
      vi: 'Chủ động hỏi thăm nhẹ một người quen lâu chưa trò chuyện dễ mở ra cuộc nói chuyện thú vị.',
    },
    {
      ja: '相手の話を最後まで聞く姿勢が信頼を深める。良い縁は丁寧な対話から。',
      vi: 'Lắng nghe trọn vẹn giúp xây dựng sự tin cậy rất tự nhiên — duyên lành bắt đầu từ sự chân thành.',
    },
  ],
  mid: [
    {
      ja: '自分のペースを保ちつつ、必要な連絡だけは早めに返すと気持ちが軽い。',
      vi: 'Giữ không gian riêng cho mình nhưng phản hồi sớm các tin nhắn quan trọng sẽ thấy rất nhẹ đầu.',
    },
    {
      ja: 'テキストだけでは温度感が伝わりにくいことも。大事な話は少し言葉を足して丁寧に。',
      vi: 'Nhắn tin đôi khi thiếu sắc thái — với chuyện quan trọng, thêm một câu mềm mỏng sẽ tránh hiểu nhầm.',
    },
    {
      ja: '一人の時間も大切なご縁の一部。静かに自分と向き合うひとときを楽しもう。',
      vi: 'Thời gian ở một mình cũng rất quý — tận hưởng khoảnh khắc yên tĩnh để lắng nghe chính mình.',
    },
  ],
  caution: [
    {
      ja: '疲れている時は言葉が少し強くなりがち。返事を急がず一呼吸おくと丸く収まる。',
      vi: 'Lúc mệt câu chữ dễ hơi sắc — dừng lại một nhịp trước khi trả lời sẽ giúp mọi chuyện êm đẹp hơn.',
    },
    {
      ja: '相手の反応を深読みしすぎなくて大丈夫。事実だけシンプルに受け止めよう。',
      vi: 'Đừng suy diễn quá nhiều về phản ứng của người khác — cứ nhìn mọi việc đơn giản theo thực tế.',
    },
  ],
}

const LUCKY_COLORS: LuckyColorItem[] = [
  { ja: '抹茶色', vi: 'Xanh Matcha', hex: '#34d399' },
  { ja: '桜色', vi: 'Hồng Sakura', hex: '#f472b6' },
  { ja: '藍色', vi: 'Xanh Chàm Indigo', hex: '#4f46e5' },
  { ja: '琥珀色', vi: 'Vàng Hổ Phách', hex: '#f59e0b' },
  { ja: '茜色', vi: 'Đỏ Hoàng Hôn', hex: '#e11d48' },
  { ja: '空色', vi: 'Xanh Trời', hex: '#38bdf8' },
  { ja: '藤色', vi: 'Tím Tử Đằng', hex: '#a855f7' },
  { ja: '生成り', vi: 'Trắng Giấy Washi', hex: '#d6d3d1' },
]

const LUCKY_ACTIONS: BilingualText[] = [
  { ja: '温かいお茶を一杯', vi: 'Thưởng thức một tách trà ấm' },
  { ja: '15分の散歩と深呼吸', vi: 'Đi dạo 15 phút & hít thở sâu' },
  { ja: '本を10ページ読む', vi: 'Đọc thong thả 10 trang sách' },
  { ja: '机の上を少し整える', vi: 'Dọn gọn góc bàn làm việc' },
  { ja: '空を1分だけ見上げる', vi: 'Ngẩng nhìn bầu trời 1 phút' },
  { ja: '手書きでメモを取る', vi: 'Viết tay vài dòng ghi chú' },
  { ja: '好きな音楽を1曲聴く', vi: 'Nghe trọn một bản nhạc yêu thích' },
  { ja: '早めに画面を閉じる', vi: 'Nghỉ mắt sớm hơn thường lệ' },
]

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function rollWeightedRank(): OmikujiRankMeta {
  const total = OMIKUJI_RANKS.reduce((sum, r) => sum + r.weight, 0)
  let roll = Math.random() * total
  for (const r of OMIKUJI_RANKS) {
    roll -= r.weight
    if (roll <= 0) return r
  }
  return OMIKUJI_RANKS[3]
}

export function getLocalDateKey(): string {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function drawRandomOmikuji(dateKey = getLocalDateKey()): OmikujiFortune {
  const rank = rollWeightedRank()
  const tier = rank.tier
  return {
    dateKey,
    slipNumber: 1 + Math.floor(Math.random() * 100),
    rankId: rank.id,
    verse: pick(VERSES[tier]),
    work: pick(WORK_ADVICE[tier]),
    finance: pick(FINANCE_ADVICE[tier]),
    health: pick(HEALTH_ADVICE[tier]),
    relation: pick(RELATION_ADVICE[tier]),
    luckyColor: pick(LUCKY_COLORS),
    luckyAction: pick(LUCKY_ACTIONS),
    tied: false,
  }
}
