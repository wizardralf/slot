# 『東方回胴録 〜紅魔郷〜』公開試打テスト版（正規版・単体パッケージ）

外部公開テスト（Web試打／GitHub Pages）専用の最小・クリーンなパッケージです。  
※開発者向けの全9機種テストポータルは `C:\slot\Release_Alpha1.0_Web\` に独立保持しています。

## 収録ファイル
* `index.html` — 公開試打トップページ（紅魔郷 正規版・操作説明・今後の4段階リリースロードマップ）
* `games/koumakyou_normal.html` — 『東方回胴録 〜紅魔郷〜 正規版』プレイアブル実機（**液晶ビジュアルステージ・背景切替・左右縦帯スクロール帯・攻撃/被弾アニメーション・等身大バトル立ち絵自動切替器** 搭載）
* `pamphlets/koumakyou_normal.html` — 公式A4パンフレット（公開情報のみ・内部数値なし）
* `assets/` — 自己完結ビジュアル素材（背景6枚・SD立ち絵11体・`manifest.js`）

## 等身大バトル立ち絵・追加背景の自動差し替え方法（コード修正ゼロ！）
1. 生成・透過した `ally_big_reimu.webp` や `boss_big_rumia.webp`〜`boss_big_flandre.webp` を `assets/` フォルダへ配置。
2. `assets/manifest.js` の該当キャラを `true` に変えるだけで、SD立ち絵から**等身大バトル立ち絵モード**へ自動昇格します（HTML本体の編集不要）。

## 使い方
* **ローカル確認**：`index.html` をそのまま Chrome / Edge 等のブラウザで開くだけ（CORSエラーなし）。
* **GitHub Pages 更新**：このフォルダ内の全ファイルをリポジトリの公開ルートへ配置して Push すれば、`https://wizardralf.github.io/slot/` にそのまま反映されます。
