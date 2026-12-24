# Jotai Adapterの最小デモ

- 配布: [`atom-value-and-plan.sb3`](https://kubohiroya.github.io/turbowarp-jotai-adapter/samples/atom-value-and-plan.sb3)
- 起動: [TurboWarp Plus Editor](https://kubohiroya.github.io/turbowarp-plus-editor/editor.html?lang=ja&project_url=https%3A%2F%2Fkubohiroya.github.io%2Fturbowarp-jotai-adapter%2Fsamples%2Fatom-value-and-plan.sb3)
- 操作: 緑の旗を押します。
- 内容: `defineAtom`・`setAtomValue`・`atomValueJson`で値を変更し、`planJson`を表示
- 期待結果: カウンター値が1になり、計画にsample-counterが含まれる確認がtrueになります。全文は変数Bridge plan JSONの表示を有効にして確認できます。

`manifest.json`に拡張ID・JSパス・sandbox条件・期待結果を記録しています。
`atom-value-and-plan/project.json`と自作SVGを編集し、次のコマンドで再生成します。

```bash
pnpm run samples:build
pnpm run samples:check
pnpm run pages:build
```

Node.jsは`.nvmrc`指定版を使います。サンプル生成に追加依存はありません。
生成したSB3もコミットし、`_site/`のdocs・dist・SB3をPagesへ公開します。
拡張は検証対象JSをSB3へ同梱し、配布JSをそのまま使うため、TurboWarp Plus Editorでは確認画面なしに開きます。

緑の旗で毎回入力から結果を生成します。停止してから再実行できます。

切戻しはサンプル・READMEリンク・Pages配信設定の追加をrevertします。
