import "./style.css";
import "igniteui-webcomponents/themes/light/bootstrap.css";
import "@infragistics/igniteui-webcomponents-grids/grids/themes/light/bootstrap.css";
import "@infragistics/igniteui-webcomponents-grids/grids/combined.js";

import { IgcGridComponent } from "@infragistics/igniteui-webcomponents-grids/grids";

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
