みんなでお茶会 公式サイト — 続行・引継ぎ
内容版：V26.12.06.1446
基準日：2026年12月6日（日本時間）
正本：1chigoMilk/TeaPartyDiscordServer / main
公開URL：https://1chigomilk.github.io/TeaPartyDiscordServer/
今回の編集基準SHA：93d8a8a0eda2ddf3aa96d1fdceddc6b3091b426c
今回の作業支援AI：ChatGPT（GPT-6 Astra Pro）。新規画像生成なし。

【そのまま続行可能なプロンプト】
このフォルダにある「みんなでお茶会」公式サイトの作業を引き継いでください。最初にREADME.md、仕様書.txt、作業報告書.txtの現行版を読み、GitHub正本1chigoMilk/TeaPartyDiscordServerのmainと比較してください。基準SHAより新しい変更がある場合は先に内容を確認し、別作業の更新を上書きしないでください。作業報告書の旧版資料は履歴であり、現行仕様や今回の公開完了を示すものではありません。

サイトは原神「星々の幻境」とDiscordを拠点とする招待制コミュニティの紹介です。中心は、仲間とゲームを楽しみ、会話し、創作し、独自AIを育てる日常です。Asiaは原神のプレイ地域です。ゲーム内テキストチャットとDiscordが基本の交流方法で、普段使っていない交流手段、未確認のゲーム名・活動時刻・人数・順位を補わないでください。

ページは既存の6ページです。index.htmlは全体紹介と目的別の入口、features.htmlは活動総覧、kinetic-kick.htmlはキネ活動と戦術研究、discord.htmlは交流方法・聞き専・通話・Bot、rules.htmlは現行規約の全文、join.htmlは参加の流れ・招待条件・FAQ・連絡先です。URLやファイル名を変えず、ページの役割を保ってください。全ページのグローバルナビゲーションを同期し、現在地をaria-current="page"で示してください。ホームリンクの表示名は「ホーム」、活動の詳細ページのパンくずは「ホーム → 過ごし方 → 詳細」で、画面とJSON-LDを一致させてください。

今回の最適化は、既存ページを増やさずに入口と戻り道を整えるものです。ホームの活動別ガイドは集合ビジュアルの直後に置き、ヒーローの「目的から探す」から直接移動できるようにし、過ごし方のゲーム・聞き専などから詳細へ文脈に沿ってリンクします。参加案内の冒頭と手順1からUID・連絡先へ移動できます。規約は各節の外側から目次へ戻れます。既存本文を一律に削減せず、挿絵も規約も保持してください。集合イラストの既存の全幅・全景表示と画像CSSは維持します。画面高に合わせて横幅を狭め、左右に余白が出る方式へ戻さないでください。主要な行き先への到達性は共通メニューと目的別ガイドで改善します。画像の顔や衣装を切り取らないでください。

HTML・CSS・JavaScript本体を直接整理し、同じ処理の上書きパッチを増やさないでください。1100px以下のdetails/summaryメニューは表示可能な高さで内部スクロールし、リンク選択、外側の操作、Escape、フォーカス離脱、デスクトップ幅への変更で閉じます。ページ内アンカーはブラウザー標準のhash・スクロール・履歴を維持し、移動先へフォーカスを渡します。目次に戻る際は必要なdetailsを開きます。ページ内目次と規約目次の現在位置表示を共通処理にまとめ、軽量なイベント処理を維持してください。JavaScriptが使えなくても、通常リンク・ネイティブのdetails・原画像リンクが機能する構造にしてください。

rules.htmlの13個のrule-sectionの本文HTMLとrules.txtは明示された規約改定がない限り変更しないでください。目次やナビゲーションは節の外側に置き、原文を短縮・緩和しないでください。招待にはサーバー主アールグレイと管理人いちごみるくの両方の事前了承が必要です。管理人の原神UIDは881381806、補足のX連絡先はhttps://x.com/1chigoMilkTasteです。まず星々の幻境のロビーで声をかけ、フレンド申請もひと声かけてからという案内を維持します。公開招待リンク、自動送信フォーム、コピーUIを追加しないでください。

ちるたいむBotの製品名はCh1llTimeBotです。お茶会で共有する知識・資料を手がかりに、疑問の整理、会話、企画、創作、利用案内を支える存在として紹介します。運営上の最終判断は人間の運営者が担います。Bot内部のモデル運用・機密実装・管理コマンド、非公開会話、キャラクター設定資料原本は公開しません。画像生成の機能紹介を復活させず、回答精度や競技実績を保証しないでください。サイト閲覧中のAI呼び出しはなく、今回Bot本体やスラッシュコマンドの変更もありません。

既存の全画像ファイルと参照を保持してください。V26.12.06.1239の活動別画像6種類・各PC/モバイル用WebP、V26.12.05.0958のソロ画像、集合画・運営側3人絵・旧資産は欠落させないでください。集合イラストは全メンバーを描いていないという注記、創作上のイメージである説明、代替文、サイズ選択、遅延読み込み、拡大表示を維持します。今回、新規画像生成は行っていません。

Search Console所有権確認、canonical、OGP/Twitter、JSON-LD、sitemap.xml、favicon、.nojekyll、ちるたいむ公式サイトとキネティックキック関連資料へのリンクを保持してください。画面上のパンくずを変えた場合はJSON-LDも同期し、既存アンカーのリンク切れを作らないでください。Google検索への反映とGitHub Pagesの配信成功は別々に確認します。

検証では6ページの相対リンク・アンカー・重複ID・ARIA参照・JSON-LD・画像参照を確認します。規約13節とrules.txt、画像のバイト保持を基準SHAと比較してください。PC・スマートフォン幅・横向きの低い画面で横はみ出し、メニュー、フォーカス、ページ内移動、戻る履歴、目次の現在地、画像拡大と復帰を確認します。実機検証とブラウザー内の狭幅検証を区別し、未確認事項を成功扱いしないでください。

ファイル名を変更せず、原階層の49ファイルを保持してください。完全引継ぎZIPには未変更ファイルも実ファイル全文で収録し、省略・プレースホルダーを入れないでください。変更ZIPは今回の基準SHAから変更されたファイルだけを同じ階層で収録します。Git内部、プレビュー専用ファイル、一時的な認証情報、非公開入力は公開ソースへ混入させないでください。既存の4文書は現行説明へ統合し、旧版ログは作業報告書の旧版資料として保存します。今後のバージョンはV(西暦下二桁).(月二桁).(日二桁).(時分四桁)の日本時間で記録してください。

【構造的解決の設計意図と今回の変更履歴】
V26.12.06.1446：サイトが6ページへ増えた後も4項目に留まっていた共通ナビを6ページへ揃え、ページの役割と現在地を明示。ホームの目的別ガイドを冒頭へ移し、詳細へ進む・総覧へ戻る導線を文脈ごとに接続。参加情報と規約の目次へ短い経路を追加。メニューとアンカー、目次の処理を共通本体へ統合。既存本文・画像・規約・URL・アンカーを保持。README/仕様書は現行仕様へ再編集し、旧版情報は作業報告書へ移管。
基準版：V26.12.06.1239（コミット93d8a8a0eda2ddf3aa96d1fdceddc6b3091b426c）は活動別挿絵6種類を3ページに追加・更新した版です。以前の作業記録の実施事項を今回の検証結果へ流用しません。
今回の検証・公開状態は作業報告書.txtの【今回の検証・公開結果】を参照してください。

【実行方法】
ビルド不要。フォルダのルートでpython -m http.server 8000を実行し、http://localhost:8000/を開きます。サイトは静的HTML/CSS/JavaScriptで動作し、APIキー・サーバーサイド・データベースは必要ありません。

【全49ファイルの構成】
.nojekyll
README.md
README.txt
assets/favicon.png
assets/favicon.svg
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

【主な参照先】
公開サイト：https://1chigomilk.github.io/TeaPartyDiscordServer/
正本：https://github.com/1chigoMilk/TeaPartyDiscordServer
基準コミット：https://github.com/1chigoMilk/TeaPartyDiscordServer/commit/93d8a8a0eda2ddf3aa96d1fdceddc6b3091b426c
規約原文：rules.txt
ちるたいむ公式：https://1chigomilk.github.io/Ch1llTimeBotOfficialSite/
キネティックキック非公式：https://1chigomilk.github.io/KineticKickSite/
キネティックシミュレーター：https://doncha6010.github.io/kinetic-kick-sim/
星々の幻境公式：https://genshin.hoyoverse.com/miliastra_wonderland/
