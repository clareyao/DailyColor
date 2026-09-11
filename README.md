# Daily Color｜每日命定穿搭色

一個純前端的手機優先網頁 App：依你的生日算出五行日主，結合當日天干能量，
每天推薦一個「命定色」，並從手繪穿搭圖鑑裡挑一套氣場、天氣都合適的示範穿搭。

不需要任何後端、資料庫或建置工具，是純 HTML／CSS／JS，可以直接放到 GitHub Pages 上。

## 檔案結構

```
.
├── index.html         ← 整個 App（畫面、樣式、邏輯都在這裡）
├── data/
│   └── looks.js        ← 手繪穿搭圖卡的資料（顏色、標題、描述、適合溫度）
├── images/
│   └── look01.jpg ~ look09.jpg   ← 九張手繪穿搭圖
└── README.md
```

## 部署到 GitHub Pages

1. 到 GitHub 建立一個新的 repository（Public 或 Private 皆可，Private 要付費方案才能開 Pages）。
2. 進到這個新 repo 的頁面，點 **Add file → Upload files**。
3. 把這個資料夾裡的 `index.html`、`data/`、`images/`、`README.md` 整個拖進去上傳
   （用電腦版瀏覽器把整個資料夾拖拉進網頁，GitHub 會自動保留資料夾結構；
   如果拖曳整個資料夾沒反應，也可以先上傳 `index.html`，再分別建立
   `data/looks.js` 與 `images/look01.jpg` 等檔案）。
4. 上傳完成後，進到 repo 的 **Settings → Pages**。
5. 在 **Build and deployment** 下的 **Source** 選擇 `Deploy from a branch`，
   Branch 選 `main`（或你的預設分支）、資料夾選 `/ (root)`，按 **Save**。
6. 等 1～2 分鐘，GitHub 會給你一個網址，通常長得像：
   `https://<你的帳號>.github.io/<repo名稱>/`
   打開就是完整的 App。

之後要更新內容，只要在 GitHub 網頁上編輯檔案（或重新上傳覆蓋），儲存後
Pages 會在約 1 分鐘內自動重新部署，不需要額外操作。

## 之後要新增穿搭圖，怎麼做？

只需要動兩個地方，完全不用碰 `index.html`：

1. 把新的穿搭圖片放進 `images/` 資料夾（例如 `images/look10.jpg`）。
   任何長寬比例都可以，App 一定會完整顯示整張圖、不會裁切。
2. 打開 `data/looks.js`，在檔案最上面的說明註解裡有完整格式，簡單說：
   - 如果穿搭用到的顏色還沒出現在 `BRAND_PALETTE` 裡，先幫它加一筆
     （英文名、中文名、色號、以及對應到 App 內 48 色資料庫裡最接近的顏色 id）。
   - 在 `LOOK_CARDS` 陣列最後面加一筆新的物件，照現有格式填：
     `id`、`img`（圖片路徑）、`title`、`desc`、`colors`（用到的顏色）、
     `warmth`（這套穿搭適合的氣溫區間：`cold` 寒冷／`cool` 涼爽／
     `mild` 舒適／`hot` 炎熱，可以填多個）。

存檔上傳後，新的穿搭就會自動被系統排進「今日五行氣場 + 天氣」的配對邏輯裡，
不需要改任何程式邏輯。

## 關於「所在地天氣」功能

首頁會嘗試取得使用者目前位置（瀏覽器會跳出授權詢問），並呼叫
[Open-Meteo](https://open-meteo.com/)（免費、不需金鑰的天氣 API）取得即時氣溫，
藉此挑選氣溫合適的穿搭圖；地點名稱則透過
[BigDataCloud](https://www.bigdatacloud.com/) 的免費反查 API 取得。
兩者都是單純的前端 fetch 呼叫，不需要任何 API Key 或後端設定。

- 定位功能需要 HTTPS 才能運作 —— GitHub Pages 預設就是 HTTPS，部署後即可正常使用；
  但用 `file://` 直接開啟本機檔案時，瀏覽器通常會擋掉定位功能。
- 如果使用者拒絕授權定位，或目前沒有網路，App 會自動改用「目前月份」概略估計
  氣溫區間（寒冷／涼爽／舒適／炎熱），不會出錯或卡住，只是準確度較低，
  畫面上也會提示使用者可以點一下重新定位。

## 本機測試

因為天氣功能需要用 `fetch` 呼叫外部 API，直接用瀏覽器打開 `index.html`
(`file://...`) 在部分瀏覽器會受限。建議在這個資料夾內開一個簡單的本機伺服器
再瀏覽，例如：

```
python3 -m http.server 8000
```

然後瀏覽器打開 `http://localhost:8000/`。
