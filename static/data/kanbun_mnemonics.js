// 漢文・超短暗唱例文＆紛らわしいペア対比データ
// canon_data.js とは分離して管理し、元HTML再抽出でも消えないようにする
window.CANON_KANBUN_MNEMONICS = {
  items: [
    // === 再読文字 (9) ===
    { id: "kanbun:mn:sai:0", sec: "sai", key: "未", cat: "再読文字", han: '<mark class="hl">未</mark>食', plain: "未食", yomi: "未だ食はず", tr: "まだ食べていない", rule: "未＋動詞 ＝ まだ〜ない（未実現の否定）" },
    { id: "kanbun:mn:sai:1", sec: "sai", key: "将", cat: "再読文字", han: '<mark class="hl">将</mark>寝', plain: "将寝", yomi: "将に寝んとす", tr: "今にも寝ようとしている", rule: "将＋動詞 ＝ 今にも〜しようとする" },
    { id: "kanbun:mn:sai:2", sec: "sai", key: "且", cat: "再読文字", han: '<mark class="hl">且</mark>降', plain: "且降", yomi: "且に降らんとす", tr: "今にも降りそうだ", rule: "且＋動詞 ＝ 今にも〜しようとする（将と同じ）" },
    { id: "kanbun:mn:sai:3", sec: "sai", key: "当", cat: "再読文字", han: '<mark class="hl">当</mark>学', plain: "当学", yomi: "当に学ぶべし", tr: "当然学ぶべきだ", rule: "当＋動詞 ＝ 当然〜すべきだ（道理・義務）" },
    { id: "kanbun:mn:sai:4", sec: "sai", key: "応", cat: "再読文字", han: '<mark class="hl">応</mark>勝', plain: "応勝", yomi: "応に勝つべし", tr: "きっと勝つだろう", rule: "応＋動詞 ＝ きっと〜だろう（推量・当然）" },
    { id: "kanbun:mn:sai:5", sec: "sai", key: "須", cat: "再読文字", han: '<mark class="hl">須</mark>寝', plain: "須寝", yomi: "須らく寝ぬべし", tr: "ぜひ寝る必要がある", rule: "須＋動詞 ＝ ぜひ〜する必要がある" },
    { id: "kanbun:mn:sai:6", sec: "sai", key: "宜", cat: "再読文字", han: '<mark class="hl">宜</mark>休', plain: "宜休", yomi: "宜しく休むべし", tr: "休むのがよい", rule: "宜＋動詞 ＝ 〜するのがよい（適当・勧め）" },
    { id: "kanbun:mn:sai:7", sec: "sai", key: "猶", cat: "再読文字", han: '<mark class="hl">猶</mark>夢', plain: "猶夢", yomi: "猶ほ夢のごとし", tr: "ちょうど夢のようだ", rule: "猶＋名詞 ＝ ちょうど〜のようだ（比況）" },
    { id: "kanbun:mn:sai:8", sec: "sai", key: "盍", cat: "再読文字", han: '<mark class="hl">盍</mark>行', plain: "盍行", yomi: "盍ぞ行かざる", tr: "どうして行かないのか（行ったらいいのに）", rule: "盍＋動詞 ＝ どうして〜しないのか（勧誘・反語）" },

    // === 否定 (9) ===
    { id: "kanbun:mn:ku:0", sec: "kuho", key: "不〜・弗〜", cat: "否定", han: '<mark class="hl">不</mark>食', plain: "不食", yomi: "食はず", tr: "食べない", rule: "不＋動詞・形容詞 ＝ 〜ない（用言の否定）" },
    { id: "kanbun:mn:ku:1", sec: "kuho", key: "非〜・匪〜", cat: "否定", han: '<mark class="hl">非</mark>犬', plain: "非犬", yomi: "犬にあらず", tr: "犬ではない", rule: "非＋名詞 ＝ 〜ではない（体言の否定）" },
    { id: "kanbun:mn:ku:2", sec: "kuho", key: "無〜・莫〜・亡〜", cat: "否定", han: '<mark class="hl">無</mark>金', plain: "無金", yomi: "金無し", tr: "お金がない", rule: "無＋名詞 ＝ 〜がない（存在の否定）" },
    { id: "kanbun:mn:ku:3", sec: "kuho", key: "未〜", cat: "否定", han: '<mark class="hl">未</mark>来', plain: "未来", yomi: "未だ来たらず", tr: "まだ来ていない", rule: "未＋動詞 ＝ まだ〜ない（再読文字）" },
    { id: "kanbun:mn:ku:4", sec: "kuho", key: "不能〜・不得〜", cat: "否定", han: '<mark class="hl">不能</mark>飛', plain: "不能飛", yomi: "飛ぶこと能はず", tr: "飛ぶことができない", rule: "不能＋動詞 ＝ 〜できない（不可能）" },
    { id: "kanbun:mn:ku:5", sec: "kuho", key: "不敢〜", cat: "否定", han: '<mark class="hl">不敢</mark>食', plain: "不敢食", yomi: "敢へて食はず", tr: "決して食べない（進んで食べようとはしない）", rule: "不敢＋動詞 ＝ 決して〜しない（進んで〜しようとはしない）" },
    { id: "kanbun:mn:ku:6", sec: "kuho", key: "不復〜", cat: "否定", han: '<mark class="hl">不復</mark>来', plain: "不復来", yomi: "復た来たらず", tr: "二度と来ない", rule: "不復＋動詞 ＝ 二度と〜ない" },
    { id: "kanbun:mn:ku:7", sec: "kuho", key: "不可勝〜", cat: "否定", han: '<mark class="hl">不可勝</mark>数', plain: "不可勝数", yomi: "勝げて数ふべからず", tr: "数えきれない", rule: "不可勝＋動詞 ＝ 勝げて〜べからず（〜しきれないほど多い）" },
    { id: "kanbun:mn:ku:8", sec: "kuho", key: "無A無B", cat: "否定", han: '<mark class="hl">無</mark>昼<mark class="hl">無</mark>夜', plain: "無昼無夜", yomi: "昼と無く夜と無く", tr: "昼も夜もなく（ずっと）", rule: "無A無B ＝ AもBもなく" },

    // === 部分否定・全部否定 (4) ===
    { id: "kanbun:mn:ku:9", sec: "kuho", key: "不必〜", cat: "部分・全部否定", han: '<mark class="hl">不必</mark>勝', plain: "不必勝", yomi: "必ずしも勝たず", tr: "勝つとは限らない", rule: "不＋副詞 ＝ 部分否定（必ずしも〜ない）" },
    { id: "kanbun:mn:ku:10", sec: "kuho", key: "必不〜", cat: "部分・全部否定", han: '<mark class="hl">必不</mark>勝', plain: "必不勝", yomi: "必ず勝たず", tr: "絶対に勝たない", rule: "副詞＋不 ＝ 全部否定（絶対に〜ない）" },
    { id: "kanbun:mn:ku:11", sec: "kuho", key: "不常〜・不倶〜", cat: "部分・全部否定", han: '<mark class="hl">不常</mark>晴', plain: "不常晴", yomi: "常には晴れず", tr: "いつも晴れるとは限らない", rule: "不＋常 ＝ 部分否定（いつも〜とは限らない）" },
    { id: "kanbun:mn:ku:12", sec: "kuho", key: "常不〜・倶不〜", cat: "部分・全部否定", han: '<mark class="hl">常不</mark>晴', plain: "常不晴", yomi: "常に晴れず", tr: "いつも晴れない", rule: "常＋不 ＝ 全部否定（いつも〜ない）" },

    // === 二重否定 (11) ===
    { id: "kanbun:mn:ku:13", sec: "kuho", key: "無不〜・莫不〜", cat: "二重否定", han: '<mark class="hl">無不</mark>笑', plain: "無不笑", yomi: "笑はざるは無し", tr: "笑わない人はいない（みんな笑う）", rule: "無不＋動詞 ＝ 〜しないものはない（強い全肯定）" },
    { id: "kanbun:mn:ku:14", sec: "kuho", key: "非不〜", cat: "二重否定", han: '<mark class="hl">非不</mark>好', plain: "非不好", yomi: "好まざるにあらず", tr: "好きでないわけではない", rule: "非不〜 ＝ 〜ないわけではない（控えめな肯定）" },
    { id: "kanbun:mn:ku:15", sec: "kuho", key: "無非〜・莫非〜", cat: "二重否定", han: '<mark class="hl">無非</mark>猫', plain: "無非猫", yomi: "猫にあらざるは無し", tr: "猫でないものはない（全部猫だ）", rule: "無非＋名詞 ＝ 〜でないものはない（すべて〜だ）" },
    { id: "kanbun:mn:ku:16", sec: "kuho", key: "非無〜", cat: "二重否定", han: '<mark class="hl">非無</mark>金', plain: "非無金", yomi: "金無きにあらず", tr: "お金がないわけではない（少しはある）", rule: "非無＋名詞 ＝ 〜がないわけではない" },
    { id: "kanbun:mn:ku:17", sec: "kuho", key: "無A而不B・無A而無B", cat: "二重否定", han: '<mark class="hl">無</mark>日<mark class="hl">而不</mark>学', plain: "無日而不学", yomi: "日として学ばざるは無し", tr: "勉強しない日はない（毎日勉強する）", rule: "無A而不B ＝ AとしてBしないものはない" },
    { id: "kanbun:mn:ku:18", sec: "kuho", key: "不可不〜", cat: "二重否定", han: '<mark class="hl">不可不</mark>寝', plain: "不可不寝", yomi: "寝ざるべからず", tr: "寝なければならない", rule: "不可不＋動詞 ＝ 〜なければならない（強い義務）" },
    { id: "kanbun:mn:ku:19", sec: "kuho", key: "不能不〜", cat: "二重否定", han: '<mark class="hl">不能不</mark>泣', plain: "不能不泣", yomi: "泣かざる能はず", tr: "泣かずにはいられない", rule: "不能不＋動詞 ＝ 〜せずにはいられない" },
    { id: "kanbun:mn:ku:20", sec: "kuho", key: "不得不〜", cat: "二重否定", han: '<mark class="hl">不得不</mark>行', plain: "不得不行", yomi: "行かざるを得ず", tr: "行かざるをえない", rule: "不得不＋動詞 ＝ 〜せざるをえない" },
    { id: "kanbun:mn:ku:21", sec: "kuho", key: "不必不〜", cat: "二重否定", han: '<mark class="hl">不必不</mark>勝', plain: "不必不勝", yomi: "必ずしも勝たずんばあらず", tr: "勝たないとは限らない（勝つこともある）", rule: "不必不〜 ＝ 〜ないとは限らない" },
    { id: "kanbun:mn:ku:22", sec: "kuho", key: "未嘗不〜・未嘗無〜", cat: "二重否定", han: '<mark class="hl">未嘗不</mark>笑', plain: "未嘗不笑", yomi: "未だ嘗て笑はずんばあらず", tr: "これまで笑わなかったことはない", rule: "未嘗不〜 ＝ 今まで〜なかったことはない" },
    { id: "kanbun:mn:ku:23", sec: "kuho", key: "不為不〜", cat: "二重否定", han: '<mark class="hl">不為不</mark>多', plain: "不為不多", yomi: "多からずと為さず", tr: "多くないとは言えない（かなり多い）", rule: "不為不〜 ＝ 〜ないとは言えない" },

    // === 禁止 (3) ===
    { id: "kanbun:mn:ku:24", sec: "kuho", key: "勿〜・毋〜・無〜・莫〜", cat: "禁止", han: '<mark class="hl">勿</mark>忘', plain: "勿忘", yomi: "忘るる勿れ", tr: "忘れてはいけない", rule: "勿＋動詞 ＝ 〜するな（禁止）" },
    { id: "kanbun:mn:ku:25", sec: "kuho", key: "無敢〜・勿敢〜", cat: "禁止", han: '<mark class="hl">勿敢</mark>言', plain: "勿敢言", yomi: "敢へて言ふこと勿れ", tr: "決して言ってはならない", rule: "勿敢＋動詞 ＝ 決して〜するな（強い禁止）" },
    { id: "kanbun:mn:ku:26", sec: "kuho", key: "不可〜", cat: "禁止", han: '<mark class="hl">不可</mark>入', plain: "不可入", yomi: "入るべからず", tr: "入ってはいけない", rule: "不可＋動詞 ＝ 〜してはいけない" },

    // === 疑問 (10) ===
    { id: "kanbun:mn:ku:27", sec: "kuho", key: "何〜・奚〜・胡〜", cat: "疑問", han: '<mark class="hl">何</mark>食', plain: "何食", yomi: "何をか食ふ", tr: "何を食べるのか", rule: "何＋動詞 ＝ 何を〜のか" },
    { id: "kanbun:mn:ku:28", sec: "kuho", key: "誰〜・孰〜", cat: "疑問", han: '<mark class="hl">誰</mark>来', plain: "誰来", yomi: "誰か来たる", tr: "誰が来るのか", rule: "誰＋動詞 ＝ 誰が〜のか" },
    { id: "kanbun:mn:ku:29", sec: "kuho", key: "安〜・焉〜・悪〜", cat: "疑問", han: '<mark class="hl">安</mark>在', plain: "安在", yomi: "安くにか在る", tr: "どこにあるのか", rule: "安＋動詞 ＝ どこに〜のか（疑問）" },
    { id: "kanbun:mn:ku:30", sec: "kuho", key: "何以〜", cat: "疑問", han: '<mark class="hl">何以</mark>知', plain: "何以知", yomi: "何を以てか知る", tr: "どうして知っているのか", rule: "何以＋動詞 ＝ 何によって・なぜ〜のか" },
    { id: "kanbun:mn:ku:31", sec: "kuho", key: "何故〜・何為〜", cat: "疑問", han: '<mark class="hl">何故</mark>泣', plain: "何故泣", yomi: "何の故にか泣く", tr: "なぜ泣いているのか", rule: "何故＋動詞 ＝ なぜ〜のか（理由）" },
    { id: "kanbun:mn:ku:32", sec: "kuho", key: "従何所〜・何所従〜", cat: "疑問", han: '<mark class="hl">従何所</mark>来', plain: "従何所来", yomi: "何れの所従り来たる", tr: "どこから来たのか", rule: "従何所 ＝ どこから" },
    { id: "kanbun:mn:ku:33", sec: "kuho", key: "幾何・幾時", cat: "疑問", han: '銭<mark class="hl">幾何</mark>', plain: "銭幾何", yomi: "銭幾何ぞ", tr: "お金はいくらか", rule: "幾何 ＝ どれほど・いくらか" },
    { id: "kanbun:mn:ku:34", sec: "kuho", key: "〜乎・〜哉・〜与・〜邪", cat: "疑問", han: '君行<mark class="hl">乎</mark>', plain: "君行乎", yomi: "君行くか", tr: "君は行くのか", rule: "文末の乎・哉・与・邪 ＝ 〜か（疑問）" },
    { id: "kanbun:mn:ku:35", sec: "kuho", key: "何如", cat: "疑問", han: '味<mark class="hl">何如</mark>', plain: "味何如", yomi: "味何如", tr: "味はどうですか", rule: "A何如 ＝ Aはどうか（状態を尋ねる）" },
    { id: "kanbun:mn:ku:36", sec: "kuho", key: "如何〜・奈何〜", cat: "疑問", han: '<mark class="hl">如何</mark>行', plain: "如何行", yomi: "如何にして行かん", tr: "どうやって行こうか", rule: "如何＋動詞 ＝ どうやって〜するか（方法）" },

    // === 反語 (11) ===
    { id: "kanbun:mn:ku:37", sec: "kuho", key: "豈〜乎", cat: "反語", han: '<mark class="hl">豈</mark>忘君<mark class="hl">乎</mark>', plain: "豈忘君乎", yomi: "豈に君を忘れんや", tr: "どうして君を忘れようか（忘れない）", rule: "豈〜乎 ＝ どうして〜か、いや〜ない" },
    { id: "kanbun:mn:ku:38", sec: "kuho", key: "安〜乎・焉〜哉", cat: "反語", han: '<mark class="hl">安</mark>知之<mark class="hl">乎</mark>', plain: "安知之乎", yomi: "安くんぞ之を知らんや", tr: "どうしてそれを知ろうか（知らない）", rule: "安〜乎 ＝ どうして〜か、いや〜ない" },
    { id: "kanbun:mn:ku:39", sec: "kuho", key: "何以〜乎・何為〜乎", cat: "反語", han: '<mark class="hl">何以</mark>恐<mark class="hl">乎</mark>', plain: "何以恐乎", yomi: "何を以てか恐れんや", tr: "どうして恐れようか（恐れない）", rule: "何以〜乎 ＝ どうして〜か、いや〜ない" },
    { id: "kanbun:mn:ku:40", sec: "kuho", key: "誰〜・孰〜(否定を伴う)", cat: "反語", han: '<mark class="hl">誰</mark>不愛猫', plain: "誰不愛猫", yomi: "誰か猫を愛せざらん", tr: "誰が猫を愛さないだろうか（みんな愛する）", rule: "誰不〜 ＝ 誰が〜ないだろうか（みんな〜する）" },
    { id: "kanbun:mn:ku:41", sec: "kuho", key: "如〜何・奈〜何", cat: "反語", han: '<mark class="hl">如</mark>雨<mark class="hl">何</mark>', plain: "如雨何", yomi: "雨を如何せん", tr: "雨をどうしようか（どうにもならない）", rule: "如A何 ＝ Aをどうしようか（どうにもならない）" },
    { id: "kanbun:mn:ku:42", sec: "kuho", key: "何必〜", cat: "反語", han: '<mark class="hl">何必</mark>急', plain: "何必急", yomi: "何ぞ必ずしも急がん", tr: "どうして急ぐ必要があろうか（急がなくてよい）", rule: "何必〜 ＝ どうして必ずしも〜か（〜しなくてよい）" },
    { id: "kanbun:mn:ku:43", sec: "kuho", key: "幾何・幾〜", cat: "反語", han: '残日<mark class="hl">幾何</mark>', plain: "残日幾何", yomi: "残日幾何ぞ", tr: "残りの日はどれほどあろうか（わずかだ）", rule: "幾何（反語） ＝ どれほどあろうか、いやわずかだ" },
    { id: "kanbun:mn:ku:44", sec: "kuho", key: "敢不〜乎", cat: "反語", han: '<mark class="hl">敢不</mark>食<mark class="hl">乎</mark>', plain: "敢不食乎", yomi: "敢へて食はざらんや", tr: "どうして食べないことがあろうか（絶対食べる）", rule: "敢不〜乎 ＝ どうして〜ないことがあろうか" },
    { id: "kanbun:mn:ku:45", sec: "kuho", key: "独〜乎", cat: "反語", han: '<mark class="hl">独</mark>君知<mark class="hl">乎</mark>', plain: "独君知乎", yomi: "独り君のみ知らんや", tr: "君だけが知っているだろうか（みんな知っている）", rule: "独〜乎 ＝ 〜だけだろうか（いや他にもある）" },
    { id: "kanbun:mn:ku:46", sec: "kuho", key: "〜可乎", cat: "反語", han: '遅刻<mark class="hl">可乎</mark>', plain: "遅刻可乎", yomi: "遅刻すべけんや", tr: "遅刻してよいだろうか（だめだ）", rule: "〜可乎 ＝ 〜してよいだろうか（いけない）" },
    { id: "kanbun:mn:ku:47", sec: "kuho", key: "盍〜", cat: "反語", han: '<mark class="hl">盍</mark>休', plain: "盍休", yomi: "盍ぞ休まざる", tr: "どうして休まないのか（休んだらどうだ）", rule: "盍＋動詞 ＝ どうして〜しないのか（勧誘）" },

    // === 詠嘆 (5) ===
    { id: "kanbun:mn:ku:48", sec: "kuho", key: "不亦〜乎", cat: "詠嘆", han: '<mark class="hl">不亦</mark>旨<mark class="hl">乎</mark>', plain: "不亦旨乎", yomi: "亦た旨からずや", tr: "なんと美味しいことか", rule: "不亦〜乎 ＝ なんと〜ではないか" },
    { id: "kanbun:mn:ku:49", sec: "kuho", key: "豈不〜乎", cat: "詠嘆", han: '<mark class="hl">豈不</mark>楽<mark class="hl">乎</mark>', plain: "豈不楽乎", yomi: "豈に楽しからずや", tr: "なんと楽しいことではないか", rule: "豈不〜乎 ＝ なんと〜ではないか（強い詠嘆）" },
    { id: "kanbun:mn:ku:50", sec: "kuho", key: "何其〜也", cat: "詠嘆", han: '<mark class="hl">何其</mark>早<mark class="hl">也</mark>', plain: "何其早也", yomi: "何ぞ其れ早きや", tr: "なんとまあ早いことだ", rule: "何其〜也 ＝ なんとまあ〜ことか" },
    { id: "kanbun:mn:ku:51", sec: "kuho", key: "嗚呼〜哉", cat: "詠嘆", han: '<mark class="hl">嗚呼</mark>寒<mark class="hl">哉</mark>', plain: "嗚呼寒哉", yomi: "嗚呼寒きかな", tr: "ああ、寒いことだなあ", rule: "嗚呼〜哉 ＝ ああ〜だなあ" },
    { id: "kanbun:mn:ku:52", sec: "kuho", key: "〜哉・〜矣・〜夫", cat: "詠嘆", han: '大<mark class="hl">哉</mark>海', plain: "大哉海", yomi: "大なるかな海", tr: "大きいことだなあ、海は", rule: "〜哉（倒置） ＝ 〜ことだなあ" },

    // === 使役 (2) ===
    { id: "kanbun:mn:ku:53", sec: "kuho", key: "使A〜・令A〜・教A〜・遣A〜", cat: "使役", han: '<mark class="hl">使</mark>犬走', plain: "使犬走", yomi: "犬をして走らしむ", tr: "犬を走らせる", rule: "使＋A＋動詞 ＝ Aに〜させる" },
    { id: "kanbun:mn:ku:54", sec: "kuho", key: "命A〜・召A〜・勧A〜", cat: "使役", han: '<mark class="hl">命</mark>弟買茶', plain: "命弟買茶", yomi: "弟に命じて茶を買はしむ", tr: "弟に命じてお茶を買わせる", rule: "命＋A＋動詞 ＝ Aに命じて〜させる" },

    // === 受身 (5) ===
    { id: "kanbun:mn:ku:55", sec: "kuho", key: "見〜・被〜", cat: "受身", han: '<mark class="hl">見</mark>笑', plain: "見笑", yomi: "笑はる", tr: "笑われる", rule: "見・被＋動詞 ＝ 〜される" },
    { id: "kanbun:mn:ku:56", sec: "kuho", key: "〜於A・〜乎A・〜于A", cat: "受身", han: '噛<mark class="hl">於</mark>犬', plain: "噛於犬", yomi: "犬に噛まる", tr: "犬に噛まれる", rule: "動詞＋於A ＝ Aに〜される" },
    { id: "kanbun:mn:ku:57", sec: "kuho", key: "為A〜", cat: "受身", han: '<mark class="hl">為</mark>人笑', plain: "為人笑", yomi: "人に笑はる", tr: "人に笑われる", rule: "為A＋動詞 ＝ Aに〜される" },
    { id: "kanbun:mn:ku:58", sec: "kuho", key: "為A所B", cat: "受身", han: '<mark class="hl">為</mark>猫<mark class="hl">所</mark>噛', plain: "為猫所噛", yomi: "猫の噛む所と為る", tr: "猫に噛まれる", rule: "為A所B ＝ AにBされる（定番の受身）" },
    { id: "kanbun:mn:ku:59", sec: "kuho", key: "標識のない受身", cat: "受身", han: '盗金', plain: "盗金", yomi: "金を盗まる", tr: "お金を盗まれる", rule: "標識なしでも主語が被害者なら受身に読む" },

    // === 仮定・逆接 (7) ===
    { id: "kanbun:mn:ku:60", sec: "kuho", key: "如〜・若〜", cat: "仮定・逆接", han: '<mark class="hl">若</mark>勝則笑', plain: "若勝則笑", yomi: "若し勝たば則ち笑はん", tr: "もし勝ったら笑おう", rule: "若＋未然形ば ＝ もし〜ならば" },
    { id: "kanbun:mn:ku:61", sec: "kuho", key: "苟〜", cat: "仮定・逆接", han: '<mark class="hl">苟</mark>学則勝', plain: "苟学則勝", yomi: "苟も学ばば則ち勝たん", tr: "かりそめにも勉強すれば勝つ", rule: "苟〜 ＝ かりそめにも〜すれば" },
    { id: "kanbun:mn:ku:62", sec: "kuho", key: "A則B", cat: "仮定・逆接", han: '春来<mark class="hl">則</mark>花開', plain: "春来則花開", yomi: "春来たれば則ち花開く", tr: "春が来ると花が咲く", rule: "A則B ＝ AすればBする" },
    { id: "kanbun:mn:ku:63", sec: "kuho", key: "然則〜", cat: "仮定・逆接", han: '<mark class="hl">然則</mark>休', plain: "然則休", yomi: "然らば則ち休め", tr: "そうであるなら休みなさい", rule: "然則 ＝ そうであるならば" },
    { id: "kanbun:mn:ku:64", sec: "kuho", key: "不然〜", cat: "仮定・逆接", han: '<mark class="hl">不然</mark>則敗', plain: "不然則敗", yomi: "然らずんば則ち敗れん", tr: "そうでなければ負けるだろう", rule: "不然 ＝ そうでなければ" },
    { id: "kanbun:mn:ku:65", sec: "kuho", key: "縦〜・仮令〜", cat: "仮定・逆接", han: '<mark class="hl">縦</mark>雨降、吾行', plain: "縦雨降、吾行", yomi: "縦ひ雨降るとも、吾は行かん", tr: "たとえ雨が降っても、私は行く", rule: "縦〜 ＝ たとえ〜であっても（仮定の逆接）" },
    { id: "kanbun:mn:ku:66", sec: "kuho", key: "雖〜", cat: "仮定・逆接", han: '<mark class="hl">雖</mark>眠、猶学', plain: "雖眠、猶学", yomi: "眠しと雖も、猶ほ学ぶ", tr: "眠いけれども、やはり勉強する", rule: "雖〜 ＝ 〜だけれども（既定・仮定の逆接）" },

    // === 比較・選択・比況 (10) ===
    { id: "kanbun:mn:ku:67", sec: "kuho", key: "A不如B・A不若B", cat: "比較・選択", han: '走<mark class="hl">不如</mark>飛', plain: "走不如飛", yomi: "走るは飛ぶに如かず", tr: "走ることは飛ぶことには及ばない", rule: "A不如B ＝ AはBに及ばない（Bの方がよい）" },
    { id: "kanbun:mn:ku:68", sec: "kuho", key: "莫如〜・莫若〜", cat: "比較・選択", han: '<mark class="hl">莫如</mark>早寝', plain: "莫如早寝", yomi: "早寝に如くは莫し", tr: "早寝に勝るものはない（早寝が一番）", rule: "莫如A ＝ Aに勝るものはない（最上級）" },
    { id: "kanbun:mn:ku:69", sec: "kuho", key: "A〜於B", cat: "比較・選択", han: '猫小<mark class="hl">於</mark>犬', plain: "猫小於犬", yomi: "猫は犬よりも小なり", tr: "猫は犬より小さい", rule: "A＋形容詞＋於B ＝ AはBより〜だ" },
    { id: "kanbun:mn:ku:70", sec: "kuho", key: "莫〜於A・無〜於A", cat: "比較・選択", han: '<mark class="hl">莫</mark>楽<mark class="hl">於</mark>旅', plain: "莫楽於旅", yomi: "旅より楽しきは莫し", tr: "旅より楽しいものはない（旅が一番）", rule: "莫＋形容詞＋於A ＝ Aより〜なものはない" },
    { id: "kanbun:mn:ku:71", sec: "kuho", key: "与其A、寧B", cat: "比較・選択", han: '<mark class="hl">与其</mark>走、<mark class="hl">寧</mark>歩', plain: "与其走、寧歩", yomi: "走らんよりは、寧ろ歩け", tr: "走るくらいなら、むしろ歩け", rule: "与其A、寧B ＝ AよりはむしろB" },
    { id: "kanbun:mn:ku:72", sec: "kuho", key: "寧A無B・寧A勿B", cat: "比較・選択", han: '<mark class="hl">寧</mark>貧<mark class="hl">無</mark>嘘', plain: "寧貧無嘘", yomi: "寧ろ貧しくとも嘘無かれ", tr: "たとえ貧しくても嘘はつくな", rule: "寧A無B ＝ たとえAでもBするな" },
    { id: "kanbun:mn:ku:73", sec: "kuho", key: "寧A乎、寧B乎", cat: "比較・選択", han: '<mark class="hl">寧</mark>食<mark class="hl">乎</mark>、<mark class="hl">寧</mark>寝<mark class="hl">乎</mark>', plain: "寧食乎、寧寝乎", yomi: "寧ろ食はんか、寧ろ寝ねんか", tr: "食べようか、それとも寝ようか", rule: "寧A乎、寧B乎 ＝ Aしようか、それともBしようか" },
    { id: "kanbun:mn:ku:74", sec: "kuho", key: "与其B、豈若A乎", cat: "比較・選択", han: '<mark class="hl">与其</mark>待、<mark class="hl">豈若</mark>行<mark class="hl">乎</mark>', plain: "与其待、豈若行乎", yomi: "待たんよりは、豈に行くに若かんや", tr: "待つより行く方がずっといい", rule: "与其B、豈若A乎 ＝ BよりAの方がはるかによい" },
    { id: "kanbun:mn:ku:75", sec: "kuho", key: "B孰与A・与其B、孰与A", cat: "比較・選択", han: '茶<mark class="hl">孰与</mark>水', plain: "茶孰与水", yomi: "茶は水に孰与ぞ", tr: "お茶と水ではどちらがよいか", rule: "B孰与A ＝ BはAにいづれぞ（BとAではどちらが勝るか）" },
    { id: "kanbun:mn:ku:76", sec: "kuho", key: "A如B・A若B", cat: "比較・選択", han: '時<mark class="hl">如</mark>矢', plain: "時如矢", yomi: "時は矢のごとし", tr: "時間は矢のようだ", rule: "A如B ＝ AはBのようだ（比況）" },

    // === 限定・抑揚・累加 (7) ===
    { id: "kanbun:mn:ku:77", sec: "kuho", key: "唯〜・惟〜・只〜・但〜", cat: "限定・抑揚・累加", han: '<mark class="hl">唯</mark>飲水', plain: "唯飲水", yomi: "唯だ水を飲むのみ", tr: "ただ水を飲むだけだ", rule: "唯〜 ＝ ただ〜だけだ（限定）" },
    { id: "kanbun:mn:ku:78", sec: "kuho", key: "〜耳・〜已・〜而已(矣)", cat: "限定・抑揚・累加", han: '知名<mark class="hl">而已</mark>', plain: "知名而已", yomi: "名を知るのみ", tr: "名前を知っているだけだ", rule: "文末の耳・而已 ＝ 〜だけだ（限定）" },
    { id: "kanbun:mn:ku:79", sec: "kuho", key: "非〜不〜", cat: "限定・抑揚・累加", han: '<mark class="hl">非</mark>夏<mark class="hl">不</mark>泳', plain: "非夏不泳", yomi: "夏にあらざれば泳がず", tr: "夏でなければ泳がない（夏だけ泳ぐ）", rule: "非A不B ＝ AでなければBしない（Aだけ）" },
    { id: "kanbun:mn:ku:80", sec: "kuho", key: "A且B、況C乎", cat: "限定・抑揚・累加", han: '犬<mark class="hl">且</mark>知、<mark class="hl">況</mark>人<mark class="hl">乎</mark>', plain: "犬且知、況人乎", yomi: "犬すら且つ知る、況んや人をや", tr: "犬でさえ知っている、まして人間はなおさらだ", rule: "A且B、況C乎 ＝ AでさえBだ、ましてCはなおさら" },
    { id: "kanbun:mn:ku:81", sec: "kuho", key: "A且B、安C乎", cat: "限定・抑揚・累加", han: '歩<mark class="hl">且</mark>疲、<mark class="hl">安</mark>能走<mark class="hl">乎</mark>', plain: "歩且疲、安能走乎", yomi: "歩くすら且つ疲る、安くんぞ能く走らんや", tr: "歩くことさえ疲れるのに、どうして走れようか", rule: "A且B、安C乎 ＝ AでさえBなのに、どうしてCできようか" },
    { id: "kanbun:mn:ku:82", sec: "kuho", key: "不唯A、B・非徒A、B", cat: "限定・抑揚・累加", han: '<mark class="hl">不唯</mark>旨、亦美', plain: "不唯旨、亦美", yomi: "唯だに旨きのみならず、亦た美し", tr: "美味しいだけでなく、美しい", rule: "不唯A、亦B ＝ ただにAのみならず、B（AだけでなくBも）" },
    { id: "kanbun:mn:ku:83", sec: "kuho", key: "豈唯A哉・何独A哉", cat: "限定・抑揚・累加", han: '<mark class="hl">豈唯</mark>君<mark class="hl">哉</mark>', plain: "豈唯君哉", yomi: "豈に唯だに君のみならんや", tr: "どうして君だけだろうか（みんなそうだ）", rule: "豈唯A哉 ＝ あにただにAのみならんや（どうしてAだけだろうか）" },

    // === 願望 (3) ===
    { id: "kanbun:mn:ku:84", sec: "kuho", key: "願〜・請〜・冀〜", cat: "願望", han: '<mark class="hl">願</mark>聞名', plain: "願聞名", yomi: "願はくは名を聞かん", tr: "どうか名前を聞かせてほしい", rule: "願＋動詞 ＝ どうか〜してほしい" },
    { id: "kanbun:mn:ku:85", sec: "kuho", key: "欲〜", cat: "願望", han: '<mark class="hl">欲</mark>見海', plain: "欲見海", yomi: "海を見んと欲す", tr: "海を見たいと思う", rule: "欲＋動詞 ＝ 〜したいと思う" },
    { id: "kanbun:mn:ku:86", sec: "kuho", key: "安得〜", cat: "願望", han: '<mark class="hl">安得</mark>翼', plain: "安得翼", yomi: "安くんぞ翼を得ん", tr: "どうにかして翼を手に入れたい", rule: "安得＋名詞 ＝ どうにかして〜を手に入れたい" }
  ],

  pairs: [
    {
      id: "kanbun:pair:0",
      cat: "部分否定 vs 全部否定",
      prompt: "「絶対に勝たない」を表すのはどっち？",
      ans: 1,
      opts: [
        { han: '<mark class="hl">不必</mark>勝', plain: "不必勝", yomi: "必ずしも勝たず", tr: "勝つとは限らない（部分否定）" },
        { han: '<mark class="hl">必不</mark>勝', plain: "必不勝", yomi: "必ず勝たず", tr: "絶対に勝たない（全部否定）" }
      ],
      exp: "「不」は下の語をすべて打ち消す。不＋必（不必）は「必ず」を打ち消して部分否定。必＋不（必不）は「必ず〜ない」の全部否定。",
      w: ["部分否定", "全部否定"]
    },
    {
      id: "kanbun:pair:1",
      cat: "部分否定 vs 全部否定",
      prompt: "「いつも晴れるとは限らない」を表すのはどっち？",
      ans: 0,
      opts: [
        { han: '<mark class="hl">不常</mark>晴', plain: "不常晴", yomi: "常には晴れず", tr: "いつも晴れるとは限らない（部分否定）" },
        { han: '<mark class="hl">常不</mark>晴', plain: "常不晴", yomi: "常に晴れず", tr: "いつも晴れない（全部否定）" }
      ],
      exp: "「不」が副詞「常」の前にあると部分否定、後ろにあると全部否定。",
      w: ["部分否定", "全部否定"]
    },
    {
      id: "kanbun:pair:2",
      cat: "否定 vs 反語",
      prompt: "「どうして食べないことがあろうか（絶対食べる）」はどっち？",
      ans: 1,
      opts: [
        { han: '<mark class="hl">不敢</mark>食', plain: "不敢食", yomi: "敢へて食はず", tr: "決して食べない（進んで食べようとはしない）" },
        { han: '<mark class="hl">敢不</mark>食<mark class="hl">乎</mark>', plain: "敢不食乎", yomi: "敢へて食はざらんや", tr: "どうして食べないことがあろうか（絶対食べる）" }
      ],
      exp: "「不敢」は普通の否定。「敢不〜乎」は語順が逆で反語になり、意味が正反対（絶対〜する）になる。",
      w: ["不敢", "敢不"]
    },
    {
      id: "kanbun:pair:3",
      cat: "全肯定 vs 部分肯定",
      prompt: "「笑わない人はいない（みんな笑う）」はどっち？",
      ans: 0,
      opts: [
        { han: '<mark class="hl">無不</mark>笑', plain: "無不笑", yomi: "笑はざるは無し", tr: "笑わない人はいない（100%肯定）" },
        { han: '<mark class="hl">非不</mark>笑', plain: "非不笑", yomi: "笑はざるにあらず", tr: "笑わないわけではない（控えめな肯定）" }
      ],
      exp: "「無不〜」は100%全員に当てはまる強い肯定。「非不〜」は〜ないわけではない、という控えめな肯定。",
      w: ["二重否定"]
    },
    {
      id: "kanbun:pair:4",
      cat: "全部そうだ vs 少しはある",
      prompt: "「お金がないわけではない（少しはある）」はどっち？",
      ans: 1,
      opts: [
        { han: '<mark class="hl">無非</mark>金', plain: "無非金", yomi: "金にあらざるは無し", tr: "お金でないものはない（全部お金だ）" },
        { han: '<mark class="hl">非無</mark>金', plain: "非無金", yomi: "金無きにあらず", tr: "お金がないわけではない（少しはある）" }
      ],
      exp: "「無非A」はAでないものはない（すべてA）。「非無A」はAがないわけではない（少しはある）。",
      w: ["二重否定"]
    },
    {
      id: "kanbun:pair:5",
      cat: "禁止 vs 義務",
      prompt: "「寝なければならない」を表すのはどっち？",
      ans: 1,
      opts: [
        { han: '<mark class="hl">不可</mark>寝', plain: "不可寝", yomi: "寝ぬべからず", tr: "寝てはいけない（禁止）" },
        { han: '<mark class="hl">不可不</mark>寝', plain: "不可不寝", yomi: "寝ざるべからず", tr: "寝なければならない（義務）" }
      ],
      exp: "「不可」だけなら禁止（〜してはいけない）。後ろにもう1つ「不」がつく「不可不」で二重否定の義務（〜なければならない）。",
      w: ["禁止", "二重否定"]
    },
    {
      id: "kanbun:pair:6",
      cat: "何如 vs 如何",
      prompt: "「味はどうですか（状態）」を尋ねるのはどっち？",
      ans: 0,
      opts: [
        { han: '味<mark class="hl">何如</mark>', plain: "味何如", yomi: "味何如", tr: "味はどうですか（状態）" },
        { han: '<mark class="hl">如何</mark>食', plain: "如何食", yomi: "如何にして食はん", tr: "どうやって食べようか（方法）" }
      ],
      exp: "「何如」は文末に置いて状態（〜はどうか）。「如何」は動詞の前に置いて方法（どうやって〜するか）。",
      w: ["何如", "如何"]
    },
    {
      id: "kanbun:pair:7",
      cat: "疑問 vs 反語",
      prompt: "「どこにあるのか（純粋な疑問）」はどっち？",
      ans: 0,
      opts: [
        { han: '<mark class="hl">安</mark>在', plain: "安在", yomi: "安くにか在る", tr: "どこにあるのか（疑問）" },
        { han: '<mark class="hl">安</mark>知之<mark class="hl">乎</mark>', plain: "安知之乎", yomi: "安くんぞ之を知らんや", tr: "どうしてそれを知ろうか（反語）" }
      ],
      exp: "「安」は疑問なら「いづくにか（どこに）」、反語なら「いづくんぞ〜んや（どうして〜か）」。文末の乎や文脈で見分ける。",
      w: ["疑問", "反語"]
    },
    {
      id: "kanbun:pair:8",
      cat: "反語 vs 詠嘆",
      prompt: "「なんと楽しいことではないか（詠嘆）」はどっち？",
      ans: 1,
      opts: [
        { han: '<mark class="hl">豈</mark>楽<mark class="hl">乎</mark>', plain: "豈楽乎", yomi: "豈に楽しまんや", tr: "どうして楽しもうか、いや楽しくない（反語）" },
        { han: '<mark class="hl">豈不</mark>楽<mark class="hl">乎</mark>', plain: "豈不楽乎", yomi: "豈に楽しからずや", tr: "なんと楽しいことではないか（詠嘆）" }
      ],
      exp: "「豈〜乎」は否定の意味になる反語。「豈不〜乎」は「不」が入ることで「なんと〜ではないか」の強い詠嘆になる。",
      w: ["反語", "詠嘆"]
    },
    {
      id: "kanbun:pair:9",
      cat: "使役 vs 受身",
      prompt: "「猫に噛まれる（受身）」を表すのはどっち？",
      ans: 1,
      opts: [
        { han: '<mark class="hl">使</mark>猫噛', plain: "使猫噛", yomi: "猫をして噛ましむ", tr: "猫に噛ませる（使役）" },
        { han: '<mark class="hl">為</mark>猫<mark class="hl">所</mark>噛', plain: "為猫所噛", yomi: "猫の噛む所と為る", tr: "猫に噛まれる（受身）" }
      ],
      exp: "「使A＋動詞」はAに〜させる（使役）。「為A所B」はAにBされる（受身）。",
      w: ["使役", "受身"]
    },
    {
      id: "kanbun:pair:10",
      cat: "比較 vs 最上級",
      prompt: "「早寝に勝るものはない（早寝が一番）」はどっち？",
      ans: 1,
      opts: [
        { han: '走<mark class="hl">不如</mark>飛', plain: "走不如飛", yomi: "走るは飛ぶに如かず", tr: "走ることは飛ぶことには及ばない（比較）" },
        { han: '<mark class="hl">莫如</mark>早寝', plain: "莫如早寝", yomi: "早寝に如くは莫し", tr: "早寝に勝るものはない（最上級）" }
      ],
      exp: "「A不如B」は2つの比較（AはBに及ばない）。「莫如A」は「Aに及ぶものは無い」で最上級（Aが一番）。",
      w: ["比較", "選択"]
    },
    {
      id: "kanbun:pair:11",
      cat: "仮定の逆接 vs 事実の逆接",
      prompt: "「たとえ雨が降っても、私は行く（仮定）」はどっち？",
      ans: 0,
      opts: [
        { han: '<mark class="hl">縦</mark>雨降、吾行', plain: "縦雨降、吾行", yomi: "縦ひ雨降るとも、吾は行かん", tr: "たとえ雨が降っても、私は行く（仮定逆接）" },
        { han: '<mark class="hl">雖</mark>雨降、吾行', plain: "雖雨降、吾行", yomi: "雨降ると雖も、吾は行かん", tr: "雨が降っているけれども、私は行く（逆接）" }
      ],
      exp: "「縦（たとひ）」は必ず仮定の逆接（たとえ〜でも）。「雖（いへども）」は既定・仮定どちらの逆接にも使う。",
      w: ["仮定", "逆接"]
    },
    {
      id: "kanbun:pair:12",
      cat: "抑揚 vs 累加",
      prompt: "「美味しいだけでなく、美しい（累加）」はどっち？",
      ans: 1,
      opts: [
        { han: '犬<mark class="hl">且</mark>知、<mark class="hl">況</mark>人<mark class="hl">乎</mark>', plain: "犬且知、況人乎", yomi: "犬すら且つ知る、況んや人をや", tr: "犬でさえ知っている、まして人間はなおさらだ（抑揚）" },
        { han: '<mark class="hl">不唯</mark>旨、亦美', plain: "不唯旨、亦美", yomi: "唯だに旨きのみならず、亦た美し", tr: "美味しいだけでなく、美しい（累加）" }
      ],
      exp: "「且〜況乎」は「〜でさえ、まして…」の抑揚。「不唯A、亦B」は「AだけでなくBも」の累加。",
      w: ["抑揚", "累加"]
    },
    {
      id: "kanbun:pair:13",
      cat: "再読文字: 将・且 vs 当・須",
      prompt: "「今にも寝ようとしている」を表すのはどっち？",
      ans: 0,
      opts: [
        { han: '<mark class="hl">将</mark>寝', plain: "将寝", yomi: "将に寝んとす", tr: "今にも寝ようとしている" },
        { han: '<mark class="hl">須</mark>寝', plain: "須寝", yomi: "須らく寝ぬべし", tr: "ぜひ寝る必要がある" }
      ],
      exp: "「将・且」は「まさに〜んとす」（近い未来）。「須」は「すべからく〜べし」（ぜひ〜する必要がある）。",
      w: ["将", "須"]
    }
  ]
};
