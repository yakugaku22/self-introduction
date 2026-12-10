// ===== 写真のプレースホルダー処理 =====
// 写真ファイルがまだ無い場合は、「写真を入れてください」という
// 案内を表示します。images フォルダに写真を入れて index.html の
// src を書き換えると、自動的に写真が表示されます。
const photo = document.querySelector(".photo");
const photoImg = document.getElementById("profile-photo");

photoImg.addEventListener("error", function () {
  photo.classList.add("placeholder");
});

// すでに読み込みが終わっていて失敗していた場合にも対応します。
if (photoImg.complete && photoImg.naturalWidth === 0) {
  photo.classList.add("placeholder");
}

// ===== 表示（ライト／ダーク）の切り替え =====
// ボタンを押すたびに body へ dark クラスを付け外しして、
// 見た目を切り替えます。選んだ状態はブラウザに保存します。
const toggleButton = document.getElementById("theme-toggle");

// 前回選んだ表示をブラウザから読み込みます。
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

toggleButton.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  // いまの状態を保存します。
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
