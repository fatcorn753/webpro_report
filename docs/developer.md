# 開発者向けドキュメント

## 概要

TODO: 対象システムの目的と機能を書く

## ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示: 名前からリンク
    詳細表示 --> 編集画面: 編集ボタン
    編集画面 --> 詳細表示: 送信
    一覧表示 --> 追加画面: 追加ボタン
    追加画面 --> 一覧表示: 送信
    詳細表示 --> 一覧表示: 削除ボタン
```

## HTTP メソッドとリソース名

メソッド | リソース名 | 内容 | ビュー
-|-|-|-
GET | /items | 一覧表示 | list.ejs
GET | /items/create | 追加画面 | form.ejs
POST | /items | 追加処理後、一覧へリダイレクト | -
GET | /items/:number | 詳細表示 | detail.ejs
GET | /items/:number/edit | 編集画面 | form.ejs
POST | /items/:number/update | 編集処理後、詳細へリダイレクト | -
POST | /items/:number/delete | 削除処理後、一覧へリダイレクト | -

## データ構造

TODO: 項目を対象システムに合わせて直す

項目名 | 型 | 内容
-|-|-
id | 数値 | データの通し番号
name | 文字列 | 名前
note | 文字列 | 備考

## リソース名ごとの機能の詳細

### GET /items

TODO: 入力・処理・出力を書く

#### パラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
(なし) | - | - | -
