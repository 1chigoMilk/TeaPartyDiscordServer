# みんなでお茶会 公式サイト

【V26.12.01.1601：集合画像の全幅化と文字ブロック全体の拡散影】
基準：b374428f5e73a30ca4abc66c1f1ecd952cfdc4a8（V26.12.01.1553）。依頼原文：「この配置は微妙じゃね？ FHDでも左右に空間出てる 影は、輪郭のない柔らかな影を、文字のある部分に全体的に楕円形に入れるイメージ」「実装して反映」「GitHubに反映しいぇ」。添付：現行PC表示のスクリーンショット。従来のビューポート高から横幅を求めるPC用制限・左右マスク・ぼかし背景を廃止し、全画面幅で16:9原画像を切り取らず表示する。PCは単一グリッドセル上に画像と文字を重ね、画像の高さを保持して縦方向に必要なスクロールを許容する。文字は画像下部のテーブル側へ配置し、狭幅は通常フローで48〜160px（表示幅16%）の重なりを確保する。影は見出しのみでなくキャッチコピー・誘導リンクを含むhero-copy全体に追従し、広めの楕円形radial-gradientと15〜32pxのblurで外縁を完全に透明化。文字自体の影は補助に抑える。画像全体を暗くせず、末尾10%の背景接続用フェードのみ維持。画像・リンク・文章・規約・拡大機能・共有メタデータは保持。変更は既存CSS本体とトップのキャッシュ識別子、既存資料に限定。静的構造、想定画面幅の画像寸法を確認。実機での視認性・Pages公開は別途確認が必要。
初心者向け：従来は画面の高さに収めるため画像の左右に空きが出ていた。今回は横幅を優先し、全員を切り取らずに表示するため縦にはスクロールできる。文字の後ろだけに広く柔らかな影を置く。

【V26.12.01.1553：文字の背後だけに柔らかな影を配置（旧版履歴）】
基準：14a4a0c3fd24d1654cac4a96a041146fbe2b2a67（V26.12.01.1546）。ユーザー指示「文字の裏だけうっすら影みたいなので読みやすくするみたいなのはできる？」。添付なし。集合画像の全幅にかかる暗いグラデーションを廃止し、画像と背景の接続に必要な末尾10%のフェードのみ残す。見出し・短文をhero-headingでまとめ、内容幅に応じた楕円のradial-gradientを背後に配置する。影の最大不透明度は約58%で、外側を透明へ連続的に減衰させる。四角い背景帯・画像加工・新規画像・JavaScriptは不要。文字自体にも控えめなtext-shadowを併用する。前版の重なり量、画像の全景、ナビゲーション・原画リンク・全文章・規約・共有メタデータは維持。トップのCSS参照版のみ変更。ソースの変更範囲と構造を静的に確認。実機表示・公開反映は別途確認が必要。
初心者向け：画像を全体的に暗くするのではなく、文字の周囲にだけ透明な影を敷き、周辺のイラストが鮮やかに見えるようにする。

【V26.12.01.1546：集合イラストとタイトルの重なりを強化（旧版履歴）】
基準：9ab82a0fe96501a06dca7f3dd1f9fb3d33c0a163（V26.12.01.1542）。ユーザー指示「みんなでお茶会公式サイトの集合画像とテキストの部分なんだけど、あえてかぶるようにしてほしい　いいかんじにちょうせいしてほしい」。指定済み集合イラストを変更せず、画像を16:9の全景表示のまま、タイトル・短文をテーブル側へ重ねる。従来の20〜66pxの重なりを、ヒーロー表示幅の20%（48〜220px）へ統合。画像下部57%以降の段階的なグラデーションと文字の影で視認性を確保する。スマートフォンでも同一の重なり規則を用い、長い文字やリンクは自然に下へ流す。PCの高さ調整用余白を154pxから105pxへ変更。既存の画像、文章、リンク、規約、拡大機能、共有画像の参照、ファイル名は維持。トップのCSS参照版のみ更新。CSS規則・HTMLの変更範囲・画像の参照・想定画面幅の配置計算を静的に確認。実機ブラウザでの表示確認およびPagesの公開反映はこの時点では未確認。

【V26.12.01.1542：指定集合画像の差し替え（旧版履歴）】
基準：2b6c26b684a6b98c50dc33077347e32cd6758d9d（V26.12.01.1529）。ユーザー指定の添付IMG_1255.jpeg（1536×864）を描き直さず採用。集合画像4ファイルのGit blob SHAをローカルと照合し、一致を確認。通常表示用WebPは品質93、拡大用WebPは可逆圧縮で元JPEGのデコード後RGB全画素一致、JPEGは添付原本とバイト単位で一致。背景は48×27のぼかし画像。元のPNG・過去の挿絵は保持。新規生成画像は使用しない。
3ページのOGP・Twitter・JSON-LDとトップのpicture、拡大リンク、プリロード、CSS背景のキャッシュ識別子を更新。寸法1536×864と16:9を整合させ、既存の全景表示・レスポンシブ設計・規約本文・Search Console所有権確認タグを維持。画像とHTML/CSS/文書を同一コミットで反映。デプロイ結果・公開HTTP・実機ブラウザの検証は別途記録する。
画像のGit blob SHA：
assets/images/tea-party-ensemble.jpg d36886fa2f57a88dd6f54dfd1d470f34a29b46e0
assets/images/tea-party-ensemble.webp 820a258f560703c8fb5131b8c596e444ad4d3f4a
assets/images/tea-party-ensemble-original.webp f16372887dc61451cca9d84db93ecac9130fa4e9
assets/images/tea-party-ambient.webp 16fa19919e651a5bfe9ea308540cf1002d212381

【旧版履歴：V26.12.01.1529（文章・デザイン先行更新、以下は当時の記録）】
基準：916723968bcb3bad0fc425bdc6bd3c8723a9b6c7（V26.12.01.1404）。集合画像は現行のまま。添付IMG_1255.jpeg（1536×864）を元画像として採用する予定だが、画像バイナリのGitHub転送経路を確保できず未反映。画像の欠落が生じないよう既存の全画像を保持。新規生成画像は採用しない。
ヒーローを全幅の画像＋下端のみ重ねる文字の通常フローに統合。縦横比を固定せず全景を維持し、デスクトップではビューポート高に応じて表示幅を調整する。文字の重なりを下端の20〜66pxに限定し、見出しや説明を顔から離す。全ページ共通のリンクの操作領域、見出し、参加案内を整え、トップと過ごし方の重複した文章を整理。活動内容・招待条件・規約本文・Search Consoleタグ・既存URL・Botの説明は維持。
今回の検査はソースの構造・参照・規約本文・JSON-LDの静的照合。実機ブラウザと新画像を含む公開表示は未検証。画像の差し替えはJPEG/WebP/原画WebP/背景WebPの一括更新後、3ページの共有画像の寸法とキャッシュ識別子も実寸に合わせて更新すること。

内容版：V26.12.01.1601（以下に旧版の履歴を含む）（日本時間）
正本：1chigoMilk/TeaPartyDiscordServer / main
公開先：https://1chigomilk.github.io/TeaPartyDiscordServer/
公開実装の確認済み基準：b4499af4ed38331e4be9dc85015cf80410eb00a0（V26.12.01.1317、Pages成功）
作業元：1215版の未公開完成キット。以前の画像・資料・規約を維持。
状態：集合画像の全幅化と、文字ブロック全体の楕円形拡散影を実装。公開確認は最新のPages実行を確認すること。

【次セッションに渡す、そのまま続行可能なプロンプト】
このZIPを展開し、ルートREADME.txt・仕様書.txt・作業報告書.txt・検証記録.jsonを読んでください。作業対象はみんなでお茶会公式サイト、正本は1chigoMilk/TeaPartyDiscordServerのmainです。先に最新コミットを調べ、基準SHAから独立した変更がないか照合してください。このキットのサイト実装は公開反映済みです。再編集時は最新HEADと照合して必要な変更だけを一括反映し、GitHub Pages成功と実際の公開URLでの表示・画像読み込みを確認してください。画像を欠いたmain更新は禁止です。既存ファイル名と階層を守り、過去の素材と規約本文を削除・改変しないでください。references/と検証記録.jsonは引き継ぎ用資料で、公開サイトの動作には不要です。公開リポジトリへはアップロードしないでください。

設計方針：原神の「星々の幻境」とDiscordを活動拠点とする招待制コミュニティ。みんなで楽しく過ごすことが主題で、キネティックキックは過ごし方ページにだけ、幻境の個別ステージの一例として記載。ゲーム内テキストチャットとDiscordが基本の交流手段で、パブリックチャットやゲーム内VCを普段の交流として紹介しない。複数の読み上げBot、Artifacter、TempVoice、Lofi Radio、独自のちるたいむBotを、日常の遊びや交流にどう役立つかを中心に伝える。ちるたいむ公式サイト https://1chigomilk.github.io/Ch1llTimeBotOfficialSite/ への導線を維持。参加は幻境ロビーでまず会うことを中心にし、鯖主と管理人双方の了承が必要。管理人UID881381806、@1chigomilktasteは文字表示。コピー機能・公開招待リンクは設けない。全13節・83箇条の規約本文と原文TXTを改変しない。共通サイト名は1chigoMilk。

画面設計：ユーザー指定の集合イラスト（IMG_1255.jpeg、1536×864）を全景表示する。通常表示は assets/images/tea-party-ensemble.webp、代替・SNS共有は .jpg（添付原本）、拡大表示は -original.webp（可逆）、背景は -ambient.webp。旧PNG・その他の旧素材は保持する。集合画像は画面幅100%で切り取らず表示する。PCは同一グリッドセルで文字を画像下部へ重ね、狭幅は通常フローと表示幅16%（48〜160px）の重なりを利用する。文字ブロック全体の背後にだけ広い楕円形の拡散影を敷き、画像の末尾10%のみ背景との接続用にフェードする。画面上部の文字ブランドを維持。アイボリーのティーカップロゴはfaviconとフッターに使用。カップをヘッダー左へ追加しない。ボリュームは必要な内容だけ増やし、発光カードや過剰な装飾を追加しない。

【公開作業・Search Console】
現行公開トップに次のタグを先行反映し、GitHub ActionsのPages実行46574140891はcompleted/success。公開HTTPレスポンスの直接取得は利用環境の制約で未検証。新デザインのindex.htmlのheadにも同一のタグを組み込み、今後の公開で消さない。
<meta name="google-site-verification" content="c20Hxo4u88Aepoms1OzxHnqjGvbra4zc8grIhF5kUxw" />
公開用変更ZIPは直前公開版からの変更15ファイルの記録です。今回の反映は完了済みであり、再アップロードは不要です。今後の更新では最新HEADを確認し、所有権確認タグを維持してください。

【実行と確認】
展開したルートでindex.htmlを開くか、python -m http.server 8000 を実行してブラウザで localhost:8000 を開く。静的HTML/CSS/JSだけで動作し、サーバーサイド・APIキー・ビルドは不要。3ページをPCとスマホ幅で確認。画像拡大・メニュー・規約目次・相互リンクを確認。今回のQAはオフラインChromiumに本体HTML/CSS/JS/画像を読み込む方式であり、外部HTTP・実機ブラウザ・Google検索への反映は未確認。

【変更履歴】
V26.12.01.1317：ユーザーの所有権確認タグを現行公開版へ先行反映（コミット af0b771039b9f6b73d23ecc5739a5ee797edf67e）。1247版の完成データにもタグを追加し、公開待ちの全ファイルを再梱包。その他のサイト実装・画像・規約は維持。
V26.12.01.1317の公開実装コミット：b4499af4ed38331e4be9dc85015cf80410eb00a0。GitHub Pages実行：https://github.com/1chigoMilk/TeaPartyDiscordServer/actions/runs/46576065230（completed/success、2026年12月1日13:29:40 JST時点）。公開用15ファイルを一括反映し、全ファイルのGit blob SHAと既存未変更ファイルの保持を照合。集合原画tea-party-ensemble.pngは転送容量対策として可逆圧縮（3,234,377→2,990,947 bytes、1672×941・RGB全画素一致、Git blob SHA c308168b543e217fa11e06c404885a27ebdf9736）。所有権確認タグはindex.htmlに維持。ユーザーはSearch Consoleのインデックス登録操作まで済ませたと報告しているが、Google側の登録状況は独立検証していない。公開HTTPの直接取得は環境制約により未確認。今回の文書更新は表示・実装を変えない。
V26.12.01.1247：12人の新しい集合イラスト、タイトルを画像下部へ重ねる構成、全3ページのレイアウト・文章・内部ナビ・共有画像を刷新。旧素材・規約・承認済みティーカップロゴ・公開先を維持。30通りの表示と操作検証、104個の内部参照確認。
V26.12.01.1215：鈍茶追加案、ロゴ、紹介の拡充（未公開）。
V26.12.01.1140：キネ中心からコミュニティ中心に訂正（公開済みの基準）。
V26.12.01.1120：夜のラウンジ集合絵・2人の挿絵を新規制作。
V26.12.01.1049：ゲーム内テキストチャットとDiscordに交流方法を訂正。
V26.12.01.0957：3ページと全文規約、ロビー参加案内、ちるたいむとの相互紹介。
詳しい過去の変更・検証は作業報告書.txtの旧版記録を参照。


【最終配布構成】
公開用変更ZIP：公開基準からの新規・変更15ファイル（以下）。
README.md
README.txt
assets/favicon.png
assets/favicon.svg
assets/images/illustration-prompts.txt
assets/images/tea-lounge-doncha.png
assets/images/tea-lounge-doncha.webp
assets/images/tea-party-ensemble.png
assets/images/tea-party-ensemble.webp
assets/site.css
features.html
index.html
rules.html
仕様書.txt
作業報告書.txt
完全引継ぎキット：29ファイル。
.nojekyll
README.md
README.txt
assets/favicon.png
assets/favicon.svg
assets/images/illustration-prompts.txt
assets/images/image(20261130-231331).png
assets/images/image(20261130-231331).webp
assets/images/image(20261130-231340).png
assets/images/image(20261130-231340).webp
assets/images/tea-lounge-doncha.png
assets/images/tea-lounge-doncha.webp
assets/images/tea-lounge.png
assets/images/tea-lounge.webp
assets/images/tea-party-ensemble.png
assets/images/tea-party-ensemble.webp
assets/images/tea-story.png
assets/images/tea-story.webp
assets/site.css
assets/site.js
features.html
index.html
references/E31A2345-2988-4614-B35F-9C7416E9A931.jpeg
rules.html
rules.txt
sitemap.xml
仕様書.txt
作業報告書.txt
検証記録.json
references/と検証記録.jsonは引継ぎ専用。
