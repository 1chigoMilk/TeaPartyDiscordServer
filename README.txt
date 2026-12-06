みんなでお茶会 公式サイト 続行・引継ぎ
内容版：V26.12.07.0453
作業日：2026年12月7日（日本時間）
対象：みんなでお茶会公式サイト／全22 HTML・95ファイル
正本：1chigoMilk/TeaPartyDiscordServer / main
公開URL：https://1chigomilk.github.io/TeaPartyDiscordServer/
前回制作版：V26.12.07.0451
公開前の照合基準：bba813c4c9ab113b872a4d19bcaa0fe2d9b0b7b1
上のSHAは今回の公開処理前の基準であり、公開完了後のmainを示す値ではない。

【そのまま続行可能なプロンプト】
このフォルダの「みんなでお茶会」公式サイトの続きを行ってください。最初にREADME.md、仕様書.txt、作業報告書.txtの現行部を読み、後半の旧版履歴と区別してください。現行版はV26.12.07.0453、22 HTML・95ファイルです。既存ファイル名と階層を変えず、省略したコードや代替プレースホルダーを入れないでください。公開先は既存の1chigoMilk/TeaPartyDiscordServerのmainとGitHub Pagesです。次の作業では実際のmainと確定した公開記録を読み、独立した更新を取り込んでから変更を行ってください。古い公開前SHAを最新mainだと思い込んで上書きしないでください。

今回の依頼原文：
「ちるたいむBot公式サイト、お茶会公式サイトともに、テキスト・イラスト両方の細部までしっかり検査しブラッシュアップ、最新版反映を行なって」
「集合画像も更新して
センターは運営3名で確定
すいさんとそまさんは横並びになるように」

このフォルダはお茶会側です。Bot公式サイトとBot実装を混同しないでください。今回の最新版反映は依頼範囲に含まれます。公開は本文・画像・参照先・版識別子を揃えた原子的なコミットとして行い、途中状態を配信しないようにします。公開先を新設・移転しません。最終コミットSHAとPagesの配信確認結果は、別途配布する作業報告・反映記録に記載します。

正式キャラクター名は「ころ」「すい」「みかげくん」「壱語兄さん」。敬称の一律付加・除去は行わず、名前そのものとして扱う。「ちるたいむ」の日本語名と製品名 Ch1llTimeBot も従来どおり区別する。

ちるたいむの二つ名を「もうひとりのいちごみるく」に統一する。分身としての関係性を端的に示し、AI・アシスタントとしての役割は既存の紹介本文で説明する。

いちごみるくの二つ名は「お茶会のアンダーボス」。あーるぐれいの「お茶会のボス」、ちるたいむの「もうひとりのいちごみるく」と対応する。いちごみるくの追加設定資料（1024×1536 WebP）に基づき、人物像・基本プロフィール・組織内の役割・外見・得意分野・コーヒーブースト・能力評価・武器設定を個別ページに整理。誕生日等は創作キャラクターの設定としてのみ扱う。指定された親父ギャグ要素は紹介ページに採用せず、資料画像そのものも公開しない。二つ名、既存の立ち絵、一覧、URL、他の14人の設定を保持する。

いちごみるくの公開設定から性別・身長・利き手に加え、体格、一人称・二人称、数値による能力評価、決め台詞を除外する。「ティーパーティー」という表記は本文で「お茶会」に統一し、プロフィールの所属表記を外して役職のみを残す。二つ名、人物像、得意分野、覚醒能力、武器設定、既存画像、URL、他の14人のページは維持する。除外した項目は今後も再掲載しない。

対象キャラクターは15名：いちごみるく、あーるぐれい、ちるたいむ、ユニ、饂飩、鈍茶、みかげくん、ころ、リンク、ビス、そま、すい、黄緑、壱語兄さん、まっちゃ。ちるたいむとすいを混同せず、魔女帽子はころ、茶赤の髪と黒赤の衣装は壱語兄さんです。キャラクターちるたいむと製品Ch1llTimeBotも区別してください。まっちゃの資料の「好きなキャラクター」欄にいるナヴィアをまっちゃ本人として扱わないでください。

今回の集合絵は15人。前列左から、すい、そま、あーるぐれい、いちごみるく、ちるたいむ、鈍茶、ビス。後列左から、壱語兄さん、饂飩、黄緑、リンク、ころ、ユニ、みかげくん、まっちゃです。中心3人はあーるぐれい・いちごみるく・ちるたいむ、すいとそまは隣接。最終原画の人数・配置・ころの無点火ろうそく3本・眼鏡の有無は独立した目視でも確認しました。通常、モバイル、JPEG、PNG、拡大用WebPの5ファイルを同期。創作キャラクターの人数を実在会員数と解釈しないでください。

活動画像tea-kinetic-strategyとtea-discord-loungeは通常版・mobile版の双方を修正済み。帽子上部、角、目元などを資料へ合わせています。通常版は1672×941、mobile版は800×450で、HTML寸法とsrcset1672wを同期しています。集合の通常版は1672×941、mobile版は836×471。拡大用original WebPは原画のRGBと一致する可逆版です。

全15人の背景付き全身絵30枚は前版V26.12.06.1929から変更していません。詳細1024×1536、一覧480×720の2:3。portraitというファイル名でも現在は全景の縮小版です。単色や切り抜き背景へ戻さず、お茶会の書庫・サロン、暖かい室内光と窓の光を保ってください。元のPNG、一覧素材、HTML寸法、CSSの2:3・contain、拡大リンクを一体として維持します。全員を同じ髪・衣装に寄せないでください。

紹介文、特に欠けているメンバーの新しい人物設定は引き続き保留です。リンク・ビス・まっちゃの性格、関係性、好みなどを推測補完しないでください。今回の追加依頼に基づき、ちるたいむの青いネクタイ、ころの紫・紺のリボン、すいの白衣・目玉の髪飾りという確認済み外見を訂正しました。すいは冒頭とmetadataの5箇所も同期しています。いちごみるくは追加設定資料に基づき更新し、他の14人の既存人物紹介は保持。旧版の「既存14人の全紹介・外見欄がバイト一致」「リボン/羽根の用語修正は保留」という状態はこの版には適用しません。

全22ページの7主要導線、15カード、15人の前後移動、canonical/OGP/Twitter/JSON-LDとsitemap22 URLを維持してください。モバイルナビの境界はCSSとJSとも1280px。画像拡大dialogと通常href、JavaScript無効時の基本操作、Escape・フォーカス復帰を保持してください。規約13節とrules.txt、招待条件、UID881381806、X連絡先、Search Console確認、既存95パスを維持します。古い画像は全て不変という方針ではありません。今回の対象画像を正しい新版へ更新したうえで、既存ファイル名を維持しています。

静的検査は両サイト合算29 HTML・1,627ローカル参照・189 fragment・25 srcset候補・75画像・29 JSON-LD・29サイトマップURLなどでエラー0、警告0。お茶会の規約と95パス、15人の対応、既存の人物像の本文も検査済みです。実Chromeの表示検査は29ページ×12幅＋低画面高6件＝354件を完了し、エラー0です。幅は320/390/760/761/800/801/960/961/1280/1281/1440/1920px、基本高さ844px、低画面高768×360px。お茶会267件・Bot87件、延べ1,054画像を読み込み・デコードしました。集合絵/まっちゃの拡大、Escape、フォーカス復帰、前後/一覧移動も確認済み。追加操作では、低画面高のメニュースクロール、Escapeでsummaryへ戻ること、末尾からTabで離脱すると閉じること、幅960→961でのBotメニュー閉鎖とデスクトップナビ表示を確認しました。JavaScript無効のお茶会では390×844のまっちゃページでネイティブメニュー7項目と1024×1536の原画像への移動、BotではFAQ音声項目のネイティブ展開を確認済みです。前版179件は旧版の成功結果です。最終コミットSHAと本番配信確認は別途配布する作業報告・反映記録を参照してください。

リンクのほくろ自体は確認できても、本人右目下という指定側は設定画の図とラベルに曖昧さが残ります。細かい刺繍、金具の数、厳密な余白の一致を技術検査で保証しないでください。今回の集合絵は座位を含むため、全員の全身が見えると説明しないでください。実機iOS/Android、Safari/Firefox、外部SNSのカードキャッシュは、別途確認しない限り検証済みとしないでください。

共通CSSやJSの該当本体を直接整理し、重複上書き規則やその場限りのガードを増やさないでください。Botの非公開モデル振り分け、内部コード、認証情報、個人情報はこの公開サイトに入れません。制作原画・設定資料・正確なプロンプト・詳細検証記録は別の非公開引継ぎで管理し、公開ソースへ一括投入しないでください。

【構造的な変更意図】
V1929では、原画・一覧画像・HTML寸法・CSS・拡大リンクを2:3の全景表示へ統合した。V2014では、その15人の個別体系を保ち、集合・活動画像と本文・metadata・srcset・版識別子を同じ現行資料へ揃えた。設定確認のできる訂正と、新しい人物像の創作を分けて扱う。公開は各ファイルをばらばらに更新せず、検証した一式を既存リポジトリへまとめる。

【変更履歴】
V26.12.07.0453：いちごみるくの公開設定から性別・身長・利き手に加え、体格、一人称・二人称、数値による能力評価、決め台詞を除外する。「ティーパーティー」という表記は本文で「お茶会」に統一し、プロフィールの所属表記を外して役職のみを残す。二つ名、人物像、得意分野、覚醒能力、武器設定、既存画像、URL、他の14人のページは維持する。除外した項目は今後も再掲載しない。 HTML1件と4文書を更新。
V26.12.07.0451：いちごみるくの公開プロフィールから性別・身長・利き手を除外する。身長と併記されていた体格は独立項目として維持する。その他の設定、画像、URL、一覧、他の14人のページは変更しない。今後の設定資料反映でも除外した3項目を再掲載しない。 HTML1件と4文書を更新。
V26.12.07.0446：いちごみるくの追加設定資料（1024×1536 WebP）に基づき、人物像・基本プロフィール・組織内の役割・外見・得意分野・コーヒーブースト・能力評価・武器設定を個別ページに整理。誕生日等は創作キャラクターの設定としてのみ扱う。指定された親父ギャグ要素は紹介ページに採用せず、資料画像そのものも公開しない。二つ名、既存の立ち絵、一覧、URL、他の14人の設定を保持する。 HTML1件と4文書を更新。本文冒頭・description・OGP・Twitter・JSON-LDを同期。共通CSS/JSと既存全95パスを維持。
V26.12.07.0439：いちごみるくの二つ名を「お茶会のアンダーボス」に統一する。あーるぐれいの「お茶会のボス」、ちるたいむの「もうひとりのいちごみるく」と対応する。既存の紹介本文、イラスト、URL、正式名称は維持する。 一覧・個別のHTML計2件のみ表示内容を変更。
V26.12.07.0435：ちるたいむの二つ名を「もうひとりのいちごみるく」に統一する。分身としての関係性を端的に示し、AI・アシスタントとしての役割は既存の紹介本文で説明する。 一覧・個別のHTML計2件のみ表示内容を変更。画像・URL・他の紹介本文を保持。
V26.12.07.0424：正式キャラクター名は「ころ」「すい」「みかげくん」「壱語兄さん」。敬称の一律付加・除去は行わず、名前そのものとして扱う。「ちるたいむ」の日本語名と製品名 Ch1llTimeBot も従来どおり区別する。 公開HTML14件の名称と関連メタ情報を修正。画像・既存URL・全95パスを維持。
V26.12.07.0008：キャラクターの公開表示名は「ちるたいむ」に統一。英語表記の製品名 Ch1llTimeBot、既存URL・ファイル名・イラストは維持する。 12 HTMLの公開表示・SEO・画像代替文を更新し、15人の構成を維持。
V26.12.06.2014：両公式サイトの精査・最新版反映依頼に基づくお茶会側更新。集合絵を15人へ更新し中央3名・すい/そまの隣接を固定。活動2場面の通常/mobile画像を修正。Ch1llTime/ころ/すいの外見用語とすいの冒頭・metadata、ホーム/参加案内の小さな文面を整備。全HTMLのアセットキャッシュキーを2014へ同期。95パス、15人の全身絵30枚、規約13節を保持。
V26.12.06.1929：まっちゃ追加。15人を背景付き全身へ統一し30 WebPを配置。一覧2:3全景へ変更。179件の表示検査と操作検証。集合画像は当時14人版を維持。この版の制作時点では公開反映なし。
V26.12.06.1905：既存14人ソロ絵28 WebPへ置換、本文維持。ブラウザー未検証の候補。
V26.12.06.1825：一覧と14個別ページを追加し全92ファイル。既存49ファイル保持。
V26.12.06.1446：公開側の照合基準となった版。既存6ページの導線整理。

【実行方法】
ルートで python -m http.server 8000
http://localhost:8000/characters.html を開く。
ビルド不要。全95ファイルを同じ階層で配置する。ブラウザー用の一般的な静的HTTPサーバーで動作する。制作原画・参照資料・非公開の統合引継ぎは公開フォルダへ置かない。

【成果物の扱い】
変更ZIPは公開前基準からの変更ファイルだけを元階層で収録する。前回の未公開候補との差分だけでは、新規15人ページなどが不足する場合がある。完全引継ぎZIPは未変更ファイルも含む95件すべてを収録する。変更件数は最終ファイルハッシュから算出し、旧版の59件等を流用しない。README.txt、仕様書.txt、作業報告書.txtを含め、実ファイル全文を保持する。

【完全な現行ファイル構成：95件】
.nojekyll
README.md
README.txt
assets/favicon.png
assets/favicon.svg
assets/images/characters/bis-full.webp
assets/images/characters/bis-portrait.webp
assets/images/characters/ch1lltime-full.webp
assets/images/characters/ch1lltime-portrait.webp
assets/images/characters/doncha-full.webp
assets/images/characters/doncha-portrait.webp
assets/images/characters/earlgrey-full.webp
assets/images/characters/earlgrey-portrait.webp
assets/images/characters/ichigo-niisan-full.webp
assets/images/characters/ichigo-niisan-portrait.webp
assets/images/characters/ichigomilk-full.webp
assets/images/characters/ichigomilk-portrait.webp
assets/images/characters/kimidori-full.webp
assets/images/characters/kimidori-portrait.webp
assets/images/characters/koro-full.webp
assets/images/characters/koro-portrait.webp
assets/images/characters/link-full.webp
assets/images/characters/link-portrait.webp
assets/images/characters/maccha-full.webp
assets/images/characters/maccha-portrait.webp
assets/images/characters/mikage-full.webp
assets/images/characters/mikage-portrait.webp
assets/images/characters/soma-full.webp
assets/images/characters/soma-portrait.webp
assets/images/characters/sui-full.webp
assets/images/characters/sui-portrait.webp
assets/images/characters/udon-full.webp
assets/images/characters/udon-portrait.webp
assets/images/characters/yuni-full.webp
assets/images/characters/yuni-portrait.webp
assets/images/chilltime-solo.webp
assets/images/illustration-prompts.txt
assets/images/image(20261130-231331).png
assets/images/image(20261130-231331).webp
assets/images/image(20261130-231340).png
assets/images/image(20261130-231340).webp
assets/images/tea-ai-development-mobile.webp
assets/images/tea-ai-development.webp
assets/images/tea-creative-atelier-mobile.webp
assets/images/tea-creative-atelier.webp
assets/images/tea-discord-lounge-mobile.webp
assets/images/tea-discord-lounge.webp
assets/images/tea-discord-voice-mobile.webp
assets/images/tea-discord-voice.webp
assets/images/tea-game-friends-mobile.webp
assets/images/tea-game-friends.webp
assets/images/tea-kinetic-strategy-mobile.webp
assets/images/tea-kinetic-strategy.webp
assets/images/tea-lounge-doncha.png
assets/images/tea-lounge-doncha.webp
assets/images/tea-lounge-evening.webp
assets/images/tea-lounge.png
assets/images/tea-lounge.webp
assets/images/tea-party-ambient.webp
assets/images/tea-party-ensemble-mobile.webp
assets/images/tea-party-ensemble-original.webp
assets/images/tea-party-ensemble.jpg
assets/images/tea-party-ensemble.png
assets/images/tea-party-ensemble.webp
assets/images/tea-party-portraits.webp
assets/images/tea-story.png
assets/images/tea-story.webp
assets/site.css
assets/site.js
characters.html
characters/bis.html
characters/ch1lltime.html
characters/doncha.html
characters/earlgrey.html
characters/ichigo-niisan.html
characters/ichigomilk.html
characters/kimidori.html
characters/koro.html
characters/link.html
characters/maccha.html
characters/mikage.html
characters/soma.html
characters/sui.html
characters/udon.html
characters/yuni.html
discord.html
features.html
index.html
join.html
kinetic-kick.html
rules.html
rules.txt
sitemap.xml
仕様書.txt
作業報告書.txt
