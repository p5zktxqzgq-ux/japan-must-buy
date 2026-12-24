(function () {
  // 3rd-level fine-grained category taxonomy for all 8 categories / 37 subcategories.
  // Each key "category:subcategory" maps to an ordered array of { id, name, test }.
  // The last rule in every list is a catch-all (test: null) so 100% of items classify cleanly.
  const DETAILS = {
    // ===== 1. 便利商店推薦 (konbini) =====
    'konbini:kb_sweets': [
      { id: 'kb_sw_ice', name: '冰淇淋・霜淇淋・雪糕', test: /冰淇淋|霜淇淋|雪糕|冰棒|冰球|冰品|アイス|ソフト|コーン|PARM|パルム|ピノ|ハーゲンダッツ|ブリュレ|ジェラート|かき氷|氷/i },
      { id: 'kb_sw_jp', name: '甜甜圈・鬆餅・和菓子', test: /甜甜圈|ドーナツ|銅鑼燒|どら|大福|もち|和菓子|わらび|団子|羊羹|ようかん|まんじゅう|鬆餅|スフレ|クレープ|ゼリー|果凍/i },
      { id: 'kb_sw_cake', name: '布丁・蛋糕・泡芙', test: null },
    ],
    'konbini:kb_drinks': [
      { id: 'kb_dr_alc', name: '水果沙瓦・酒類', test: /沙瓦|サワー|ほろよい|檸檬堂|ビール|酒|チューハイ|ハイボール|ワイン/i },
      { id: 'kb_dr_coffee', name: '現煮咖啡・冰沙拿鐵', test: /咖啡|拿鐵|冰沙|スムージー|フラッペ|カフェ|コーヒー|ラテ|エスプレッソ|7CAFE|マチカフェ/i },
      { id: 'kb_dr_milk', name: '牛乳・優格・乳酸飲', test: /牛乳|牛奶|優格|優酪乳|ヨーグルト|養樂多|Yakult|ヤクルト|ミルク|R-1|ラッシー/i },
      { id: 'kb_dr_tea', name: '茶飲・維他命機能飲', test: null },
    ],
    'konbini:kb_hotfood': [
      { id: 'kb_hf_fried', name: '炸雞・熱狗・肉包', test: /炸雞|チキ|からあげ|熱狗|フランク|肉包|豚まん|中華まん|コロッケ|唐揚げ|おでん/i },
      { id: 'kb_hf_bread', name: '吐司・麵包・三明治', test: /吐司|麵包|パン|三明治|サンド|ベーカリー|クロワッサン|バーガー|ブリオッシュ|デニッシュ/i },
      { id: 'kb_hf_meal', name: '泡麵・拉麵・便當熟食', test: null },
    ],
    'konbini:kb_snacks': [
      { id: 'kb_sn_candy', name: '巧克力・軟糖・糖果', test: /巧克力|チョコ|軟糖|グミ|糖|キャンディ|飴|キャラメル|マシュマロ|ココア|カカオ/i },
      { id: 'kb_sn_cheese', name: '起司・堅果・下酒零嘴', test: /起司|チーズ|堅果|ナッツ|魷魚|イカ天|おつまみ|カルパス|ナッツ|サラミ|ビーフ|アーモンド/i },
      { id: 'kb_sn_chip', name: '餅乾・洋芋片・鹹零嘴', test: null },
    ],
    'konbini:kb_beauty_life': [
      { id: 'kb_bl_wear', name: '超商服飾・襪子・毛巾小物', test: /襪|ソックス|毛巾|タオル|素 T|Tシャツ|服飾|衣|靴下|ハンカチ|傘|バッグ|ポーチ|文具|雑貨|小物|グッズ/i },
      { id: 'kb_bl_beauty', name: '超商限定彩妝・保養', test: null },
    ],

    // ===== 2. 彩妝 (makeup) =====
    'makeup:base': [
      { id: 'mk_bs_cushion', name: '氣墊粉餅', test: /氣墊|クッション/i },
      { id: 'mk_bs_primer', name: '妝前乳・隔離霜', test: /妝前|隔離|プライマー|下地|トーンアップベース|ベース|スムーサー|ポア/i },
      { id: 'mk_bs_compact', name: '粉餅・BB/CC霜', test: /粉餅|パウダーファンデ|コンパクト|BB|CC|プレストファンデ/i },
      { id: 'mk_bs_liquid', name: '粉底液・粉底霜', test: null },
    ],
    'makeup:concealer': [
      { id: 'mk_cn_contour', name: '修容・陰影盤', test: /修容|陰影|シェーディング|ノーズシャドウ|ブロンザー|コントゥア/i },
      { id: 'mk_cn_high', name: '打亮・提亮盤', test: /打亮|提亮|亮顏|ハイライト|ハイライター|グロウ|グロースティック|多用粉/i },
      { id: 'mk_cn_conceal', name: '遮瑕膏・遮瑕盤', test: null },
    ],
    'makeup:powder': [
      { id: 'mk_pw_mist', name: '定妝噴霧', test: /噴霧|ミスト|スプレー|キープミスト|フィックス/i },
      { id: 'mk_pw_pressed', name: '蜜粉餅・定妝粉餅', test: /蜜粉餅|粉餅|プレスト|パクト|コンパクト|ラ プードル|プードル|小白餅/i },
      { id: 'mk_pw_loose', name: '散粉・蜜粉', test: null },
    ],
    'makeup:eye': [
      { id: 'mk_ey_liner', name: '眼線液・眼線膠筆', test: /眼線|眼瞼下至|アイライナー|ライナー|ペンシルライナー|リキッドライナー|ジェルライナー|クリームペンシル/i },
      { id: 'mk_ey_mascara', name: '睫毛膏・睫毛打底', test: /睫毛膏|睫毛打底|睫毛復活|睫毛精華|マスカラ|ラッシュ|カール|まつげ美容液/i },
      { id: 'mk_ey_brow', name: '眉筆・眉粉・染眉膏', test: /眉|アイブロウ|ブロウ|アイブロー|眉彩/i },
      { id: 'mk_ey_aegyo', name: '臥蠶・雙眼皮・眼部打底', test: /臥蠶|淚袋|雙眼皮|眼部打底|眼影打底|ふたえ|涙袋|プランぷく|グリッター|ラメ|アイベース/i },
      { id: 'mk_ey_shadow', name: '眼影・眼影盤', test: null },
    ],
    'makeup:lip_cheek': [
      { id: 'mk_lc_cheek', name: '腮紅・頰彩', test: /腮紅|頰彩|チーク|ブラッシュ|フェイスカラー/i },
      { id: 'mk_lc_tint', name: '唇釉・唇蜜・唇油', test: /唇釉|唇蜜|唇油|ティント|グロス|リップオイル|リップグロス|リキッドリップ|水光/i },
      { id: 'mk_lc_plump', name: '豐唇・唇線・護唇彩', test: /豐唇|唇線|唇筆|潤唇|プランパー|マキシマイザー|リップライナー|リップバーム|リップトリートメント|影色唇/i },
      { id: 'mk_lc_stick', name: '口紅・唇膏', test: null },
    ],
    'makeup:tools': [
      { id: 'mk_tl_brush', name: '彩妝刷具', test: /刷|ブラシ|熊野筆|チップ/i },
      { id: 'mk_tl_puff', name: '粉撲・美妝蛋', test: /粉撲|美妝蛋|海綿|パフ|スポンジ/i },
      { id: 'mk_tl_curler', name: '睫毛夾・修眉剪', test: /睫毛夾|ビューラー|カーラー|修眉|眉刀|はさみ|ハサミ|毛抜き|爪切り|ニッパー/i },
      { id: 'mk_tl_misc', name: '棉棒・吸油紙・美妝小物', test: null },
    ],

    // ===== 3. 保養・美髮 (skincare) =====
    'skincare:cleanser': [
      { id: 'sk_cl_point', name: '眼唇卸妝・卸妝棉', test: /眼唇|睫毛卸除|卸妝棉|卸妝巾|マスカラリムーバー|ポイントメイク|シート|拭き取り/i },
      { id: 'sk_cl_oil', name: '卸妝油・卸妝膏', test: /卸妝油|卸妝膏|潔顏油|クレンジングオイル|クレンジングバーム|バーム|オイルクレンジング/i },
      { id: 'sk_cl_gel', name: '卸妝水・卸妝乳・凝露', test: /卸妝|クレンジング|メイク落とし|ミセラー/i },
      { id: 'sk_cl_enzyme', name: '酵素洗顏・泥膜去角質', test: /酵素|去角質|泥膜|スクラブ|ピーリング|クレイ|パウダーウォッシュ|毛穴|炭|ブラック/i },
      { id: 'sk_cl_wash', name: '洗面乳・潔顏慕斯', test: null },
    ],
    'skincare:essence': [
      { id: 'sk_es_eye', name: '眼霜・眼部精華', test: /眼霜|眼部|アイクリーム|アイセラム|リンクルアイ|目もと|目元/i },
      { id: 'sk_es_lotion', name: '化妝水・前導水', test: /化妝水|美膚水|化粧水|ローション|ミスト|トナー|導入液|ブースター|スキンコンディショナー|青春露|流金/i },
      { id: 'sk_es_milk', name: '乳液・水凝露', test: /乳液|凝露|凝膠|ミルク|エマルジョン|ジェル/i },
      { id: 'sk_es_cream', name: '面霜・晚霜・修護霜', test: /面霜|晚霜|乳霜|修護霜|クリーム|バーム|ナイトクリーム|オールインワン/i },
      { id: 'sk_es_serum', name: '精華液・安瓶', test: null },
    ],
    'skincare:mask': [
      { id: 'sk_mk_eye', name: '眼膜・局部濕敷', test: /眼膜|局部|アイマスク|アイパッチ|部分用|ポイント|コットンパック|小鼻|毛穴パック/i },
      { id: 'sk_mk_washoff', name: '晚安・塗抹式面膜', test: /晚安|睡眠|塗抹|泥膜|洗い流す|スリーピング|ナイトパック|クレイパック|ピーリングパック/i },
      { id: 'sk_mk_box', name: '盒裝日常・早安面膜', test: /早安|盒裝|目ざま|デイリー|BOX|ボックス|30枚|32枚|36枚|28枚|40枚|ルルルン|大容量/i },
      { id: 'sk_mk_sheet', name: '片狀保濕修護面膜', test: null },
    ],
    'skincare:sun_lip': [
      { id: 'sk_sl_lip', name: '護唇膏・唇部精華', test: /護唇|唇|リップ|モアリップ/i },
      { id: 'sk_sl_hand', name: '護手霜・手足修護', test: /護手|手足|腳跟|ハンド|フット|ユースキン|アトリックス|かかと/i },
      { id: 'sk_sl_uvtone', name: '防曬噴霧・潤色防曬', test: /噴霧|スプレー|潤色|提亮|トーンアップ|ミスト|パウダー/i },
      { id: 'sk_sl_uv', name: '防曬乳・防曬凝膠', test: null },
    ],
    'skincare:hair': [
      // Color & tools first so brand/title words don't hijack styling buckets
      { id: 'sk_hr_color', name: '染髮・漂髮・補色', test: /染髮|白髪|白髮|ヘアカラー|カラーリング|カラー剤|カラークリーム|早染め|ブリーチ|脱色|カラートリートメント|ヘアマニキュア|シエロ|ビゲン|ブローネ|サイオス|クレオディーテ|サロンドプロ|泡カラー|リタッチ|生え際|カラーシャンプー|ムラシャン/i },
      { id: 'sk_hr_tools', name: '美髮梳具・造型工具', test: /梳|ブラシ|コーム|カッサ|ヘアピン|ヘアゴム|ピン|クリップ|カーラー|シュシュ|ターバン|ロールブラシ|クレイツ|アイロン/i },
      // Explicit user-requested styling subcategories with false-positive guards
      { id: 'sk_hr_volume', name: '蓬蓬水・蓬蓬粉・瀏海整理', test: /蓬蓬|FPPパウダー|ヘアパウダー|ボリューム|ポイントリペア|前髪|瀏海|キープウォーター|ヘアウォーター|ヘアミスト|寝ぐせ|ブロー|ドライシャンプー|アホ毛|ベースウォーター|ミストウォーター/i },
      {
        id: 'sk_hr_clay',
        name: '髮泥・霧面造型',
        test: (t) => {
          const clean = t.replace(/クレイジー|クレイツ/g, '');
          return /髮泥|クレイワックス|マットクレイ|マットワックス|ドライワックス|クレイヘア|ヘア用クレイ|海泥|泥パック|クレイ(?!.*カラー)|ハードマット|ウルトラマット|マット(?:.*ワックス|.*スタイリング|.*ヘア|.*ファイバー)/i.test(clean);
        },
      },
      { id: 'sk_hr_wax', name: '髮蠟・造型膏・碎髮棒', test: /髮蠟|ワックス|ヘアバーム|スタイリングバーム|スタイルロック|マトメージュ|まとめ髪|グリース|ポマード|ヘアバター|固定膏|ヘアワックス|ハードワックス|ファイバーワックス|クリームワックス|バーム|スティック.*髪|ヘア.*スティック|アホ毛スティック/i },
      {
        id: 'sk_hr_gel',
        name: '髮膠・定型噴霧・慕斯',
        test: (t) => {
          const clean = t.replace(/スムース|ジュレーム|洗顔フォーム|クレンジングジェル/g, '');
          return /髮膠|定型噴霧|ヘアジェル|スタイリングジェル|ハードジェル|ジェルワックス|ハードゼリー|ヘアスプレー|ケープ|VO5|キープスプレー|ヘアムース|スタイリングムース|スタイリングフォーム|ムース|ウェットジェル|ジュレ(?!ーム)|ホールドスプレー|フォーム/i.test(clean);
        },
      },
      { id: 'sk_hr_oil', name: '護髮油・護髮乳', test: /護髮油|護髮乳|ヘアオイル|ヘアミルク|エマルジョン|椿油|セラムオイル|アウトバス|洗い流さない.*オイル|洗い流さない.*ミルク|オイル.*ヘア|ヘア.*オイル|トラックオイル|N\.|モロッカン/i },
      { id: 'sk_hr_mask', name: '髮膜・護髮素', test: /髮膜|護髮膜|護髮素|ヘアマスク|ヘアパック|トリートメント|補修|集中パック/i },
      { id: 'sk_hr_shampoo', name: '洗髮精・潤髮乳', test: null },
    ],

    // ===== 4. 藥品・保健 (medicine) =====
    'medicine:cold_pain': [
      { id: 'md_cp_throat', name: '喉嚨藥・止咳化痰', test: /喉嚨|喉|のど|咳|せき|痰|たん|龍角散|浅田飴|ペラック|Pelack|トローチ|うがい/i },
      { id: 'md_cp_nose', name: '鼻炎・花粉過敏', test: /鼻|花粉|アレルギー|鼻炎|点鼻|アルガード|コルゲン.*鼻|アレジオン|アレグラ/i },
      { id: 'md_cp_pain', name: '止痛藥・退燒', test: /止痛|頭痛|鎮痛|生理痛|解熱|熱|EVE|イブ|バファリン|ロキソニン|タイレノール|セデス|リングル/i },
      { id: 'md_cp_cold', name: '綜合感冒藥・漢方', test: null },
    ],
    'medicine:stomach': [
      { id: 'md_st_probiotic', name: '整腸・乳酸菌', test: /整腸|乳酸菌|ビオフェルミン|表飛鳴|エビオス|酵母|ザ・ガード|ビオスリー|ミヤリサン/i },
      { id: 'md_st_bowel', name: '止瀉・便秘軟便', test: /止瀉|下痢|ストッパ|便秘|軟便|酸化マグネシウム|コーラック|正露丸/i },
      { id: 'md_st_acid', name: '胃藥・制酸劑', test: /胃酸|逆流|ガスター|太田胃散|パンシロン|キャベジン|セルベール|胃薬|胃痛|胸やけ|スクラート/i },
      { id: 'md_st_general', name: '綜合腸胃・消化藥', test: null },
    ],
    'medicine:eyedrops': [
      { id: 'md_ey_wash', name: '洗眼液', test: /洗眼|アイボン|Eyebon|ウェルウォッシュ/i },
      { id: 'md_ey_contact', name: '隱形眼鏡・人工淚液', test: /隱形|コンタクト|人工淚液|涙液|ソフトサンティア|Cキューブ|C3|ドライアイ|乾き/i },
      { id: 'md_ey_cool', name: '清涼・充血過敏眼藥水', test: /清涼|クール|充血|過敏|アレルギー|かゆみ|ジー|Z!|FX|マイティア/i },
      { id: 'md_ey_tired', name: '疲勞修護眼藥水', test: null },
    ],
    'medicine:supplement': [
      { id: 'md_sp_beauty', name: '膠原蛋白・美容保健', test: /膠原|コラーゲン|ヒアルロン|美容|プラセンタ|セラミド|L-シスチン|チョコラ|ハイチオール|美白|ハトムギ|ビオチン|酵素/i },
      { id: 'md_sp_mineral', name: '葉黃素・鐵・鈣・礦物質', test: /葉黃素|ルテイン|ブルーベリー|ビルベリー|鐵|鉄|鈣|カルシウム|鋅|亜鉛|マグネシウム|葉酸|DHA|EPA|セサミン|マルチミネラル/i },
      { id: 'md_sp_func', name: '青汁・蛋白・機能保健', test: /青汁|蛋白|プロテイン|乳酸菌|難消化|食物繊維|ダイエット|脂肪|GABA|睡眠|ウコン|肝|グルコサミン|コンドロイチン|マカ/i },
      { id: 'md_sp_vit', name: '維他命 B/C/綜合', test: null },
    ],
    'medicine:patch': [
      { id: 'md_pt_skin', name: '抗痘・皮膚軟膏', test: /抗痘|痘|アクネ|ペア|PAIR|Acnes|軟膏|クリーム|皮膚|湿疹|あせも|オロナイン|メラノ|ニキビ|ワセリン/i },
      { id: 'md_pt_bite', name: '蚊蟲止癢・OK繃外傷', test: /蚊|止癢|虫さされ|ムヒ|ウナ|OK繃|絆創膏|キズ|パワーパッド|バンドエイド|消毒|創傷/i },
      { id: 'md_pt_cool', name: '退熱・涼感・暖暖貼', test: /退熱|冷却|冷感|涼感|熱さま|休足|足貼|カイロ|温感|蒸気|めぐりズム/i },
      { id: 'md_pt_ache', name: '痠痛貼布・舒緩膏', test: null },
    ],
    'medicine:oral': [
      { id: 'md_or_wash', name: '漱口水・口氣清新', test: /漱口|洗口|マウスウォッシュ|口氣|口臭|ブレス|リステリン|モンダミン|タブレット|スプレー.*口/i },
      { id: 'md_or_brush', name: '牙刷・牙間刷・牙線', test: /牙刷|歯ブラシ|牙線|フロス|牙間|歯間|タフト|舌ブラシ|ピック/i },
      { id: 'md_or_ulcer', name: '口內炎・牙齦護理', test: /口內炎|口内炎|歯槽膿漏|歯肉|歯ぐき|知覚過敏|入れ歯|タフデント|ポリデント/i },
      { id: 'md_or_paste', name: '牙膏・美白護理', test: null },
    ],

    // ===== 5. 零食・伴手禮 (snacks) =====
    'snacks:giftbox': [
      { id: 'sn_gb_senbei', name: '仙貝・米果・和菓子', test: /仙貝|米果|せんべい|おかき|あられ|和菓子|ようかん|羊羹|まんじゅう|最中|大福|かりんとう|だんご|もち|餅/i },
      { id: 'sn_gb_cake', name: '蛋糕・年輪・長崎蛋糕', test: /蛋糕|年輪|カステラ|バウム|フィナンシェ|マドレーヌ|ケーキ|タルト|ロール|ドーナツ|パイ/i },
      { id: 'sn_gb_cookie', name: '餅乾・蛋捲・綜合禮盒', test: null },
    ],
    'snacks:matcha_choco': [
      { id: 'sn_mc_matcha', name: '抹茶・焙茶甜點與飲品', test: /抹茶|焙茶|ほうじ茶|緑茶|グリーンティー|茶/i },
      { id: 'sn_mc_biscuit', name: '巧克力餅乾・威化', test: /餅乾|クッキー|ビスケット|威化|ウエハース|パイ|KitKat|キットカット|ポッキー|きのこ|たけのこ|アルフォート|コアラ|小熊|トッポ/i },
      { id: 'sn_mc_choco', name: '巧克力・生巧', test: null },
    ],
    'snacks:supermarket': [
      { id: 'sn_sm_candy', name: '軟糖・糖果・喉糖口香糖', test: /軟糖|グミ|糖|キャンディ|キャンデー|あめ|飴|のど飴|ガム|ラムネ|ミント|ミンティア|フリスク|キャラメル|ハイチュウ/i },
      { id: 'sn_sm_salty', name: '洋芋片・仙貝・鹹零食', test: /洋芋片|薯條|ポテト|チップス|仙貝|せんべい|おかき|あられ|スナック|イカ|チーズ|おつまみ|昆布|さきいか|ビーフ|サラミ|えび/i },
      { id: 'sn_sm_cookie', name: '餅乾・堅果・果乾', test: /餅乾|クッキー|ビスケット|クラッカー|ウエハース|堅果|ナッツ|アーモンド|カシュー|ピーナッツ|ドライフルーツ|梅|干し|プルーン|グラノーラ|フルグラ/i },
      { id: 'sn_sm_instant', name: '泡麵・咖哩・湯品即食', test: /泡麵|拉麵|ラーメン|麺|うどん|そば|パスタ|カレー|咖哩|スープ|味噌汁|みそ汁|雑炊|おかゆ|ご飯|ライス|レトルト|フリーズドライ/i },
      { id: 'sn_sm_drink', name: '咖啡・茶包・沖泡飲', test: /咖啡|コーヒー|カフェ|紅茶|緑茶|烏龍|ウーロン|麦茶|ほうじ茶|ティー|ミルクティー|奶茶|ココア|ラテ|スティック|濾掛|ドリップ|青汁|茶/i },
      { id: 'sn_sm_other', name: '果凍・飲料・其他食品', test: null },
    ],
    'snacks:seasoning': [
      { id: 'sn_se_meal', name: '拉麵・咖哩・義大利麵調理包', test: /拉麵|ラーメン|咖哩|カレー|パスタソース|パスタ|炒麵|焼そば|鍋|スープ|調理|フライ|唐揚げ|からあげ|お好み焼/i },
      { id: 'sn_se_sauce', name: '燒肉醬・沙拉醬・沾醬', test: /燒肉|焼肉|沙拉醬|ドレッシング|たれ|タレ|ソース|ぽん酢|ポン酢|つゆ|マヨネーズ|ケチャップ/i },
      { id: 'sn_se_spice', name: '香辛料・辣油・拌飯香鬆', test: /辣油|ラー油|七味|一味|胡椒|こしょう|コショウ|スパイス|わさび|ゆず|柚子|ふりかけ|香鬆|のり|胡麻|ごま|にんにく|生姜/i },
      { id: 'sn_se_base', name: '醬油・味噌・高湯調味', test: null },
    ],

    // ===== 6. 香氛・沐浴 (fragrance) =====
    'fragrance:perfume': [
      { id: 'fr_pf_mist', name: '香氛噴霧・髮香噴霧', test: /噴霧|ミスト|スプレー|ヘアミスト|ボディミスト|スプラッシュ|コロンミスト/i },
      { id: 'fr_pf_roll', name: '滾珠・香膏・迷你香', test: /滾珠|ロールオン|香膏|練り香水|ソリッド|ミニ|アトマイザー|パフュームオイル/i },
      { id: 'fr_pf_edt', name: '淡香水・古龍水', test: /淡香水|オードトワレ|トワレ|オーデコロン|コロン|EDT/i },
      { id: 'fr_pf_edp', name: '淡香精・香水', test: null },
    ],
    'fragrance:body': [
      { id: 'fr_bd_hand', name: '護手霜', test: /護手|ハンド|ネイルクリーム/i },
      { id: 'fr_bd_scrub', name: '身體磨砂膏・去角質', test: /磨砂|去角質|スクラブ|スムーザー|ピーリング|Oh! Baby/i },
      { id: 'fr_bd_soap', name: '沐浴乳・香氛皂', test: /沐浴|ボディソープ|ボディウォッシュ|シャワーオイル|石けん|石鹸|ソープ/i },
      { id: 'fr_bd_lotion', name: '身體乳・身體霜・油', test: null },
    ],
    'fragrance:bath': [
      { id: 'fr_bt_salt', name: '浴鹽・艾普森鹽', test: /浴鹽|ソルト|エプソム|塩|バスソルト/i },
      { id: 'fr_bt_bomb', name: '泡澡球・沐浴露', test: /泡澡球|バスボム|バスミルク|バスオイル|沐浴露|メディテーション|液体/i },
      { id: 'fr_bt_tab', name: '碳酸泡澡錠・溫泉入浴粉', test: null },
    ],
    'fragrance:fabric': [
      { id: 'fr_fb_room', name: '空間擴香・蠟燭・線香', test: /擴香|ディフューザー|リード|蠟燭|キャンドル|線香|お香|インセンス|ルーム|サシェ|芳香/i },
      { id: 'fr_fb_soft', name: '柔軟精・香香豆', test: /柔軟|芳香豆|ビーズ|ハピネス|洗剤|ランドリー/i },
      { id: 'fr_fb_mist', name: '衣物香氛・除臭噴霧', test: null },
    ],

    // ===== 7. 家電・生活雜貨 (lifestyle) =====
    'lifestyle:appliance': [
      { id: 'lf_ap_dryer', name: '吹風機', test: /吹風機|ドライヤー|ナノケア|nanocare/i },
      { id: 'lf_ap_iron', name: '離子夾・電棒捲', test: /離子夾|電棒|ヘアアイロン|ストレートアイロン|カールアイロン|コテ|アイロン/i },
      { id: 'lf_ap_beauty', name: '美容儀・電動牙刷・理容', test: /美容儀|美顔器|ローラー|電動牙刷|電動歯ブラシ|シェーバー|脱毛|鼻毛|トリマー|マッサージ|スチーマー|リフト|EMS/i },
      { id: 'lf_ap_kitchen', name: '廚房・季節生活家電', test: /炊飯|トースター|ケトル|ミキサー|コーヒーメーカー|ホットプレート|電子レンジ|加湿|除湿|扇風機|ファン|ヒーター|ストーブ|こたつ|空気清浄|掃除機|クリーナー|洗濯/i },
      { id: 'lf_ap_misc', name: '照明・電池・3C生活家電', test: null },
    ],
    'lifestyle:home': [
      { id: 'lf_hm_clean', name: '洗劑・居家清潔海綿', test: /洗劑|洗剤|清潔|海綿|スポンジ|カビ|漂白|除菌|キッチンハイター|マジックリン|メラミン|ブラシ|たわし|クロス|ふきん|雑巾|コロコロ|去漬/i },
      { id: 'lf_hm_deod', name: '除臭・防蟲・暖暖包', test: /除臭|消臭|芳香|防蟲|虫よけ|蚊|防カビ|除湿|乾燥|暖暖包|カイロ|防虫/i },
      { id: 'lf_hm_kitchen', name: '廚房餐具・保鮮烹調', test: /鍋|フライパン|皿|碗|杯|グラス|マグ|水筒|ボトル|箸|スプーン|フォーク|包丁|まな板|ラップ|ホイル|保存袋|ジップ|タッパー|キッチン|飯勺|計量|ざる|ボウル|トング/i },
      { id: 'lf_hm_misc', name: '衛浴・收納・日用雜貨', test: null },
    ],
    'lifestyle:stationery': [
      { id: 'lf_st_pen', name: '原子筆・自動鉛筆', test: /原子筆|ボールペン|自動鉛筆|シャープ|シャーペン|鉛筆|クルトガ|フリクション|サラサ|ジェットストリーム|万年筆|替芯|替え芯|ペン/i },
      { id: 'lf_st_marker', name: '螢光筆・彩色筆・麥克筆', test: /螢光|蛍光|マーカー|サインペン|マジック|マイルドライナー|カラーペン|色鉛筆|クレヨン|筆ペン|ポスカ/i },
      { id: 'lf_st_note', name: '筆記本・手帳・便條紙', test: /筆記本|ノート|手帳|メモ|付箋|ふせん|便箋|原稿|ルーズリーフ|キャンパス|スケッチ/i },
      { id: 'lf_st_tape', name: '橡皮擦・修正帶・黏貼膠帶', test: /橡皮擦|消しゴム|修正|テープ|のり|接着|ボンド|マステ|マスキング|セロテープ|両面テープ/i },
      { id: 'lf_st_misc', name: '剪刀・資料夾・收納文具', test: null },
    ],

    // ===== 8. 服飾・配件 (fashion) =====
    'fashion:outerwear': [
      { id: 'fs_ow_tech', name: '機能發熱・涼感上衣', test: /HEATTECH|ヒートテック|AIRism|エアリズム|UV|涼感|發熱|吸濕|ドライ|DRY|スポーツ/i },
      { id: 'fs_ow_coat', name: '外套・大衣・羽絨', test: /外套|大衣|羽絨|夾克|ブルゾン|ジャケット|コート|ダウン|パーカ|ベスト|PUFFTECH|フリース|ボア|マウンテン/i },
      { id: 'fs_ow_knit', name: '針織衫・毛衣・開襟衫', test: /針織|毛衣|開襟|カーディガン|ニット|セーター|メリノ|カシミヤ/i },
      { id: 'fs_ow_sweat', name: '衛衣・帽T・家居服', test: /衛衣|大學T|帽T|家居|睡衣|スウェット|フーディー|トレーナー|ルームウェア|パジャマ|ラウンジ/i },
      { id: 'fs_ow_top', name: '襯衫・T恤・上衣', test: null },
    ],
    'fashion:bottoms_shoes': [
      { id: 'fs_bs_jeans', name: '牛仔褲・丹寧', test: /牛仔|丹寧|ジーンズ|デニム|バギー/i },
      { id: 'fs_bs_skirt', name: '裙裝・洋裝', test: /裙|洋裝|連身|スカート|ワンピース|サロペット|ドレス/i },
      { id: 'fs_bs_shoes', name: '鞋履・運動鞋・靴子', test: /鞋|靴|スニーカー|シューズ|ブーツ|サンダル|ローファー|パンプス|ミュール|バレエ|スリッポン/i },
      { id: 'fs_bs_pants', name: '寬褲・長褲・休閒褲', test: null },
    ],
    'fashion:accessories': [
      { id: 'fs_ac_bag', name: '肩背包・托特包・收納包', test: /包|袋|バッグ|ポーチ|トート|ショルダー|リュック|バックパック|ボストン|ウォレット|財布/i },
      { id: 'fs_ac_hat', name: '帽子・圍巾・手套', test: /帽|圍巾|手套|キャップ|ハット|ビーニー|マフラー|ストール|スカーフ|グローブ|手袋|ネックウォーマー/i },
      { id: 'fs_ac_jewel', name: '太陽眼鏡・皮帶・飾品', test: null },
    ],
    'fashion:socks_umbrella': [
      { id: 'fs_su_umb', name: '折疊傘・抗UV陽傘', test: /傘|雨具|レイン|アンブレラ|日傘/i },
      { id: 'fs_su_comp', name: '壓力襪・絲襪・內搭褲', test: /壓力|着圧|スリムウォーク|メディキュット|絲襪|ストッキング|タイツ|レギンス|內搭/i },
      { id: 'fs_su_inner', name: '機能口罩・貼身內著', test: /口罩|マスク|內衣|內褲|インナー|ブラ|ショーツ|ボクサー|ブリーフ|トランクス|キャミ|タンク/i },
      { id: 'fs_su_socks', name: '保暖襪・發熱襪・中筒襪', test: null },
    ],
  };

  const INDEX_MAP = {};
  Object.keys(DETAILS).forEach((key) => {
    INDEX_MAP[key] = {};
    DETAILS[key].forEach((d) => {
      INDEX_MAP[key][d.id] = d;
    });
  });

  function getDetailList(catId, subId) {
    return DETAILS[`${catId}:${subId}`] || [];
  }

  function getDetailObj(catId, subId, detailId) {
    const map = INDEX_MAP[`${catId}:${subId}`];
    return (map && map[detailId]) || null;
  }

  function classify(product) {
    if (!product) return '';
    const key = `${product.category}:${product.subcategory}`;
    const list = DETAILS[key];
    if (!list || !list.length) return '';
    const text = `${product.name || ''} ${product.jpName || ''} ${product.brand || ''}`;
    for (let i = 0; i < list.length; i += 1) {
      const rule = list[i];
      if (!rule.test) return rule.id;
      if (typeof rule.test === 'function') {
        if (rule.test(text)) return rule.id;
      } else if (rule.test.test(text)) {
        return rule.id;
      }
    }
    return list[list.length - 1].id;
  }

  window.JAPAN_TAXONOMY = {
    DETAILS,
    getDetailList,
    getDetailObj,
    classify,
  };
})();
