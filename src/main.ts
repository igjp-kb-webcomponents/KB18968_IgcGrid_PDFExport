import "./style.css";
import "igniteui-webcomponents/themes/light/bootstrap.css";
import "@infragistics/igniteui-webcomponents-grids/grids/themes/light/bootstrap.css";
import "@infragistics/igniteui-webcomponents-grids/grids/combined.js";

import { IgcGridComponent, IgcGridToolbarExporterComponent } from "@infragistics/igniteui-webcomponents-grids/grids";
import { notoSansJpBase64 } from "./notoSansJpFont";

const employees = [
  { id: 1, name: "田中 太郎", department: "エンジニアリング", position: "シニア開発者", salary: 9500000, hireDate: new Date(2020, 0, 15) },
  { id: 2, name: "佐藤 花子", department: "デザイン", position: "UXデザイナー", salary: 8500000, hireDate: new Date(2019, 5, 1) },
  { id: 3, name: "鈴木 一郎", department: "エンジニアリング", position: "テックリード", salary: 11000000, hireDate: new Date(2018, 2, 10) },
  { id: 4, name: "高橋 美咲", department: "マーケティング", position: "マーケティングマネージャー", salary: 9000000, hireDate: new Date(2021, 8, 20) },
  { id: 5, name: "伊藤 健太", department: "エンジニアリング", position: "ジュニア開発者", salary: 6500000, hireDate: new Date(2023, 1, 5) },
  { id: 6, name: "渡辺 恵子", department: "人事", position: "人事スペシャリスト", salary: 7500000, hireDate: new Date(2022, 4, 12) },
];

const grid = document.querySelector("#grid") as IgcGridComponent;
grid.data = employees;

// エクスポートのイベント引数の型には、PDF 用の customFont が含まれていない
type PdfExporterOptions = {
  fileName: string;
  customFont?: { name: string; data: string };
};

const fontBase64 = await notoSansJpBase64;
if (fontBase64) {
  const exporter = document.querySelector("#exporter") as IgcGridToolbarExporterComponent;

  // PDF エクスポートの開始時に、日本語に対応したフォントをカスタムフォントとして設定する
  exporter.addEventListener("exportStarted", (event) => {
    const options = event.detail.options as PdfExporterOptions;
    if (options.fileName.endsWith(".pdf")) {
      options.customFont = { name: "NotoSansJP", data: fontBase64 };
    }
  });

  // フォントを読み込み終えたので、エクスポートボタンを表示する
  exporter.hidden = false;
}
