# MechanicsC2027

## 目次

1. [運動の表し方と数学的準備](01.md)
2. [運動の法則](02.md)
3. [いろいろな運動 (1)](03.md)
4. [いろいろな運動 (2)](04.md)
5. [仕事とエネルギー](05.md)
6. [運動量と角運動量](06.md)
7. [中心力による運動](07.md)
8. [質点系の運動 (1)](08.md)
9. [質点系の運動 (2)](09.md)
10. [剛体の運動 (1)](10.md)
11. [剛体の運動 (2)](11.md)
12. [非慣性系での運動と見かけの力](12.md)
13. [補足：解析力学入門](13.md)

## スライド

各回のスライドは [Slidev](https://sli.dev/) で作成します。原稿は `slides/`、書き出した PDF は `pdf/` にあります。

| 回 | 原稿 | PDF | 状態 |
| ---: | --- | --- | --- |
| 1 | [slides/01.md](slides/01.md) | [pdf/01.pdf](pdf/01.pdf) | 作成済み（全30枚） |
| 2 | [slides/02.md](slides/02.md) | [pdf/02.pdf](pdf/02.pdf) | 作成済み（全27枚） |
| 3 | [slides/03.md](slides/03.md) | [pdf/03.pdf](pdf/03.pdf) | 作成済み（全29枚） |
| 4 | [slides/04.md](slides/04.md) | [pdf/04.pdf](pdf/04.pdf) | 作成済み（全32枚） |
| 5 | [slides/05.md](slides/05.md) | [pdf/05.pdf](pdf/05.pdf) | 作成済み（全31枚） |
| 6 | [slides/06.md](slides/06.md) | [pdf/06.pdf](pdf/06.pdf) | 作成済み（全28枚） |
| 7 | [slides/07.md](slides/07.md) | [pdf/07.pdf](pdf/07.pdf) | 作成済み（全31枚） |
| 8 | [slides/08.md](slides/08.md) | [pdf/08.pdf](pdf/08.pdf) | 作成済み（全27枚） |
| 9 | [slides/09.md](slides/09.md) | [pdf/09.pdf](pdf/09.pdf) | 作成済み（全30枚） |
| 10 | [slides/10.md](slides/10.md) | [pdf/10.pdf](pdf/10.pdf) | 作成済み（全29枚） |
| 11 | [slides/11.md](slides/11.md) | [pdf/11.pdf](pdf/11.pdf) | 作成済み（全30枚） |
| 12 | [slides/12.md](slides/12.md) | [pdf/12.pdf](pdf/12.pdf) | 作成済み（全32枚） |
| 13 | [slides/13.md](slides/13.md) | [pdf/13.pdf](pdf/13.pdf) | 作成済み（全31枚） |

### 表示のしかた

Node.js 22.22 以上が必要です。

```bash
npm install
npm run dev -- slides/01.md
```

ブラウザが開き、原稿を保存するたびに表示が更新されます。ほかの回は、`01` をその回の番号に置き換えます。

### PDF への書き出し

```bash
npm run export -- slides/01.md --output pdf/01.pdf
```

PDF は自動では更新されません。原稿や図を直したら、書き出し直してください。

### `slides/` の構成

| パス | 内容 |
| --- | --- |
| `01.md` など | 各回の原稿 |
| `styles/index.css` | 全回に共通の配色・文字の大きさ |
| `layouts/` | 表題スライドと2段組みのレイアウト |
| `components/` | 図を描くための共通部品（矢印、数式ラベルなど） |
| `components/lec01/`、`components/lec02/` など | 各回で使う図 |
| `utils/` | 図の計算に使う関数（曲線、数式ラベルの寸法、振動の解、位置エネルギー） |
| `slide-bottom.vue` | フッター（回・節の名前とページ番号） |
