(function () {
  if (!window.JAPAN_CATALOG || !Array.isArray(window.JAPAN_CATALOG.PRODUCTS)) return;
  const FRIEND_PRODUCTS = [
  {
    "id": "fr-01",
    "name": "Seika 洗髮精",
    "jpName": "Seika 全 シャンプー 400ml",
    "brand": "Seika",
    "category": "skincare",
    "subcategory": "hair",
    "rating": 5,
    "priceJpy": 2398,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（Seika 全 シャンプー 400ml），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "bottle",
    "artTone": "#d4b8b5",
    "imageUrl": "https://sundrug-online.com/cdn/shop/files/4989793941164.jpg?v=1713162889",
    "productUrl": "https://www.cosme.net/variations/1218891/",
    "friendPick": true
  },
  {
    "id": "fr-02",
    "name": "Seika 髮膜",
    "jpName": "Seika 全 コンディショナー 400ml",
    "brand": "Seika",
    "category": "skincare",
    "subcategory": "hair",
    "rating": 5,
    "priceJpy": 2398,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（Seika 全 コンディショナー 400ml），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "bottle",
    "artTone": "#d4b8b5",
    "imageUrl": "https://sundrug-online.com/cdn/shop/files/4989793941201.jpg?v=1713162899",
    "productUrl": "https://www.cosme.net/variations/1219241/",
    "friendPick": true
  },
  {
    "id": "fr-03",
    "name": "LuLuLun Hydra 眼膜",
    "jpName": "ルルルン ハイドラ アイ フィラー",
    "brand": "LuLuLun",
    "category": "skincare",
    "subcategory": "mask",
    "rating": 5,
    "priceJpy": 1320,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（ルルルン ハイドラ アイ フィラー），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "mask",
    "artTone": "#dfd2b8",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/31/11/85/311185_1_200_q90.jpg",
    "productUrl": "https://www.cosme.net/variations/1223886/",
    "friendPick": true
  },
  {
    "id": "fr-04",
    "name": "IHADA 睡眠面膜",
    "jpName": "イハダ 薬用ナイトパック",
    "brand": "IHADA",
    "category": "skincare",
    "subcategory": "mask",
    "rating": 5,
    "priceJpy": 1980,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（イハダ 薬用ナイトパック），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "mask",
    "artTone": "#dfd2b8",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/30/24/68/302468_1.jpg",
    "productUrl": "https://www.cosme.net/variations/1152240/",
    "friendPick": true
  },
  {
    "id": "fr-05",
    "name": "Attenir 卸妝油",
    "jpName": "スキンクリア クレンズ オイル アロマタイプ",
    "brand": "Attenir",
    "category": "skincare",
    "subcategory": "cleanser",
    "rating": 5,
    "priceJpy": 1980,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（スキンクリア クレンズ オイル アロマタイプ），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "bottle",
    "artTone": "#dcd8cf",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/41/49/40/414940_1_200_q90.jpg",
    "productUrl": "https://www.cosme.com/products/detail.php?product_id=428473",
    "friendPick": true
  },
  {
    "id": "fr-06",
    "name": "CEZANNE 提亮粉餅",
    "jpName": "パールグロウハイライトN",
    "brand": "CEZANNE",
    "category": "makeup",
    "subcategory": "concealer",
    "rating": 5,
    "priceJpy": 748,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（パールグロウハイライトN），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "compact",
    "artTone": "#e2d2c6",
    "imageUrl": "https://www.cezanne.co.jp/uploads/lineup/4939553530817/img1_01.png",
    "productUrl": "https://www.cezanne.co.jp/lineup/4939553530817/",
    "friendPick": true,
    "variants": [
      {
        "label": "珠光打亮餅 N 03 オーロラミント",
        "priceJpy": 748
      },
      {
        "label": "珠光打亮餅 N 05 ムーンベージュ",
        "priceJpy": 748
      },
      {
        "label": "珠光打亮餅 01 シャンパンベージュ",
        "priceJpy": 660
      },
      {
        "label": "珠光打亮餅 04 シェルピンク",
        "priceJpy": 660
      }
    ]
  },
  {
    "id": "fr-07",
    "name": "CEZANNE 遮瑕 01",
    "jpName": "コンシーラークレヨンUV",
    "brand": "CEZANNE",
    "category": "makeup",
    "subcategory": "concealer",
    "rating": 5,
    "priceJpy": 638,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（コンシーラークレヨンUV），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "compact",
    "artTone": "#e2d2c6",
    "imageUrl": "https://www.cezanne.co.jp/uploads/lineup/4939553041177/img1_00.png",
    "productUrl": "https://www.cezanne.co.jp/lineup/4939553041177/",
    "friendPick": true,
    "variants": [
      {
        "label": "遮瑕蠟筆 UV 01 ベージュ系",
        "priceJpy": 638
      },
      {
        "label": "遮瑕蠟筆 UV 00 明るいベージュ系",
        "priceJpy": 638
      },
      {
        "label": "高遮瑕液 10 ライト系",
        "priceJpy": 660
      },
      {
        "label": "高遮瑕液 20 ナチュラル系",
        "priceJpy": 660
      },
      {
        "label": "校色遮瑕液 00 メリハリホワイト",
        "priceJpy": 748
      },
      {
        "label": "校色遮瑕液 10 クリアブルー",
        "priceJpy": 748
      },
      {
        "label": "校色遮瑕液 20 レタッチグリーン",
        "priceJpy": 748
      }
    ]
  },
  {
    "id": "fr-08",
    "name": "LION 去漬筆",
    "jpName": "ライオン トップ シミとりレスキュー",
    "brand": "LION",
    "category": "lifestyle",
    "subcategory": "home",
    "rating": 5,
    "priceJpy": 470,
    "whereToBuy": "大國藥妝 / 唐吉訶德 / 超市",
    "description": "朋友推薦精選清單品項（ライオン トップ シミとりレスキュー），建議通路：大國藥妝 / 唐吉訶德 / 超市。",
    "artType": "pouch",
    "artTone": "#bdb5a8",
    "imageUrl": "https://doc.lion.co.jp/uploads/grn/product/normal_image/284/ShimitoriRescue.png",
    "productUrl": "https://www.lion.co.jp/ja/products/284",
    "friendPick": true
  },
  {
    "id": "fr-09",
    "name": "SALONIA 金屬刮痧梳子",
    "jpName": "グロッシーケア メタルカッサコーム",
    "brand": "SALONIA",
    "category": "skincare",
    "subcategory": "hair",
    "rating": 5,
    "priceJpy": 2970,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（グロッシーケア メタルカッサコーム），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "bottle",
    "artTone": "#d4b8b5",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/39/36/66/393666_1_200_q90.jpg",
    "productUrl": "https://www.cosme.net/variations/1228869/",
    "friendPick": true,
    "variants": [
      {
        "label": "シルバー",
        "priceJpy": 2970
      },
      {
        "label": "ピンク",
        "priceJpy": 2970
      }
    ]
  },
  {
    "id": "fr-10",
    "name": "ROSY ROSA 粉撲",
    "jpName": "マルチファンデパフ 3P",
    "brand": "ROSY ROSA",
    "category": "makeup",
    "subcategory": "tools",
    "rating": 5,
    "priceJpy": 946,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（マルチファンデパフ 3P），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "brush",
    "artTone": "#6e655f",
    "imageUrl": "https://img-maquia.hpplus.jp/common/medium/image/ea/ea717e26-c5f3-4ea5-b489-ffd919ac71cf-700x700.jpg",
    "productUrl": "https://maquia.hpplus.jp/cosme/175527/",
    "friendPick": true,
    "variants": [
      {
        "label": "多用途粉底撲 3 入",
        "priceJpy": 946
      },
      {
        "label": "多用途粉底撲 薄型 2 入",
        "priceJpy": 550
      },
      {
        "label": "定妝粉撲",
        "priceJpy": 638
      },
      {
        "label": "小粉撲 3 入",
        "priceJpy": 550
      }
    ]
  },
  {
    "id": "fr-11",
    "name": "CALYPSO Magic Concealer 遮瑕",
    "jpName": "マジックコンシーラー E",
    "brand": "CALYPSO",
    "category": "makeup",
    "subcategory": "concealer",
    "rating": 5,
    "priceJpy": 1650,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（マジックコンシーラー E），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "compact",
    "artTone": "#e2d2c6",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/37/30/85/373085_1_200_q90.jpg",
    "productUrl": "https://www.cosme.net/variations/1173400/",
    "friendPick": true,
    "variants": [
      {
        "label": "サーモンベージュ",
        "priceJpy": 1650
      },
      {
        "label": "ピンクベージュ",
        "priceJpy": 1650
      },
      {
        "label": "イエローベージュ",
        "priceJpy": 1650
      },
      {
        "label": "グロッシーベージュ",
        "priceJpy": 1650
      }
    ]
  },
  {
    "id": "fr-12",
    "name": "TIRTIR 氣墊",
    "jpName": "MASK FIT RED CUSHION",
    "brand": "TIRTIR",
    "category": "makeup",
    "subcategory": "base",
    "rating": 5,
    "priceJpy": 2970,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（MASK FIT RED CUSHION），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "tube",
    "artTone": "#e5d8c8",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/31/67/65/316765_1_200_q90.jpg",
    "productUrl": "https://www.cosme.net/variations/1107959/",
    "friendPick": true,
    "variants": [
      {
        "label": "17C PORCELAIN",
        "priceJpy": 2970
      },
      {
        "label": "21C COOL IVORY",
        "priceJpy": 2970
      },
      {
        "label": "21N IVORY",
        "priceJpy": 2970
      },
      {
        "label": "21W NATURAL IVORY",
        "priceJpy": 2970
      },
      {
        "label": "23N SAND",
        "priceJpy": 2970
      }
    ]
  },
  {
    "id": "fr-13",
    "name": "KISSME 睫毛卸除液",
    "jpName": "ヒロインメイク スピーディーマスカラリムーバー",
    "brand": "KISSME",
    "category": "skincare",
    "subcategory": "cleanser",
    "rating": 5,
    "priceJpy": 924,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（ヒロインメイク スピーディーマスカラリムーバー），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "bottle",
    "artTone": "#dcd8cf",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/39/17/70/391770_1_200_q90.jpg",
    "productUrl": "https://www.cosme.net/variations/939936/",
    "friendPick": true,
    "variants": [
      {
        "label": "水色ボトル",
        "priceJpy": 924
      },
      {
        "label": "ピンクボトル",
        "priceJpy": 924
      }
    ]
  },
  {
    "id": "fr-14",
    "name": "Calamee 持妝局部面膜",
    "jpName": "Calamee メイクキープスクエアパック",
    "brand": "Calamee",
    "category": "skincare",
    "subcategory": "mask",
    "rating": 5,
    "priceJpy": 990,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（Calamee メイクキープスクエアパック），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "mask",
    "artTone": "#dfd2b8",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/22/22/08/222208_1_200_q90.jpg",
    "productUrl": "https://www.cosme.net/products/10270230/",
    "friendPick": true
  },
  {
    "id": "fr-15",
    "name": "曼秀雷敦 Acnes25 藥用抗痘霜",
    "jpName": "メンソレータム アクネス25 メディカルクリームEXa",
    "brand": "曼秀雷敦",
    "category": "medicine",
    "subcategory": "patch",
    "rating": 5,
    "priceJpy": 1320,
    "whereToBuy": "大國藥妝 / 松本清 / Sundrug",
    "description": "朋友推薦精選清單品項（メンソレータム アクネス25 メディカルクリームEXa），建議通路：大國藥妝 / 松本清 / Sundrug。",
    "artType": "patch",
    "artTone": "#d98a82",
    "imageUrl": "https://sundrug-online.com/cdn/shop/files/4987241192823.jpg",
    "productUrl": "https://sundrug-online.com/zh-hant/products/4987241192823",
    "friendPick": true
  },
  {
    "id": "fr-16",
    "name": "CANMAKE 腮紅",
    "jpName": "クリームチーク",
    "brand": "CANMAKE",
    "category": "makeup",
    "subcategory": "lip_cheek",
    "rating": 5,
    "priceJpy": 638,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（クリームチーク），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "lipstick",
    "artTone": "#c46f75",
    "imageUrl": "https://www.canmake.com/wp-content/uploads/2025/10/B00_69_col05_img_00.jpg",
    "productUrl": "https://www.canmake.com/item/detail/69/",
    "friendPick": true,
    "variants": [
      {
        "label": "奶油腮紅 05 スウィートアプリコット",
        "priceJpy": 638
      },
      {
        "label": "奶油腮紅 16 アーモンドテラコッタ",
        "priceJpy": 638
      },
      {
        "label": "奶油腮紅 21 タンジェリンティー",
        "priceJpy": 638
      },
      {
        "label": "奶油腮紅 23 キューピッドピンク",
        "priceJpy": 638
      },
      {
        "label": "奶油腮紅 24 ピーチムース",
        "priceJpy": 638
      },
      {
        "label": "奶油腮紅 25 さくらんぼホイップ",
        "priceJpy": 638
      },
      {
        "label": "透色奶油腮紅 CL01 クリアレッドハート",
        "priceJpy": 638
      },
      {
        "label": "珠光奶油腮紅 P01 ピーチダズル",
        "priceJpy": 638
      },
      {
        "label": "珠光奶油腮紅 P05 ペールライラック",
        "priceJpy": 638
      },
      {
        "label": "珠光奶油腮紅 P06 スウィートコーラル",
        "priceJpy": 638
      },
      {
        "label": "珠光奶油腮紅 P07 ストロベリーキャンディ",
        "priceJpy": 638
      },
      {
        "label": "花漾腮紅 01 ピーチフルール",
        "priceJpy": 880
      },
      {
        "label": "花漾腮紅 02 アプリコットフルール",
        "priceJpy": 880
      },
      {
        "label": "花漾腮紅 17 いちごミルクフルール",
        "priceJpy": 880
      },
      {
        "label": "花漾腮紅 18 ももホイップフルール",
        "priceJpy": 880
      },
      {
        "label": "花漾腮紅 19 さくらんぼソーダフルール",
        "priceJpy": 880
      },
      {
        "label": "花漾腮紅 20 バニラローズフルール",
        "priceJpy": 880
      },
      {
        "label": "花漾四色腮紅 B01 コットンコーラル",
        "priceJpy": 880
      }
    ]
  },
  {
    "id": "fr-17",
    "name": "CANMAKE 眼線",
    "jpName": "クリーミータッチライナー",
    "brand": "CANMAKE",
    "category": "makeup",
    "subcategory": "eye",
    "rating": 5,
    "priceJpy": 715,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（クリーミータッチライナー），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "palette",
    "artTone": "#c9b3a6",
    "imageUrl": "https://www.canmake.com/wp-content/uploads/2025/08/C05_36_col01_img_00.jpg",
    "productUrl": "https://www.canmake.com/item/detail/creamy-touch-liner/",
    "friendPick": true,
    "variants": [
      {
        "label": "極細眼線膠筆 15 カプチーノピンク",
        "priceJpy": 715
      },
      {
        "label": "極細眼線膠筆 01 ディープブラック",
        "priceJpy": 715
      },
      {
        "label": "極細眼線膠筆 02 ミディアムブラウン",
        "priceJpy": 715
      },
      {
        "label": "極細眼線膠筆 03 ダークブラウン",
        "priceJpy": 715
      },
      {
        "label": "極細眼線膠筆 04 ガーネットバーガンディ",
        "priceJpy": 715
      },
      {
        "label": "極細眼線膠筆 06 フォギープラム",
        "priceJpy": 715
      },
      {
        "label": "極細眼線膠筆 07 アズキブラウン",
        "priceJpy": 715
      },
      {
        "label": "極細眼線膠筆 09 ダージリンピンク",
        "priceJpy": 715
      },
      {
        "label": "極細眼線膠筆 11 クラウディーグレー",
        "priceJpy": 715
      },
      {
        "label": "極細眼線膠筆 16 プリティミルクティー",
        "priceJpy": 715
      },
      {
        "label": "極細眼線膠筆 17 キャンディピンク",
        "priceJpy": 715
      },
      {
        "label": "極細眼線膠筆 18 ラブリーチェリー",
        "priceJpy": 715
      },
      {
        "label": "透色眼線膠筆 01 チャーミーピンク",
        "priceJpy": 715
      },
      {
        "label": "透色眼線膠筆 40th トゥルーレッド",
        "priceJpy": 715
      },
      {
        "label": "極細眼線液 01 ブラック",
        "priceJpy": 990
      },
      {
        "label": "極細眼線液 02 ブラウン",
        "priceJpy": 990
      }
    ]
  },
  {
    "id": "fr-18",
    "name": "CANMAKE 蜜粉",
    "jpName": "マシュマロフィニッシュパウダー",
    "brand": "CANMAKE",
    "category": "makeup",
    "subcategory": "powder",
    "rating": 5,
    "priceJpy": 1034,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（マシュマロフィニッシュパウダー），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "powder",
    "artTone": "#ded4ce",
    "imageUrl": "https://www.canmake.com/wp-content/uploads/2025/08/A03_62_common_img_01_.jpg",
    "productUrl": "https://www.canmake.com/item/detail/marshmallow-finish-powder/",
    "friendPick": true,
    "variants": [
      {
        "label": "棉花糖蜜粉餅 MI マットアイボリーオークル",
        "priceJpy": 1034
      },
      {
        "label": "棉花糖蜜粉餅 ML マットライトオークル",
        "priceJpy": 1034
      },
      {
        "label": "棉花糖蜜粉餅 MB マットベージュオークル",
        "priceJpy": 1034
      },
      {
        "label": "棉花糖蜜粉餅 MO マットオークル",
        "priceJpy": 1034
      },
      {
        "label": "棉花糖蜜粉餅 Abloom 01 ディアレストブーケ",
        "priceJpy": 1034
      },
      {
        "label": "棉花糖蜜粉餅 Abloom 02 サクラチュール",
        "priceJpy": 1034
      },
      {
        "label": "棉花糖蜜粉餅 Abloom 03 プルメリアリース",
        "priceJpy": 1034
      },
      {
        "label": "光感蜜粉餅 Abloom 01 ハイドレンジアガーデン",
        "priceJpy": 1034
      },
      {
        "label": "光感蜜粉餅 Abloom 02 エメラルドハーバリウム",
        "priceJpy": 1034
      }
    ]
  },
  {
    "id": "fr-19",
    "name": "CANMAKE 睫毛膏",
    "jpName": "クイックラッシュカーラー",
    "brand": "CANMAKE",
    "category": "makeup",
    "subcategory": "eye",
    "rating": 5,
    "priceJpy": 748,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（クイックラッシュカーラー），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "palette",
    "artTone": "#c9b3a6",
    "imageUrl": "https://www.canmake.com/wp-content/uploads/2025/08/C02_40_col00_img_00.jpg",
    "productUrl": "https://www.canmake.com/item/detail/40/",
    "friendPick": true,
    "variants": [
      {
        "label": "捲翹睫毛膏 透明タイプ",
        "priceJpy": 748
      },
      {
        "label": "捲翹睫毛膏 BK ブラック",
        "priceJpy": 748
      },
      {
        "label": "捲翹睫毛膏 BR ブラウン",
        "priceJpy": 748
      },
      {
        "label": "纖細分明睫毛膏 01 クリア",
        "priceJpy": 748
      },
      {
        "label": "纖細分明睫毛膏 02 ブラック",
        "priceJpy": 748
      },
      {
        "label": "纖細分明睫毛膏 03 ブラウン",
        "priceJpy": 748
      },
      {
        "label": "極細刷頭睫毛膏 01 ブラック",
        "priceJpy": 792
      },
      {
        "label": "極細刷頭睫毛膏 02 ナチュラルブラウン",
        "priceJpy": 792
      },
      {
        "label": "極細刷頭睫毛膏 03 スウィートブラック",
        "priceJpy": 792
      }
    ]
  },
  {
    "id": "fr-20",
    "name": "LuLuLun Hydra EX 面膜",
    "jpName": "ルルルン ハイドラ EX マスク 7枚入",
    "brand": "LuLuLun",
    "category": "skincare",
    "subcategory": "mask",
    "rating": 5,
    "priceJpy": 990,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（ルルルン ハイドラ EX マスク 7枚入），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "mask",
    "artTone": "#dfd2b8",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/31/11/83/311183_1_200_q90.jpg",
    "productUrl": "https://www.cosme.net/variations/1159382/",
    "friendPick": true
  },
  {
    "id": "fr-21",
    "name": "KiSS 眼瞼下至筆",
    "jpName": "ズームアンダーライナー",
    "brand": "KiSS",
    "category": "makeup",
    "subcategory": "eye",
    "rating": 5,
    "priceJpy": 1430,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（ズームアンダーライナー），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "palette",
    "artTone": "#c9b3a6",
    "imageUrl": "https://img-maquia.hpplus.jp/common/medium/image/71/71d24abe-9af0-4c9a-b00a-a42e630cd696-700x700.jpg",
    "productUrl": "https://maquia.hpplus.jp/cosme/176504/",
    "friendPick": true,
    "variants": [
      {
        "label": "04 ダスクモーヴ",
        "priceJpy": 1430
      },
      {
        "label": "01 シナモンベージュ",
        "priceJpy": 1430
      },
      {
        "label": "02 スモーキーロゼ",
        "priceJpy": 1430
      },
      {
        "label": "03 コッパーブラウン",
        "priceJpy": 1430
      }
    ]
  },
  {
    "id": "fr-22",
    "name": "CANMAKE 果凍打亮",
    "jpName": "むにゅっとハイライター",
    "brand": "CANMAKE",
    "category": "makeup",
    "subcategory": "concealer",
    "rating": 5,
    "priceJpy": 638,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（むにゅっとハイライター），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "compact",
    "artTone": "#e2d2c6",
    "imageUrl": "https://www.canmake.com/wp-content/uploads/2025/08/A04_152_col01_img_01-1.jpg",
    "productUrl": "https://www.canmake.com/item/detail/munyutto-highlighter/",
    "friendPick": true,
    "variants": [
      {
        "label": "01 ムーンライトジェム",
        "priceJpy": 638
      },
      {
        "label": "02 ローズクォーツ",
        "priceJpy": 638
      },
      {
        "label": "03 ウォームルチル",
        "priceJpy": 638
      },
      {
        "label": "04 ブルートパーズ",
        "priceJpy": 638
      },
      {
        "label": "05 アメジストブルーム",
        "priceJpy": 638
      },
      {
        "label": "06 ピンクトパーズ",
        "priceJpy": 638
      }
    ]
  },
  {
    "id": "fr-23",
    "name": "WAKEMAKE 液態腮紅",
    "jpName": "シェイキングブラーチーク",
    "brand": "WAKEMAKE",
    "category": "makeup",
    "subcategory": "lip_cheek",
    "rating": 5,
    "priceJpy": 1430,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（シェイキングブラーチーク），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "lipstick",
    "artTone": "#c46f75",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/41/52/64/415264_1.jpg",
    "productUrl": "https://www.cosme.net/variations/1248202/",
    "friendPick": true,
    "variants": [
      {
        "label": "02 プラッシュ",
        "priceJpy": 1430
      },
      {
        "label": "03 スクイーズ",
        "priceJpy": 1430
      },
      {
        "label": "04 ベリーウェイ",
        "priceJpy": 1430
      },
      {
        "label": "05 ポスロー",
        "priceJpy": 1430
      },
      {
        "label": "06 フィグティー",
        "priceJpy": 1430
      },
      {
        "label": "10 ナッティーメロウ",
        "priceJpy": 1430
      },
      {
        "label": "11 クリームジンジャー",
        "priceJpy": 1430
      },
      {
        "label": "12 アーモンドベージュ",
        "priceJpy": 1430
      },
      {
        "label": "13 ローズグレープ",
        "priceJpy": 1430
      }
    ]
  },
  {
    "id": "fr-24",
    "name": "大創 DAISO 旅行刷具組",
    "jpName": "ダイソー メイクブラシセット",
    "brand": "大創 DAISO",
    "category": "makeup",
    "subcategory": "tools",
    "rating": 5,
    "priceJpy": 330,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（ダイソー メイクブラシセット），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "brush",
    "artTone": "#6e655f",
    "imageUrl": "./img/daiso-travel-brush.jpg",
    "productUrl": "https://jp.daisonet.com/search?q=%E3%83%A1%E3%82%A4%E3%82%AF%E3%83%96%E3%83%A9%E3%82%B7",
    "friendPick": true
  },
  {
    "id": "fr-25",
    "name": "ROSY ROSA 粉底刷",
    "jpName": "マルチファンデブラシ",
    "brand": "ROSY ROSA",
    "category": "makeup",
    "subcategory": "tools",
    "rating": 5,
    "priceJpy": 1078,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（マルチファンデブラシ），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "brush",
    "artTone": "#6e655f",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/26/09/13/260913_1.jpg",
    "productUrl": "https://www.cosme.com/products/detail.php?product_id=260914",
    "friendPick": true
  },
  {
    "id": "fr-26",
    "name": "ROSY ROSA 蜜粉刷",
    "jpName": "パウダーブラシEX",
    "brand": "ROSY ROSA",
    "category": "makeup",
    "subcategory": "tools",
    "rating": 5,
    "priceJpy": 2200,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（パウダーブラシEX），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "brush",
    "artTone": "#6e655f",
    "imageUrl": "https://img-maquia.hpplus.jp/common/medium/image/e0/e00586c6-e67f-47a7-8c65-8ef2d81a606b-700x700.jpg",
    "productUrl": "https://maquia.hpplus.jp/cosme/165925/",
    "friendPick": true
  },
  {
    "id": "fr-27",
    "name": "ROSY ROSA 遮瑕刷",
    "jpName": "フィンガータッチブラシ",
    "brand": "ROSY ROSA",
    "category": "makeup",
    "subcategory": "tools",
    "rating": 5,
    "priceJpy": 660,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（フィンガータッチブラシ），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "brush",
    "artTone": "#6e655f",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/34/98/59/349859_1.jpg",
    "productUrl": "https://www.cosme.net/products/10296335/",
    "friendPick": true
  },
  {
    "id": "fr-28",
    "name": "齒磨殿堂 藥用牙膏",
    "jpName": "歯磨き堂 薬用フレッシュペースト",
    "brand": "齒磨殿堂",
    "category": "medicine",
    "subcategory": "oral",
    "rating": 5,
    "priceJpy": 1848,
    "whereToBuy": "大國藥妝 / 松本清 / Sundrug",
    "description": "朋友推薦精選清單品項（歯磨き堂 薬用フレッシュペースト），建議通路：大國藥妝 / 松本清 / Sundrug。",
    "artType": "tube",
    "artTone": "#b7d4d6",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/31/92/43/319243_1.jpg",
    "productUrl": "https://www.cosme.net/variations/1243046/",
    "friendPick": true,
    "variants": [
      {
        "label": "スーパーミント",
        "priceJpy": 1848
      },
      {
        "label": "フレッシュ",
        "priceJpy": 1848
      }
    ]
  },
  {
    "id": "fr-29",
    "name": "CEZANNE 多用粉",
    "jpName": "トーンフィルターハイライト",
    "brand": "CEZANNE",
    "category": "makeup",
    "subcategory": "concealer",
    "rating": 5,
    "priceJpy": 693,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（トーンフィルターハイライト），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "compact",
    "artTone": "#e2d2c6",
    "imageUrl": "https://www.cezanne.co.jp/uploads/lineup/4939553530299/img1_01.png",
    "productUrl": "https://www.cezanne.co.jp/lineup/4939553530299/",
    "friendPick": true,
    "variants": [
      {
        "label": "01 フィルターベージュ",
        "priceJpy": 693
      },
      {
        "label": "02 フィルターピンク",
        "priceJpy": 693
      },
      {
        "label": "03 フィルターマット",
        "priceJpy": 693
      }
    ]
  },
  {
    "id": "fr-30",
    "name": "CEZANNE 影色淚袋筆",
    "jpName": "アンダーアイライナー",
    "brand": "CEZANNE",
    "category": "makeup",
    "subcategory": "eye",
    "rating": 5,
    "priceJpy": 660,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（アンダーアイライナー），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "palette",
    "artTone": "#c9b3a6",
    "imageUrl": "https://www.cezanne.co.jp/uploads/lineup/4939553530664/img1_01.png",
    "productUrl": "https://www.cezanne.co.jp/lineup/4939553530664/",
    "friendPick": true,
    "variants": [
      {
        "label": "01 影色ピンク",
        "priceJpy": 660
      },
      {
        "label": "02 忍ばせブラウン",
        "priceJpy": 660
      }
    ]
  },
  {
    "id": "fr-31",
    "name": "CANMAKE 臥蠶盤",
    "jpName": "プランぷくコーデアイズ",
    "brand": "CANMAKE",
    "category": "makeup",
    "subcategory": "eye",
    "rating": 5,
    "priceJpy": 792,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（プランぷくコーデアイズ），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "palette",
    "artTone": "#c9b3a6",
    "imageUrl": "https://www.canmake.com/wp-content/uploads/2025/08/4901008315980_5.jpg",
    "productUrl": "https://www.canmake.com/item/detail/plumpuku-coordinate-eyes/",
    "friendPick": true,
    "variants": [
      {
        "label": "02 サクラプランぷく",
        "priceJpy": 792
      },
      {
        "label": "01 アプリコットプランぷく",
        "priceJpy": 792
      },
      {
        "label": "03 ミルクティプランぷく",
        "priceJpy": 792
      }
    ]
  },
  {
    "id": "fr-32",
    "name": "Cp-Lip 唇紋橡皮擦",
    "jpName": "CPリップ＜唇用美容液＞",
    "brand": "Cp-Lip",
    "category": "skincare",
    "subcategory": "sun_lip",
    "rating": 5,
    "priceJpy": 1980,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（CPリップ＜唇用美容液＞），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "tube",
    "artTone": "#c4d5e3",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/25/25/71/252571_1_200_q90.jpg",
    "productUrl": "https://www.cosme.net/products/10271280/",
    "friendPick": true
  },
  {
    "id": "fr-33",
    "name": "LION PAIR 抗痘乳膏",
    "jpName": "ペアアクネクリームW（第2類医薬品）",
    "brand": "LION",
    "category": "medicine",
    "subcategory": "patch",
    "rating": 5,
    "priceJpy": 1149,
    "whereToBuy": "大國藥妝 / 松本清 / Sundrug",
    "description": "朋友推薦精選清單品項（ペアアクネクリームW（第2類医薬品）），建議通路：大國藥妝 / 松本清 / Sundrug。",
    "artType": "patch",
    "artTone": "#d98a82",
    "imageUrl": "https://sundrug-online.com/cdn/shop/files/4903301034506.jpg?v=1724576730",
    "productUrl": "https://www.cosme.net/products/2897424/",
    "friendPick": true,
    "variants": [
      {
        "label": "14g",
        "priceJpy": 1149
      },
      {
        "label": "24g",
        "priceJpy": 1754
      }
    ]
  },
  {
    "id": "fr-34",
    "name": "DHC 高保濕橄欖油護唇膏",
    "jpName": "エクストラモイスチュア リップクリーム",
    "brand": "DHC",
    "category": "skincare",
    "subcategory": "sun_lip",
    "rating": 5,
    "priceJpy": 1254,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（エクストラモイスチュア リップクリーム），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "tube",
    "artTone": "#c4d5e3",
    "imageUrl": "https://www.dhc.co.jp/dw/image/v2/BLLL_PRD/on/demandware.static/-/Sites-dhc_catalog-ms/default/dw6cb89324/large/22430/22430_G.png?sw=900&sh=900&sm=cut",
    "productUrl": "https://www.dhc.co.jp/goods/22430.html",
    "friendPick": true
  },
  {
    "id": "fr-35",
    "name": "CEZANNE 精華氣墊粉餅",
    "jpName": "セラムクッションファンデーション",
    "brand": "CEZANNE",
    "category": "makeup",
    "subcategory": "base",
    "rating": 5,
    "priceJpy": 1155,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（セラムクッションファンデーション），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "tube",
    "artTone": "#e5d8c8",
    "imageUrl": "https://www.cezanne.co.jp/uploads/lineup/4939553530725/img1_p5.png",
    "productUrl": "https://www.cezanne.co.jp/lineup/4939553530725/",
    "friendPick": true,
    "variants": [
      {
        "label": "P5 明るいピンクオークル系",
        "priceJpy": 1155
      },
      {
        "label": "N10 明るいオークル系",
        "priceJpy": 1155
      },
      {
        "label": "N20 自然なオークル系",
        "priceJpy": 1155
      }
    ]
  },
  {
    "id": "fr-36",
    "name": "CEZANNE 毛孔隱形蜜粉",
    "jpName": "毛穴レスフィックスパウダー",
    "brand": "CEZANNE",
    "category": "makeup",
    "subcategory": "powder",
    "rating": 5,
    "priceJpy": 858,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（毛穴レスフィックスパウダー），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "powder",
    "artTone": "#ded4ce",
    "imageUrl": "https://www.cezanne.co.jp/uploads/lineup/4939553530619/img1_01.png",
    "productUrl": "https://www.cezanne.co.jp/lineup/4939553530619/",
    "friendPick": true,
    "variants": [
      {
        "label": "CL クリア",
        "priceJpy": 858
      },
      {
        "label": "SL シアーラベンダー",
        "priceJpy": 858
      }
    ]
  },
  {
    "id": "fr-37",
    "name": "SHISEIDO 精華定妝蜜粉",
    "jpName": "エッセンス スキンセッティング パウダー",
    "brand": "SHISEIDO",
    "category": "makeup",
    "subcategory": "powder",
    "rating": 5,
    "priceJpy": 5500,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（エッセンス スキンセッティング パウダー），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "powder",
    "artTone": "#ded4ce",
    "imageUrl": "https://img-maquia.hpplus.jp/common/medium/image/4f/4ff96aa2-adc6-4994-9214-2e14908a604f-700x700.jpg",
    "productUrl": "https://www.cosme.net/products/10276467/",
    "friendPick": true,
    "variants": [
      {
        "label": "01 Hydrating GLOW",
        "priceJpy": 5500
      },
      {
        "label": "02 Smoothing MATTE",
        "priceJpy": 5500
      },
      {
        "label": "03 Pink Hydrating GLOW",
        "priceJpy": 5500
      }
    ]
  },
  {
    "id": "fr-38",
    "name": "KOSE 定妝噴霧 EX+",
    "jpName": "メイク キープ ミスト EX ＋",
    "brand": "KOSE",
    "category": "makeup",
    "subcategory": "powder",
    "rating": 5,
    "priceJpy": 1430,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（メイク キープ ミスト EX ＋），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "powder",
    "artTone": "#ded4ce",
    "imageUrl": "https://img-maquia.hpplus.jp/common/medium/image/71/71290b4e-f037-447e-b28a-878b632fae88-700x700.jpg",
    "productUrl": "https://www.cosme.net/products/10251452/",
    "friendPick": true,
    "variants": [
      {
        "label": "80ml",
        "priceJpy": 1430
      },
      {
        "label": "35ml",
        "priceJpy": 946
      }
    ]
  },
  {
    "id": "fr-39",
    "name": "CEZANNE 單色腮紅",
    "jpName": "チークブラッシュ",
    "brand": "CEZANNE",
    "category": "makeup",
    "subcategory": "lip_cheek",
    "rating": 5,
    "priceJpy": 550,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（チークブラッシュ），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "lipstick",
    "artTone": "#c46f75",
    "imageUrl": "https://www.cezanne.co.jp/uploads/lineup/4939553042877/img1_01.png",
    "productUrl": "https://www.cezanne.co.jp/lineup/4939553042877/",
    "friendPick": true,
    "variants": [
      {
        "label": "01 フォギーローズ",
        "priceJpy": 550
      },
      {
        "label": "02 シナモンブラウン",
        "priceJpy": 550
      },
      {
        "label": "03 ミルクモーヴ",
        "priceJpy": 550
      },
      {
        "label": "04 ピュアピンク",
        "priceJpy": 550
      },
      {
        "label": "05 メープルアプリコット",
        "priceJpy": 550
      },
      {
        "label": "06 フラワーコーラル",
        "priceJpy": 550
      }
    ]
  },
  {
    "id": "fr-40",
    "name": "CEZANNE 四色修容餅",
    "jpName": "ブレンドカラーシェーディング",
    "brand": "CEZANNE",
    "category": "makeup",
    "subcategory": "concealer",
    "rating": 5,
    "priceJpy": 781,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（ブレンドカラーシェーディング），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "compact",
    "artTone": "#e2d2c6",
    "imageUrl": "https://www.cezanne.co.jp/uploads/lineup/4939553530305/img1_01.png",
    "productUrl": "https://www.cezanne.co.jp/lineup/4939553530305/",
    "friendPick": true,
    "variants": [
      {
        "label": "01 ウォームトーン",
        "priceJpy": 781
      },
      {
        "label": "02 クールトーン",
        "priceJpy": 781
      },
      {
        "label": "03 メリハリトーン",
        "priceJpy": 781
      }
    ]
  },
  {
    "id": "fr-41",
    "name": "CANMAKE 八色眼影盤",
    "jpName": "プティパレットアイズ",
    "brand": "CANMAKE",
    "category": "makeup",
    "subcategory": "eye",
    "rating": 5,
    "priceJpy": 1078,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（プティパレットアイズ），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "palette",
    "artTone": "#c9b3a6",
    "imageUrl": "https://www.canmake.com/wp-content/uploads/2025/08/63b6665126477fe1bef0cd43fd35f173.jpg",
    "productUrl": "https://www.canmake.com/item/detail/petit-palette-eyes/",
    "friendPick": true,
    "variants": [
      {
        "label": "01 プリュムフラワー",
        "priceJpy": 1078
      },
      {
        "label": "02 ボヌールマロン",
        "priceJpy": 1078
      },
      {
        "label": "03 ミニョンヌリボン",
        "priceJpy": 1078
      },
      {
        "label": "04 アマンドブリュレ",
        "priceJpy": 1078
      },
      {
        "label": "05 ストロベリーペシェ",
        "priceJpy": 1078
      },
      {
        "label": "06 シュガーラルム",
        "priceJpy": 1078
      },
      {
        "label": "07 スウィートアムール",
        "priceJpy": 1078
      }
    ]
  },
  {
    "id": "fr-42",
    "name": "LUNASOL 四色眼影盤 N",
    "jpName": "アイカラーレーションN",
    "brand": "LUNASOL",
    "category": "makeup",
    "subcategory": "eye",
    "rating": 5,
    "priceJpy": 7700,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（アイカラーレーションN），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "palette",
    "artTone": "#c9b3a6",
    "imageUrl": "https://img-maquia.hpplus.jp/common/medium/image/e6/e6fe8f6b-1c01-4572-bf2d-332112e2a643-700x700.jpg",
    "productUrl": "https://www.cosme.net/products/10256092/",
    "friendPick": true,
    "variants": [
      {
        "label": "01 Nostalgic Time",
        "priceJpy": 7700
      },
      {
        "label": "02 Bitter Romance",
        "priceJpy": 7700
      },
      {
        "label": "03 Urban Classic",
        "priceJpy": 7700
      },
      {
        "label": "04 12°C signs of spring",
        "priceJpy": 7700
      },
      {
        "label": "05 Sunlit Reflet",
        "priceJpy": 7700
      },
      {
        "label": "06 Scented Haze",
        "priceJpy": 7700
      },
      {
        "label": "07 Vintage Petal",
        "priceJpy": 7700
      },
      {
        "label": "08 Autumn Mellow",
        "priceJpy": 7700
      },
      {
        "label": "09 Grape Meadow",
        "priceJpy": 7700
      },
      {
        "label": "17 Neo Depth",
        "priceJpy": 7700
      },
      {
        "label": "18 Harmonized Ray",
        "priceJpy": 7700
      },
      {
        "label": "19 Ash Moon",
        "priceJpy": 7700
      },
      {
        "label": "20 Icy Sugar",
        "priceJpy": 7700
      },
      {
        "label": "21 Peach Fusion",
        "priceJpy": 7700
      },
      {
        "label": "22 Alluring Clarity",
        "priceJpy": 7700
      },
      {
        "label": "23 Rosy Luster",
        "priceJpy": 7700
      },
      {
        "label": "24 Fearless Glow",
        "priceJpy": 7700
      },
      {
        "label": "25 Peridot Stone",
        "priceJpy": 7700
      }
    ]
  },
  {
    "id": "fr-43",
    "name": "Love Liner 極細眼線液筆 R5",
    "jpName": "ラブ・ライナー リキッドアイライナーR5",
    "brand": "Love Liner",
    "category": "makeup",
    "subcategory": "eye",
    "rating": 5,
    "priceJpy": 1760,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（ラブ・ライナー リキッドアイライナーR5），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "palette",
    "artTone": "#c9b3a6",
    "imageUrl": "https://img-maquia.hpplus.jp/common/medium/image/19/1930776a-0c0b-4263-8581-4d991a5d9d37-700x700.jpg",
    "productUrl": "https://www.cosme.net/products/10278904/",
    "friendPick": true,
    "variants": [
      {
        "label": "ブラック",
        "priceJpy": 1760
      },
      {
        "label": "ダークブラウン",
        "priceJpy": 1760
      },
      {
        "label": "ブラウン",
        "priceJpy": 1760
      },
      {
        "label": "ミルクブラウン",
        "priceJpy": 1760
      },
      {
        "label": "モカグレージュ",
        "priceJpy": 1760
      },
      {
        "label": "ロゼブラウン",
        "priceJpy": 1760
      }
    ]
  },
  {
    "id": "fr-44",
    "name": "dejavu 極細眼線膠筆",
    "jpName": "密着アイライナー 極細クリームペンシル",
    "brand": "dejavu",
    "category": "makeup",
    "subcategory": "eye",
    "rating": 5,
    "priceJpy": 1320,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（密着アイライナー 極細クリームペンシル），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "palette",
    "artTone": "#c9b3a6",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/28/50/67/285067_1.jpg",
    "productUrl": "https://www.cosme.net/products/10230576/",
    "friendPick": true,
    "variants": [
      {
        "label": "リアルブラック",
        "priceJpy": 1320
      },
      {
        "label": "ダークブラウン",
        "priceJpy": 1320
      },
      {
        "label": "ナチュラルブラウン",
        "priceJpy": 1320
      },
      {
        "label": "クラッシーモーヴ",
        "priceJpy": 1320
      },
      {
        "label": "オレンジショコラ",
        "priceJpy": 1320
      },
      {
        "label": "アッシュベージュ",
        "priceJpy": 1320
      },
      {
        "label": "シアーチャコール",
        "priceJpy": 1320
      },
      {
        "label": "アーモンドラテ",
        "priceJpy": 1320
      }
    ]
  },
  {
    "id": "fr-45",
    "name": "MAJOLICA MAJORCA 纖長睫毛膏",
    "jpName": "ラッシュエキスパンダー ネオラッシュ",
    "brand": "MAJOLICA MAJORCA",
    "category": "makeup",
    "subcategory": "eye",
    "rating": 5,
    "priceJpy": 1760,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（ラッシュエキスパンダー ネオラッシュ），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "palette",
    "artTone": "#c9b3a6",
    "imageUrl": "https://img-maquia.hpplus.jp/common/medium/image/fb/fb862476-ad15-42ba-9048-98226771aa16-700x700.jpg",
    "productUrl": "https://www.cosme.net/products/10289715/",
    "friendPick": true,
    "variants": [
      {
        "label": "BK909 ダークブラック",
        "priceJpy": 1760
      },
      {
        "label": "BR606 ダークブラウン",
        "priceJpy": 1760
      }
    ]
  },
  {
    "id": "fr-46",
    "name": "KATE 極細眉筆 0.8mm",
    "jpName": "アイブロウペンシルスーパースリム0.8",
    "brand": "KATE",
    "category": "makeup",
    "subcategory": "eye",
    "rating": 5,
    "priceJpy": 1100,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（アイブロウペンシルスーパースリム0.8），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "palette",
    "artTone": "#c9b3a6",
    "imageUrl": "https://img-maquia.hpplus.jp/common/medium/image/69/69d6738e-4dbc-4d1d-a9c1-e94324f3820d-700x700.jpg",
    "productUrl": "https://www.cosme.net/products/10279047/",
    "friendPick": true,
    "variants": [
      {
        "label": "BR-1 ベージュブラウン",
        "priceJpy": 1100
      },
      {
        "label": "BR-2 オリーブブラウン",
        "priceJpy": 1100
      },
      {
        "label": "BR-3 ナチュラルブラウン",
        "priceJpy": 1100
      },
      {
        "label": "BR-5 グレイッシュブラウン",
        "priceJpy": 1100
      },
      {
        "label": "BR-7 ココアブラウン",
        "priceJpy": 1100
      },
      {
        "label": "GY-1 ナチュラルグレー",
        "priceJpy": 1100
      },
      {
        "label": "GY-2 ビターグレージュ",
        "priceJpy": 1100
      }
    ]
  },
  {
    "id": "fr-47",
    "name": "Heavy Rotation 染眉膏 EX",
    "jpName": "カラーリングアイブロウEX",
    "brand": "Heavy Rotation",
    "category": "makeup",
    "subcategory": "eye",
    "rating": 5,
    "priceJpy": 924,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（カラーリングアイブロウEX），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "palette",
    "artTone": "#c9b3a6",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/34/12/91/341291_1.jpg",
    "productUrl": "https://www.cosme.net/products/10259166/",
    "friendPick": true,
    "variants": [
      {
        "label": "01 イエローブラウン",
        "priceJpy": 924
      },
      {
        "label": "03 アッシュブラウン",
        "priceJpy": 924
      },
      {
        "label": "04 ナチュラルブラウン",
        "priceJpy": 924
      },
      {
        "label": "05 ライトブラウン",
        "priceJpy": 924
      },
      {
        "label": "08 アッシュグレー",
        "priceJpy": 924
      },
      {
        "label": "09 ナチュラルアッシュ",
        "priceJpy": 924
      },
      {
        "label": "12 グレイッシュベージュ",
        "priceJpy": 924
      },
      {
        "label": "13 マイルドブラウン",
        "priceJpy": 924
      },
      {
        "label": "14 シフォンベージュ",
        "priceJpy": 924
      },
      {
        "label": "15 ダスキーローズ",
        "priceJpy": 924
      },
      {
        "label": "16 アッシュグレージュ",
        "priceJpy": 924
      }
    ]
  },
  {
    "id": "fr-48",
    "name": "CEZANNE 影色唇筆",
    "jpName": "影色リップメイカー",
    "brand": "CEZANNE",
    "category": "makeup",
    "subcategory": "lip_cheek",
    "rating": 5,
    "priceJpy": 660,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（影色リップメイカー），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "lipstick",
    "artTone": "#c46f75",
    "imageUrl": "https://www.cezanne.co.jp/uploads/lineup/4939553043423/img1_01.png",
    "productUrl": "https://www.cezanne.co.jp/lineup/4939553043423/",
    "friendPick": true,
    "variants": [
      {
        "label": "01 ウォームベージュ",
        "priceJpy": 660
      },
      {
        "label": "02 クールピンク",
        "priceJpy": 660
      },
      {
        "label": "03 ソフトコーラル",
        "priceJpy": 660
      }
    ]
  },
  {
    "id": "fr-49",
    "name": "KATE 水光唇釉",
    "jpName": "リップモンスター クリスタルポッド",
    "brand": "KATE",
    "category": "makeup",
    "subcategory": "lip_cheek",
    "rating": 5,
    "priceJpy": 1650,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（リップモンスター クリスタルポッド），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "lipstick",
    "artTone": "#c46f75",
    "imageUrl": "https://img-maquia.hpplus.jp/common/medium/image/49/49481bd4-fc0f-465a-86bf-aaff7d2a4662-700x700.jpg",
    "productUrl": "https://www.cosme.net/products/10279044/",
    "friendPick": true,
    "variants": [
      {
        "label": "CP01 クリスタルの予言",
        "priceJpy": 1650
      },
      {
        "label": "CP02 ピンクファントム",
        "priceJpy": 1650
      },
      {
        "label": "CP03 幻想ラグーン",
        "priceJpy": 1650
      },
      {
        "label": "CP04 夢幻ドロップ",
        "priceJpy": 1650
      },
      {
        "label": "CP05 幽光ローズ",
        "priceJpy": 1650
      }
    ]
  },
  {
    "id": "fr-50",
    "name": "CANMAKE 嘟嘟染唇膏",
    "jpName": "むちぷるティント",
    "brand": "CANMAKE",
    "category": "makeup",
    "subcategory": "lip_cheek",
    "rating": 5,
    "priceJpy": 770,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（むちぷるティント），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "lipstick",
    "artTone": "#c46f75",
    "imageUrl": "https://www.canmake.com/wp-content/uploads/2025/08/D02_167_col02_img_01.jpg",
    "productUrl": "https://www.canmake.com/item/detail/muchi-puru-tint/",
    "friendPick": true,
    "variants": [
      {
        "label": "02 モモ",
        "priceJpy": 770
      },
      {
        "label": "05 フィグピューレ",
        "priceJpy": 770
      },
      {
        "label": "06 ラズベリーケーキ",
        "priceJpy": 770
      },
      {
        "label": "07 フルーツオレ",
        "priceJpy": 770
      },
      {
        "label": "08 サクラロール",
        "priceJpy": 770
      },
      {
        "label": "40thx ストロベリーボンボン",
        "priceJpy": 770
      }
    ]
  },
  {
    "id": "fr-51",
    "name": "RMK 水潤唇膏",
    "jpName": "デューイーメルト リップカラー",
    "brand": "RMK",
    "category": "makeup",
    "subcategory": "lip_cheek",
    "rating": 5,
    "priceJpy": 4180,
    "whereToBuy": "松本清 / LOFT / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（デューイーメルト リップカラー），建議通路：松本清 / LOFT / @cosme / 唐吉訶德。",
    "artType": "lipstick",
    "artTone": "#c46f75",
    "imageUrl": "https://img-maquia.hpplus.jp/common/medium/image/b9/b9205dde-956e-47ec-8487-1de96503f889-700x700.jpg",
    "productUrl": "https://www.cosme.net/products/10251821/",
    "friendPick": true,
    "variants": [
      {
        "label": "01 マイ チャイ",
        "priceJpy": 4180
      },
      {
        "label": "02 レイディアント ラセット",
        "priceJpy": 4180
      },
      {
        "label": "03 シャイ ハート",
        "priceJpy": 4180
      },
      {
        "label": "04 ルビー ラビリンス",
        "priceJpy": 4180
      },
      {
        "label": "05 ムーンリット モーブ",
        "priceJpy": 4180
      },
      {
        "label": "06 ライプ グァバ",
        "priceJpy": 4180
      },
      {
        "label": "07 ピュア プラリネ",
        "priceJpy": 4180
      },
      {
        "label": "08 アンバー クイーン",
        "priceJpy": 4180
      },
      {
        "label": "09 プランプ プラム",
        "priceJpy": 4180
      },
      {
        "label": "10 サクラ シーン",
        "priceJpy": 4180
      },
      {
        "label": "11 スパイラル オブ ライフ",
        "priceJpy": 4180
      },
      {
        "label": "12 スイート サブライム",
        "priceJpy": 4180
      },
      {
        "label": "13 ヘーゼル ハーモニー",
        "priceJpy": 4180
      }
    ]
  },
  {
    "id": "fr-52",
    "name": "Obagi 護唇精華",
    "jpName": "ダーマパワーX リップエッセンス",
    "brand": "Obagi",
    "category": "skincare",
    "subcategory": "sun_lip",
    "rating": 5,
    "priceJpy": 1650,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（ダーマパワーX リップエッセンス），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "tube",
    "artTone": "#c4d5e3",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/39/89/43/398943_1_200_q90.jpg",
    "productUrl": "https://www.cosme.net/products/10098857/",
    "friendPick": true
  },
  {
    "id": "fr-53",
    "name": "ANESSA 防曬凝膠",
    "jpName": "パーフェクトUV スキンケアジェル NB",
    "brand": "ANESSA",
    "category": "skincare",
    "subcategory": "sun_lip",
    "rating": 5,
    "priceJpy": 2508,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（パーフェクトUV スキンケアジェル NB），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "tube",
    "artTone": "#c4d5e3",
    "imageUrl": "https://img-maquia.hpplus.jp/common/medium/image/b8/b82c8617-d36d-4fa1-a89d-8ab51d5cfc31-700x700.jpg",
    "productUrl": "https://www.cosme.net/products/10288945/",
    "friendPick": true,
    "variants": [
      {
        "label": "90g",
        "priceJpy": 2508
      },
      {
        "label": "40g",
        "priceJpy": 1496
      }
    ]
  },
  {
    "id": "fr-54",
    "name": "FANCL 溫和卸妝油",
    "jpName": "マイルドクレンジング オイル",
    "brand": "FANCL",
    "category": "skincare",
    "subcategory": "cleanser",
    "rating": 5,
    "priceJpy": 1980,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（マイルドクレンジング オイル），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "bottle",
    "artTone": "#dcd8cf",
    "imageUrl": "https://img-maquia.hpplus.jp/common/medium/image/ba/ba0df8ff-4489-4c2f-990f-62c0c6108c6b-700x700.jpg",
    "productUrl": "https://www.cosme.net/products/10288031/",
    "friendPick": true,
    "variants": [
      {
        "label": "120ml",
        "priceJpy": 1980
      },
      {
        "label": "60ml",
        "priceJpy": 1188
      },
      {
        "label": "20ml",
        "priceJpy": 495
      }
    ]
  },
  {
    "id": "fr-55",
    "name": "ORBIS 卸妝油",
    "jpName": "オルビス ザ クレンジング オイル",
    "brand": "ORBIS",
    "category": "skincare",
    "subcategory": "cleanser",
    "rating": 5,
    "priceJpy": 2200,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（オルビス ザ クレンジング オイル），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "bottle",
    "artTone": "#dcd8cf",
    "imageUrl": "https://img-maquia.hpplus.jp/common/medium/image/15/1528def4-4ca9-4bc4-a334-6394c223e9c0-560x560.jpg",
    "productUrl": "https://www.cosme.net/products/10272213/",
    "friendPick": true,
    "variants": [
      {
        "label": "120ml",
        "priceJpy": 2200
      },
      {
        "label": "50ml",
        "priceJpy": 1210
      }
    ]
  },
  {
    "id": "fr-56",
    "name": "Bioré 泥膜洗面乳",
    "jpName": "おうちdeエステ ディープクレイ洗顔",
    "brand": "Bioré",
    "category": "skincare",
    "subcategory": "cleanser",
    "rating": 5,
    "priceJpy": 1237,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（おうちdeエステ ディープクレイ洗顔），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "bottle",
    "artTone": "#dcd8cf",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/40/18/77/401877_1_200_q90.jpg",
    "productUrl": "https://www.cosme.net/products/10292093/",
    "friendPick": true
  },
  {
    "id": "fr-57",
    "name": "Melano CC 美白精華 Premium",
    "jpName": "メラノCC 薬用しみ集中対策プレミアム美容液",
    "brand": "Melano CC",
    "category": "skincare",
    "subcategory": "essence",
    "rating": 5,
    "priceJpy": 1628,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（メラノCC 薬用しみ集中対策プレミアム美容液），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "dropper",
    "artTone": "#cfd8d4",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/22/24/48/222448_1_200_q90.jpg",
    "productUrl": "https://www.cosme.net/products/10205607/",
    "friendPick": true
  },
  {
    "id": "fr-58",
    "name": "Naturie 薏仁化妝水",
    "jpName": "ハトムギ化粧水",
    "brand": "Naturie",
    "category": "skincare",
    "subcategory": "essence",
    "rating": 5,
    "priceJpy": 698,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（ハトムギ化粧水），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "dropper",
    "artTone": "#cfd8d4",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/28/20/03/282003_1.jpg",
    "productUrl": "https://www.cosme.net/products/10229168/",
    "friendPick": true
  },
  {
    "id": "fr-59",
    "name": "Curel 保濕噴霧",
    "jpName": "ディープモイスチャースプレー",
    "brand": "Curel",
    "category": "skincare",
    "subcategory": "essence",
    "rating": 5,
    "priceJpy": 1980,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（ディープモイスチャースプレー），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "dropper",
    "artTone": "#cfd8d4",
    "imageUrl": "https://img-maquia.hpplus.jp/common/medium/image/83/83b2d70e-b46d-4f47-9249-36fe139821eb-700x700.jpg",
    "productUrl": "https://www.cosme.net/products/10189923/",
    "friendPick": true,
    "variants": [
      {
        "label": "60g",
        "priceJpy": 990
      },
      {
        "label": "150g",
        "priceJpy": 1980
      },
      {
        "label": "250g",
        "priceJpy": 2750
      }
    ]
  },
  {
    "id": "fr-60",
    "name": "CareCera 前導保濕乳液",
    "jpName": "ケアセラ AP高保湿先行バリア乳液",
    "brand": "CareCera",
    "category": "skincare",
    "subcategory": "essence",
    "rating": 5,
    "priceJpy": 1870,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（ケアセラ AP高保湿先行バリア乳液），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "dropper",
    "artTone": "#cfd8d4",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/34/80/69/348069_1.jpg",
    "productUrl": "https://www.cosme.net/products/10260029/",
    "friendPick": true
  },
  {
    "id": "fr-61",
    "name": "SANA 豆乳眼霜",
    "jpName": "なめらか本舗 リンクルアイクリーム N",
    "brand": "SANA",
    "category": "skincare",
    "subcategory": "essence",
    "rating": 5,
    "priceJpy": 1045,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（なめらか本舗 リンクルアイクリーム N），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "dropper",
    "artTone": "#cfd8d4",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/17/19/35/171935_1.jpg",
    "productUrl": "https://www.cosme.net/products/10171370/",
    "friendPick": true,
    "variants": [
      {
        "label": "20g",
        "priceJpy": 1045
      },
      {
        "label": "30g 増量",
        "priceJpy": 1375
      }
    ]
  },
  {
    "id": "fr-62",
    "name": "Cape 直髮定型噴霧",
    "jpName": "ケープ for Straight",
    "brand": "Cape",
    "category": "skincare",
    "subcategory": "hair",
    "rating": 5,
    "priceJpy": 1089,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（ケープ for Straight），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "bottle",
    "artTone": "#d4b8b5",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/43/01/10/430110_1_200_q90.jpg",
    "productUrl": "https://www.cosme.net/products/10290715/",
    "friendPick": true,
    "variants": [
      {
        "label": "140g",
        "priceJpy": 1089
      },
      {
        "label": "50g",
        "priceJpy": 602
      }
    ]
  },
  {
    "id": "fr-63",
    "name": "Matomage 碎髮固定膏",
    "jpName": "まとめ髪スティック スーパーホールド",
    "brand": "Matomage",
    "category": "skincare",
    "subcategory": "hair",
    "rating": 5,
    "priceJpy": 693,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（まとめ髪スティック スーパーホールド），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "bottle",
    "artTone": "#d4b8b5",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/36/89/19/368919_1_200_q90.jpg",
    "productUrl": "https://www.cosme.net/products/10270160/",
    "friendPick": true
  },
  {
    "id": "fr-64",
    "name": "plus eau 瀏海定型棒",
    "jpName": "ポイントリペア スーパーハード",
    "brand": "plus eau",
    "category": "skincare",
    "subcategory": "hair",
    "rating": 5,
    "priceJpy": 1210,
    "whereToBuy": "松本清 / 大國藥妝 / @cosme / 唐吉訶德",
    "description": "朋友推薦精選清單品項（ポイントリペア スーパーハード），建議通路：松本清 / 大國藥妝 / @cosme / 唐吉訶德。",
    "artType": "bottle",
    "artTone": "#d4b8b5",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/41/23/70/412370_1_200_q90.jpg",
    "productUrl": "https://www.cosme.net/products/10249304/",
    "friendPick": true
  },
  {
    "id": "fr-65",
    "name": "プロ・業務用 護手霜",
    "jpName": "プロ・業務用 ハンドクリーム 無香料",
    "brand": "プロ・業務用",
    "category": "fragrance",
    "subcategory": "body",
    "rating": 5,
    "priceJpy": 1320,
    "whereToBuy": "LOFT / 松本清 / 大國藥妝",
    "description": "朋友推薦精選清單品項（プロ・業務用 ハンドクリーム 無香料），建議通路：LOFT / 松本清 / 大國藥妝。",
    "artType": "bottle",
    "artTone": "#dfd7cd",
    "imageUrl": "https://www.cosme.com/upload/save_image/product/00/27/70/11/277011_1_200_q90.jpg",
    "productUrl": "https://www.cosme.net/products/10095451/",
    "friendPick": true,
    "variants": [
      {
        "label": "60g",
        "priceJpy": 1320
      },
      {
        "label": "120g",
        "priceJpy": 1980
      }
    ]
  },
  {
    "id": "fr-66",
    "name": "LION 休足時間 腿部涼感貼",
    "jpName": "休足時間 足すっきりシート",
    "brand": "LION",
    "category": "medicine",
    "subcategory": "patch",
    "rating": 5,
    "priceJpy": 932,
    "whereToBuy": "大國藥妝 / 松本清 / Sundrug",
    "description": "朋友推薦精選清單品項（休足時間 足すっきりシート），建議通路：大國藥妝 / 松本清 / Sundrug。",
    "artType": "patch",
    "artTone": "#d98a82",
    "imageUrl": "https://sundrug-online.com/cdn/shop/files/4570097351010.jpg?v=1775699442",
    "productUrl": "https://www.cosme.net/products/2916791/",
    "friendPick": true
  }
];
  window.JAPAN_CATALOG.PRODUCTS.push(...FRIEND_PRODUCTS);
})();
