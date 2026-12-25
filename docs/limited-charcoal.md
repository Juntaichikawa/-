# 新色シルエットグレー特設ページ：設定と公開の手順
指示書 2026-12-25版に対応。

## 追加するファイル
テーマに入れる（既存ファイルは書き換えません）。
- `sections/limited-charcoal.liquid`
- `snippets/limited-charcoal-{group,form,lamps}.liquid`
- `templates/page.limited-charcoal.json`
- `assets/limited-charcoal.css`、`limited-charcoal.js`
- `assets/limited-charcoal-{dining,kitchen,bedroom,cafebar,color}.jpg`
- `assets/limited-charcoal-{lamp-on,lamp-off,lamp-on-nocover,lamp-off-nocover}.jpg`
- `assets/limited-charcoal-mount-{hikkake,duct}.jpg`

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
1. 4型（カバー有り・無し × 引掛シーリング・ダクトプラグ）のバリエーションを作ります。カバー有り／無しの2商品、または1商品にまとめる形のどちらでも使えます。
2. 全バリエーションで「在庫を追跡する」をオン、**「在庫切れでも販売を続ける」をオフ**にします。
3. 在庫を各型10台入れます（計40台）。
4. **予約公開**：商品の「公開」→ オンラインストア →「公開日時を指定」で発売日時にします。Shop、POSなど他の販売チャネルも外すか、同じ日時にします。表示の切り替えだけでは購入を防げません。
5. テーマエディタの「型」4つに商品を指定します。名前に「引掛」「ダクト」を含むバリエーションは自動で対応します。**1商品にまとめた場合は、4つすべてに「バリエーションID」を指定してください。**
6. 「発売日時」を `2027-01-15 20:00` の形式で入れます（日本時間）。

非公開の商品はテーマから参照できないため、発売前は価格が「準備中」になります。

## 4. 販売状態と残数
- 「自動」：発売日時の前は発売前、後は販売中、4型すべての在庫が0なら初回完売。
- 型ごとに在庫が0になると、その型だけ「売り切れ」。「この型を売り切れにする」はこのページの表示とボタンだけを止めます。
- 残数を取得できないときは、そのグループの残数と灯りを隠します。「残数の取得元：手動入力」で手動の残数を使えます（実在庫を入れてください）。
- 発売時刻の直後は、キャッシュで切り替わりが遅れないか確認してください。

## 5. カート追加の確認（未公開テーマで）
1. 型の1つに公開中の既存商品と、そのバリエーションIDを仮に指定し、「販売状態」を「販売中」にします。
2. 「カートに入れる」→ 右のカートに入ることを確認します。**注文は確定しません。**
3. 指定と販売状態を戻します。

## 6. ページの公開（ご自身の操作）
1. 取付の回す向きと角度を、MotoMの取扱説明書と照らし合わせます。
   実物の色も確認します（色見本画像の色の値は近似値です）。
2. 複製テーマを公開するか、同じファイルを公開中テーマに追加します。複製後に公開中テーマを直していた場合、テーマの公開でその変更が失われます。
3. 固定ページを作ります。URLハンドルは `silhouette`、テーマテンプレートは `limited-charcoal`。
4. ページの「検索エンジンリスティング」で、ページタイトルと説明文を設定します。

## 7. 計測
- 公開サイトでは、GA4 `G-TX2BKL7Y5H` と Google広告 `AW-975120982` がShopifyのウェブピクセル経由で入っていました。テーマに `gtag` は追加していません。
- 管理画面 → 設定 → お客様のイベント → カスタムピクセルを追加し、`limited-charcoal-pixel.js` を貼って接続します（区分は「分析」）。
- GA4のリアルタイムかDebugViewで `newcolor_view` `newcolor_add_to_cart` `newcolor_notify_request` と `purchase` が届くか確認してください。**未確認です。**
- カスタムピクセルは隔離された枠で動くため、独自イベントは流入元との結び付きがずれる可能性があります。流入元ごとの成果は、標準の `add_to_cart` `purchase` で見てください。
- `newcolor_notify_request` は登録リンクのクリック数で、登録完了数ではありません。

## 8. UTMの設定例
基本URL：`https://shop.motom-jp.com/pages/silhouette`

| 流入元 | 末尾に付ける値 |
|---|---|
| Instagram広告 | `?utm_source=instagram&utm_medium=paid_social&utm_campaign=silhouette_newcolor` |
| Facebook広告 | `?utm_source=facebook&utm_medium=paid_social&utm_campaign=silhouette_newcolor` |
| X広告 | `?utm_source=x&utm_medium=paid_social&utm_campaign=silhouette_newcolor` |
| メルマガ | `?utm_source=newsletter&utm_medium=email&utm_campaign=silhouette_newcolor` |

Instagram広告の3案は、末尾に `&utm_content=a_newcolor`（新色の告知）、`b_space`（空間提案）、`c_push`（購入の後押し）を付けて見分けます。

## 9. 未確定の項目
| 項目 | 画面の表示 |
|---|---|
| 4型の仕様・型番・バリエーションID | 準備中（型の名称は「カバー有無 × 取付方式」で表示） |
| 色名の正式表記と色の値 | 「シルエットグレー」を使用。値は色見本画像内にのみ記載 |
| 価格・発売日時 | 準備中 |
| 定番化の判断基準と時期、次回入荷の時期 | 記載なし |
| 商品写真 | 写真準備中 |
| 施工イメージ | 支給の4枚を仮画像として使用 |
| 取付部の写真・図 | 支給の図2枚を使用（文字は時計回り表記に修正） |
| レールの電圧・コードの長さ | 準備中 |
| ハッシュタグ・期間・応募方法 | 準備中 |
| アンバサダーの条件・特典 | 準備中 |
| 次回入荷のお知らせ（初回完売時に表示）・次に欲しい色の受付 | 準備中 |

## 10. 残っている課題
- **SNS共有用の画像**はこのセクションから設定できません。公開中の `/pages/contact` では `og:image` が `Liquid error (snippets/social-meta-tags line 12)` になっています。テーマのファイルを確認してから、差分を示して修正を提案します。
- カバー有りの灯りの画像は、カバーの形を反映していません（画面に注記あり）。
- 実テーマ上の表示、実際のカート追加、計測の受信は未確認です。
