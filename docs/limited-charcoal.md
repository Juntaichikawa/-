# シルエットグレー特設ページ：設定と公開の手順

販売数はカバー有り20台・無し20台の計40台です（指示書の4型表示から2型表示に変更）。

## 追加するファイル
テーマに入れる（既存ファイルは書き換えません）。
- `sections/limited-charcoal.liquid`
- `snippets/limited-charcoal-lamps.liquid`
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
shopify theme push --store motom-ec.myshopify.com --theme <複製テーマのID> --nodelete --only sections/limited-charcoal.liquid --only snippets/limited-charcoal-lamps.liquid --only templates/page.limited-charcoal.json --only "assets/limited-charcoal*"
```

`--live` と `--allow-live` は使いません。公開中テーマのID（`156787769574`）は指定しません。`--unpublished` で新規テーマとして送ると、テーマ全体がないため不完全になります。

## 2. プレビュー
`https://shop.motom-jp.com/pages/contact?view=limited-charcoal&preview_theme_id=<複製テーマのID>`

設定は複製テーマのテーマエディタで変えます。エディタ内だけに、設定もれや在庫の警告が出ます。

## 3. 商品の準備（ご自身の操作）
1. カバー有り・無しの2型の商品を作ります（2商品、または1商品のバリエーション）。
2. 全バリエーションで「在庫を追跡する」をオン、**「在庫切れでも販売を続ける」をオフ**にします。
3. 在庫を入れます。1型の合計が20台です。**引掛シーリングとダクトレールを別バリエーションにすると、20台を方式ごとに分ける必要があります**（例：10台ずつ）。画面は型ごとの合計を表示します。
4. **予約公開**：商品の「公開」→ オンラインストア →「公開日時を指定」で発売日時にします。Shop、POSなど他の販売チャネルも外すか、同じ日時にします。表示の切り替えだけでは購入を防げません。
5. テーマエディタで、型ごとに「商品」を指定します。1商品に2型を入れた場合は「バリエーションID」も指定します。
6. 「発売日時」を `2027-01-15 20:00` の形式で入れます（日本時間）。

非公開の商品はテーマから参照できないため、発売前は価格が「準備中」になります。

## 4. 販売状態と残数
- 「自動」：発売日時の前は発売前、後は販売中、全型の在庫が0なら完売。
- 型ごとに在庫が0になると、その型だけ SOLD OUT。型の「この型を完売にする」でも止められます（表示とこのページのボタンのみ。商品ページからの購入は在庫か公開設定で止めます）。
- 残数を取得できないときは隠します。「残数の取得元：手動入力」にすると、型ごとの手動の残数を使います（実在庫を入れてください）。
- 発売時刻の直後は、キャッシュで表示の切り替えが遅れないか確認してください。

## 5. カート追加の確認（未公開テーマで）
1. 型の1つに公開中の既存商品を仮に指定し、「販売状態」を「販売中」にします。
2. 取付方式を選び「カートに入れる」→ 右のカートに入ることを確認します。**注文は確定しません。**
3. 指定した商品と販売状態を戻します。

## 6. ページの公開（ご自身の操作）
1. 複製テーマを公開するか、同じファイルを公開中テーマに追加します。複製後に公開中テーマを直していた場合、テーマの公開でその変更が失われます。
2. 固定ページを作ります。URLハンドルは `silhouette`、テーマテンプレートは `limited-charcoal`。
3. ページの「検索エンジンリスティング」で、ページタイトルと説明文を設定します。

## 7. 計測
- 公開サイトでは、GA4 `G-TX2BKL7Y5H` と Google広告 `AW-975120982` がShopifyのウェブピクセル経由で入っていました。テーマに `gtag` は追加していません。
- 管理画面 → 設定 → お客様のイベント → カスタムピクセルを追加し、`limited-charcoal-pixel.js` を貼って接続します（区分は「分析」）。
- GA4のリアルタイムかDebugViewで `limited_view` `limited_add_to_cart` `limited_restock_request` と `purchase` が届くか確認してください。**未確認です。**
- カスタムピクセルは隔離された枠で動くため、独自イベントは流入元との結び付きがずれる可能性があります。流入元ごとの成果は、標準の `add_to_cart` `purchase` で見てください。
- `limited_restock_request` は受付リンクのクリック数で、送信完了数ではありません。

## 8. UTMの設定例
基本URL：`https://shop.motom-jp.com/pages/silhouette`

| 流入元 | 末尾に付ける値 |
|---|---|
| Instagram広告 | `?utm_source=instagram&utm_medium=paid_social&utm_campaign=silhouette_limited` |
| Facebook広告 | `?utm_source=facebook&utm_medium=paid_social&utm_campaign=silhouette_limited` |
| X広告 | `?utm_source=x&utm_medium=paid_social&utm_campaign=silhouette_limited` |
| メルマガ | `?utm_source=newsletter&utm_medium=email&utm_campaign=silhouette_limited` |

同じ媒体で出し分ける場合は `&utm_content=dining` などを足します。

## 9. 未確定の項目
| 項目 | 画面の表示 | エディタの設定 |
|---|---|---|
| 2型の正式名称 | アクリルカバー有り／無し | 型 → 型の名称 |
| 2型の仕様・型番 | 準備中 | 型 → 仕様／型番 |
| 2型の商品・バリエーションID | 準備中 | 型 → 商品／バリエーションID |
| 色名の正式表記 | 「シルエットグレー」を使用 | 見出しなどの文言 |
| 色の値 | 画面では未使用（色見本画像内には記載あり） | 色見本 |
| 価格 | 準備中 | 商品側で設定 |
| 発売日時 | 準備中 | 発売日時 |
| 追加生産の有無 | 触れていません | ― |
| 商品写真 | 写真準備中 | 商品写真 |
| 施工写真 | AI生成の仮画像（注記あり） | 各画像 |
| 投稿企画の期間・応募方法 | 準備中 | 期間／応募フォームURL |
| アンバサダーの条件・特典 | 準備中 | アンバサダーの条件／特典の内容 |
| 再販希望の受付方法 | 準備中（売り切れが出たら表示） | 再販希望の受付URL |
| 対応する器具の型式・レールの電圧 | 準備中 | 対応する器具 |
| 次の色の受付方法 | 準備中 | 色リクエストのURL |

## 10. 残っている課題
- **SNS共有用の画像**はこのセクションから設定できません。公開中の `/pages/contact` では `og:image` が `Liquid error (snippets/social-meta-tags line 12)` になっています。テーマのファイルを確認してから、差分を示して修正を提案します。
- 実テーマ上の表示、実際のカート追加、計測の受信は未確認です。
