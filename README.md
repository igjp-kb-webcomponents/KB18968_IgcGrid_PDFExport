# IgcGrid – PDF へエクスポートすると日本語が文字化けする

Ignite UI for Web Components の `IgcGrid` から PDF へエクスポートしたときに、日本語が文字化けする問題を解消するサンプルです。

PDF エクスポートは既定で Helvetica フォントを使うため、日本語が文字化けします。このサンプルでは、日本語フォント (Noto Sans JP) を Base64 文字列にして、エクスポートオプションの `customFont` に設定しています。

詳しい解説は、KB 記事「[IgcGrid – PDF へエクスポートすると日本語が文字化けする](https://kb.jp.infragistics.com/?p=18968)」を参照してください。

## ポイント

- [index.html](index.html) で、`igc-grid-toolbar-exporter` の `export-p-d-f` 属性を `true` にして、PDF エクスポートを有効にします。
- `igc-grid-toolbar-exporter` には `hidden` 属性を付けておき、フォントの読み込みが終わるまでエクスポートボタンを表示しません。
- [src/notoSansJpFont.ts](src/notoSansJpFont.ts) は、読み込まれた時点でフォントのフェッチと Base64 への変換を始め、その Promise を公開します。
- [src/main.ts](src/main.ts) は、その Promise を待ってから `exportStarted` イベントのハンドラーを登録し、エクスポートボタンを表示します。
- `exportStarted` イベントのハンドラーが、PDF エクスポート時に `customFont` を設定します。

## 実行方法

Node.js をインストールした環境で、次のコマンドを実行します。`@infragistics/igniteui-webcomponents-grids` は Infragistics のライセンス版 npm フィードから取得するため、事前に npm のレジストリ認証を設定しておく必要があります。

```powershell
npm ci
npm run dev
```

## フォントについて

`public/fonts` フォルダーに、[Noto Sans JP](https://fonts.google.com/noto/specimen/Noto+Sans+JP) の `NotoSansJP-Regular.ttf` を同梱しています。ライセンスは SIL Open Font License です。詳しくは、同じフォルダーの `OFL.txt` と `README.txt` を参照してください。
