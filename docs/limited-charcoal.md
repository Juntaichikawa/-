# チャコールグレー特設ページ：設定と公開の手順

## 追加したファイル
- `sections/limited-charcoal.liquid`
- `templates/page.limited-charcoal.json`
- `assets/limited-charcoal.css`、`assets/limited-charcoal.js`
- `assets/limited-charcoal-{dining,kitchen,bedroom,cafebar}.jpg`（AI生成の仮画像）
- `docs/limited-charcoal-pixel.js`（カスタムピクセル。テーマには入れない）

## 1. 未公開テーマに入れる
1. 管理画面 → オンラインストア → テーマ →公開中テーマの「…」→「複製」。
2. 複製した**未公開テーマ**に、上のファイルを追加する。コード編集画面で追加するか、Shopify CLIを使う。

```bash
shopify theme push --store motom-ec.myshopify.com --theme <複製テーマのID> --nodelete --only sections/limited-charcoal.liquid --only templates/page.limited-charcoal.json --only "assets/limited-charcoal*"
```

`--unpublished` で新規テーマとして送らないこと（このリポジトリにはテーマ全体がないため、不完全なテーマになります）。`--live` `--allow-live` は使いません。

## 2. プレビュー
`https://shop.motom-jp.com/pages/contact?view=limited-charcoal&preview_theme_id=<テーマID>`

設定はテーマエディタ（複製テーマ）で変えます。エディタ内だけに、在庫設定などの警告が出ます。

### カート追加の確認
1. エディタの「対象商品」に公開中の既存商品（例：MPN04/05）を仮に指定し、「販売状態」を「販売中」にする。
2. 取付方式を選び「カートに入れる」→ 右のカートに入ることを確認する。**注文は確定しない。**
3. 確認後、対象商品と販売状態（自動）を戻す。

既存商品の在庫が限定数より多いと、残数は隠れます（正しい動きです）。

## 3. 商品の準備
1. 限定色の商品を作り、バリエーションを「引掛シーリング」「ダクトプラグ(レール用)」にする。
2. 両方で「在庫を追跡する」をオン、**「在庫切れでも販売を続ける」をオフ**にする。
3. 在庫を配分する（合計が限定数。例：20台なら10台ずつ）。残数は合計を表示します。
4. **予約公開**：商品の「公開」→ オンラインストア →「公開日時を指定」で発売日時にする。ほかの販売チャネル（Shop、POSなど）も外すか、同じ日時にする。
   - 表示の切り替えだけでは購入を防げません。必ず商品側を非公開にします。
   - 公開前は、ページの価格が「準備中」になります。
5. エディタで「対象商品」「限定数」「発売日時」を入れる。発売時刻の直後は、キャッシュで切り替わりが遅れないか確認する。

## 4. ページの公開
1. 複製テーマを公開するか、同じファイルを公開中テーマに追加する（どちらもご自身の操作）。複製後に公開中テーマを直していた場合、テーマの公開でその変更が失われます。
2. 固定ページを作る。URLハンドルは `silhouette`、テーマテンプレートは `limited-charcoal`。
3. ページの「検索エンジンリスティング」で、ページタイトルと説明文を設定する。

## 5. 計測
- 既存のGA4（`G-TX2BKL7Y5H`）は、Shopifyのウェブピクセル経由です。テーマに `gtag` は追加していません。
- 管理画面 → 設定 → お客様のイベント → カスタムピクセルを追加し、`limited-charcoal-pixel.js` を貼って接続する。許可の区分は「分析」。
- GA4のDebugViewかリアルタイムで、`limited_view` `limited_add_to_cart` `limited_restock_request` と `purchase` が届くか確認する。**未確認です。**
- カスタムピクセルは隔離された枠で動くため、独自イベントは流入元との結び付きがずれる可能性があります。流入元ごとの成果は、標準の `add_to_cart` `purchase` で見てください。
- `limited_restock_request` は受付リンクのクリック数で、送信完了数ではありません。

## 6. UTMの設定例
基本URL：`https://shop.motom-jp.com/pages/silhouette`

| 流入元 | 末尾に付ける値 |
|---|---|
| Instagram広告 | `?utm_source=instagram&utm_medium=paid_social&utm_campaign=charcoal_limited` |
| Facebook広告 | `?utm_source=facebook&utm_medium=paid_social&utm_campaign=charcoal_limited` |
| X広告 | `?utm_source=x&utm_medium=paid_social&utm_campaign=charcoal_limited` |
| メルマガ | `?utm_source=newsletter&utm_medium=email&utm_campaign=charcoal_limited` |
| プレスリリース | `?utm_source=pressrelease&utm_medium=referral&utm_campaign=charcoal_limited` |

同じ媒体で出し分ける場合は `&utm_content=dining` などを足します。

## 7. 未確定の項目（画面は「準備中」などの仮表示）
| 項目 | エディタの設定 |
|---|---|
| 対象商品・型番・バリエーションID | 対象商品 |
| 正式な色名（今は「チャコールグレー（仮称）」） | 色名 |
| 色の値 | 設定なし（画面では未使用） |
| 価格 | 商品側で設定 |
| 販売数（20または40） | 限定数 |
| 発売日時 | 発売日時 |
| 仕様、対応する器具の型式・レールの電圧 | 仕様／対応する器具 |
| 追加生産の有無 | 画面では触れていません |
| 商品写真・施工写真 | 商品写真／各画像 |
| 特典・期間・応募フォーム | 特典の内容／期間／応募フォームURL |
| 再販希望の受付方法 | 再販希望の受付URL |
| 色リクエストの受付方法 | 色リクエストのURL |

## 8. 残っている課題
- **SNS共有用の画像**はこのセクションから設定できません（`<head>` はテーマ側の出力）。また公開中の `/pages/contact` では、`og:image` が `Liquid error (snippets/social-meta-tags line 12)` になっていました。テーマのファイルを確認してから、差分を示して修正を提案します。
- 実テーマ上の表示、実際のカート追加、`shopify theme check`（テーマ全体）は未確認です。
