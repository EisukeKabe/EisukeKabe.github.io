# EisukeKabe

GitHub Pages のポートフォリオです。公開元は `main` ブランチのルートです。

- `index.html` はトップページです。
- `note/index.html` はNoteの一覧です。
- `quiet-archive/index.html` は Quiet Archive の記事一覧です。
- `materials/index.html` は HTML教材の科目別一覧です。
- `ai-fiction/index.html` は AI小説の一覧です。
- `data/catalog.json` は一覧に載せる公開項目の台帳です。

## 公開項目を1件追加する

1. 作業前に最新の `main` を取り込みます。公開の指示がある項目のHTMLと公開用の関連ファイルを、下表の場所に置きます。各項目のフォルダ名 `slug` は小文字の半角英数字と単語間のハイフンで作り、同じ分類内で重複させないでください。画像などへの参照は項目フォルダからの相対パスにします。

   | カテゴリ・科目 | HTMLの配置先 |
   | --- | --- |
   | Note | `content/note/slug/index.html` |
   | Quiet Archive | `content/quiet-archive/slug/index.html` |
   | HTML教材・世界史 | `content/materials/world-history/slug/index.html` |
   | HTML教材・日本史 | `content/materials/japanese-history/slug/index.html` |
   | HTML教材・地理 | `content/materials/geography/slug/index.html` |
   | HTML教材・政治経済 | `content/materials/politics-economics/slug/index.html` |
   | HTML教材・倫理 | `content/materials/ethics/slug/index.html` |
   | AI小説 | `content/ai-fiction/slug/index.html` |

2. `data/catalog.json` の配列に、以下の形式でオブジェクトを1件追加します。既存項目との間にはカンマを入れ、末尾にカンマは付けません。`path` はリポジトリのルートを基準としたHTMLのパスで、先頭にスラッシュを付けません。`title` は公開用の題名、`date` は公開日（`YYYY-MM-DD`）です。分類は `path` から判定され、各一覧に公開日の新しい順で表示されます。一覧ページのHTML編集は不要です。

   ```json
   {
     "path": "content/note/example-entry/index.html",
     "title": "公開用の題名",
     "date": "2026-01-01"
   }
   ```

   HTML教材では、短い事実説明を `description` に追加できます。対応プリントは教材と同じフォルダへ `worksheet.pdf` として置き、`worksheet` にそのルート相対パス（先頭のスラッシュなし）を指定すると、教材一覧にPDFリンクが表示されます。教材HTML本文の編集は不要です。

3. リポジトリのルートで `python3 -m http.server 8000` を実行します。ブラウザで `http://localhost:8000/` を開き、該当する一覧に1件だけ増えたことと、リンク先のHTMLや画像が表示されることを確認します。
4. 公開対象のHTML、画像とそのメタデータ、JSON、README、コミットメッセージを点検します。掲載する名前は EisukeKabe のみです。所属、学校名、メールアドレス、個人情報、Driveリンク、下書きや元資料は含めません。公開用ファイルと台帳を同じコミットに含め、GitHubの設定済みnoreplyアドレスでコミットします。
5. `main` にpushし、公開サイトで一覧とリンク先を確認します。朝・夕の更新が重なり、pushが拒否された場合は、最新の `main` を取り込んで双方の項目を残し、表示を確認してから再度pushします。
