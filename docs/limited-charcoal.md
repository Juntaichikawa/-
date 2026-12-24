# シルエットグレー特設ページ：設定と公開の手順（2026-12-24版の指示書に対応）

初回40台（アクリルカバー有り・無し × 引掛シーリング・ダクトプラグの4型 × 各10台）です。ファイル名の `limited-charcoal` は以前のままです（画面には出ません）。

## 追加するファイル
テーマに入れる（既存ファイルは書き換えません）。
- `sections/limited-charcoal.liquid`
- `snippets/limited-charcoal-lamps.liquid`、`limited-charcoal-info.liquid`、`limited-charcoal-mounting.liquid`（取付の線画）
- `templates/page.limited-charcoal.json`
- `assets/limited-charcoal.css`、`limited-charcoal.js`
- `assets/limited-charcoal-{dining,kitchen,bedroom,cafebar,color,lamp-on,lamp-off,lamp-on-nocover,lamp-off-nocover}.jpg`（仮画像）

テーマに入れない：`docs/limited-charcoal-pixel.js`（カスタムピクセル用）。

## 1. 未公開テーマに入れる
1. 管理画面 → オンラインストア → テーマ → 公開中テーマの「…」→「複製」。
2. **複製した未公開テーマ**の「…」→「コードを編集」で、各フォルダに同じ名前のファイルを追加して中身を貼ります。画像は assets の「アセットを追加」からアップロードします。

Shopify CLIを使う場合（ご自身のPCで、このリポジトリのフォルダから実行。ブラウザでのログインを求められます）：

```bash
shopify theme list --store motom-ec.myshopify.com
```

```bash
shopify theme push --store motom-ec.myshopify.com --theme <複製テーマのID> --nodelete --only sections/limited-charcoal.liquid --only "snippets/limited-charcoal-*" --only templates/page.limited-charcoal.json --only "assets/limited-charcoal*"
```

`--live` と `--allow-live` は使いません。公開中テーマのID（`156787769574`）は指定しません。`--unpublished` で新規テーマとして送ると、テーマ全体がないため不完全になります。

## 2. プレビュー
`https://shop.motom-jp.com/pages/contact?view=limited-charcoal&preview_theme_id=<複製テーマのID>`

設定は複製テーマのテーマエディタで変えます。エディタ内だけに、設定もれや在庫の警告が出ます。

## 3. 商品の準備（ご自身の操作）
1. 4型をShopifyのバリエーションとして用意します（1商品に4バリエーションでも、複数商品でも構いません）。
2. 全バリエーションで「在庫を追跡する」をオン、**「在庫切れでも販売を続ける」をオフ**にします。
3. 各バリエーションの在庫を10にします。
4. **予約公開**：商品の「公開」→ オンラインストア →「公開日時を指定」で発売日時にします。Shop、POSなど他の販売チャネルも外すか、同じ日時にします。表示の切り替えだけでは購入を防げません。
5. テーマエディタの4つの「型」ブロックに、それぞれ「商品」と「バリエーションID」を入れます。IDは商品管理画面でバリエーションを開いたときのURL末尾の数字です。
6. 「発売日時」を `2027-01-15 20:00` の形式で入れます（日本時間）。

非公開の商品はテーマから参照できないため、発売前は価格が「準備中」になります。

## 4. 販売状態と残数
- 「自動」：発売日時の前は発売前、後は販売中、4型すべての在庫が0なら初回完売。
- 型ごとに在庫が0になると、その型だけ「売り切れ」。型の「この型を売り切れにする」でも止められます（このページの表示とボタンのみ。購入そのものは在庫か公開設定で止めます）。
- 残数はカバー有り・無しごとの合計です。どちらかの型の在庫が取得できないグループは、残数を隠します。「残数の取得元：手動入力」にすると、型ごとの手動の残数を使います（実在庫を入れてください）。
- 在庫が型の販売数（10）を超えると、残数を隠します。
- 発売時刻の直後は、キャッシュで表示の切り替えが遅れないか確認してください。

## 5. カート追加の確認（未公開テーマで）
1. 「型」ブロックの1つに、公開中の既存商品とそのバリエーションIDを仮に指定し、「販売状態」を「販売中」にします。
2. その型を選び「カートに入れる」→ 右のカートに入ることを確認します。**注文は確定しません。**
3. 指定した商品、ID、販売状態を戻します。

## 6. ページの公開（ご自身の操作）
1. 複製テーマを公開するか、同じファイルを公開中テーマに追加します。複製後に公開中テーマを直していた場合、テーマの公開でその変更が失われます。
2. 固定ページを作ります。URLハンドルは `silhouette`、テーマテンプレートは `limited-charcoal`。
3. ページの「検索エンジンリスティング」で、ページタイトルと説明文を設定します。

## 7. 計測
- 公開サイトでは、GA4 `G-TX2BKL7Y5H` と Google広告 `AW-975120982` がShopifyのウェブピクセル経由で入っていました。テーマに `gtag` は追加していません。
- 管理画面 → 設定 → お客様のイベント → カスタムピクセルを追加し、`limited-charcoal-pixel.js` を貼って接続します（区分は「分析」）。
- GA4のリアルタイムかDebugViewで `newcolor_view` `newcolor_add_to_cart` `newcolor_notify_request` と `purchase` が届くか確認してください。**未確認です。**
- カスタムピクセルは隔離された枠で動くため、独自イベントは流入元との結び付きがずれる可能性があります。流入元ごとの成果は、標準の `add_to_cart` `purchase` で見てください。
- `newcolor_notify_request` は受付リンクのクリック数で、送信完了数ではありません。

## 8. UTMの設定例
基本URL：`https://shop.motom-jp.com/pages/silhouette`

| 流入元 | 末尾に付ける値 |
|---|---|
| Instagram広告 | `?utm_source=instagram&utm_medium=paid_social&utm_campaign=silhouette_newcolor` |
| Facebook広告 | `?utm_source=facebook&utm_medium=paid_social&utm_campaign=silhouette_newcolor` |
| X広告 | `?utm_source=x&utm_medium=paid_social&utm_campaign=silhouette_newcolor` |
| メルマガ | `?utm_source=newsletter&utm_medium=email&utm_campaign=silhouette_newcolor` |

同じ媒体で出し分ける場合は `&utm_content=dining` などを足します。

## 9. 未確定の項目
| 項目 | 画面の表示 | エディタの設定 |
|---|---|---|
| 4型の名称・仕様・型番 | 準備中（名称はカバーと取付方式で表示） | 型 → 型の名称／仕様／型番 |
| 4型の商品・バリエーションID | 準備中 | 型 → 商品／バリエーションID |
| 色名の正式表記 | 「シルエットグレー」を使用 | 各文言 |
| 色の値（参考 #413F3C） | 画面の文字では未使用 | 色見本 |
| 価格 | 準備中 | 商品側で設定 |
| 発売日時 | 準備中 | 発売日時 |
| 定番化の判断基準と時期、次回入荷の時期 | 触れていません | ― |
| 商品写真、作り直した施工イメージ | 写真準備中／仮画像 | 各画像 |
| 取付部の写真 | 線画を表示（MPN06の図が基） | 取付方法の写真・図 |
| レールの電圧・コードの長さ | 準備中 | レールの電圧／コードの長さ |
| 投稿企画のハッシュタグ・期間・応募方法 | 準備中 | ハッシュタグ／期間／応募フォームURL |
| アンバサダーの条件・特典 | 準備中 | アンバサダーの条件／特典の内容 |
| 次回入荷のお知らせの受付 | 準備中（初回完売時に表示） | 次回入荷のお知らせ登録URL |
| 次に欲しい色の受付 | 準備中 | 次に欲しい色の受付URL |

## 10. 残っている課題
- **SNS共有用の画像**はこのセクションから設定できません。公開中の `/pages/contact` では `og:image` が `Liquid error (snippets/social-meta-tags line 12)` になっていました。テーマのファイルを確認してから、差分を示して修正を提案します。
- **色見本画像**（`limited-charcoal-color.jpg`）には、色名と色番号の表が焼き込まれています。指示書の「文字を画像に焼き込まない」に合わせるなら、文字なしの画像に差し替えてください。
- 実テーマ上の表示、実際のカート追加、計測の受信は未確認です。
