# 管理者向けドキュメント（教室の時間割）

## インストール方法

Node.js が必要である．動作確認したバージョンは v26.12.1 である．

```bash
git clone https://github.com/fatcorn753/webpro_report.git
cd webpro_report
npm install
```

## 起動方法

```bash
npm start
```

ブラウザで <http://localhost:8080/> を開く．

## 起動できない場合

- ポート 8080 が使用中（`EADDRINUSE` と表示される）: 8080 番ポートを使っているプログラム（先に起動したこのアプリなど）を終了してから，起動し直す
- `Cannot find module`: `npm install` を実行していない

## 終了方法

起動したターミナルで `Ctrl + C` を押す．

## 分かっている不具合

- データはメモリ上にだけ保存するため，再起動すると初期状態に戻る
- 入力値の検査はブラウザの必須入力だけである．空白だけの入力はそのまま登録でき，画面を使わずに送信すると空の値も登録できる
