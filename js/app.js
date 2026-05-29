
$("#save").on("click", function () {

  const date = $("#date").val();
  const title = $("#title").val();
  const mood = $("#mood").val();
  const text = $("#text").val();

  if (date === "" || title === "" || text === "") {
    alert("日付・タイトル・本文を入力してください");
    return;
  }

  // 重複排除部
  const key = date + "_" + title + "_" + Date.now();

  // 気分と本文記載
  const value = mood + "｜" + text;

  
  localStorage.setItem(key, value);


  const html = `
    <li>
      <p class="log-date">${date}</p>
      <p class="log-title">${title}</p>
      <p class="log-mood">${mood}</p>
      <p class="log-text">${text}</p>
      <button class="delete" data-key="${key}">このログを削除</button>
    </li>
  `;

  
  $("#list").append(html);

  
  $("#date").val("");
  $("#title").val("");
  $("#text").val("");
});



$("#clear").on("click", function () {

  // 全削除ぶぶん
  localStorage.clear();

  
  $("#list").empty();
});



for (let i = 0; i < localStorage.length; i++) {

  const key = localStorage.key(i);
  const value = localStorage.getItem(key);

  // keyの分解部分
  const keyParts = key.split("_");
  const date = keyParts[0];
  const title = keyParts[1];

  
  const valueParts = value.split("｜");
  const mood = valueParts[0];
  const text = valueParts[1];

  const html = `
    <li>
      <p class="log-date">${date}</p>
      <p class="log-title">${title}</p>
      <p class="log-mood">${mood}</p>
      <p class="log-text">${text}</p>
      <button class="delete" data-key="${key}">このログを削除</button>
    </li>
  `;

  
  $("#list").append(html);
}



$(document).on("click", ".delete", function () {

  const key = $(this).data("key");

  // 一件のみ
  localStorage.removeItem(key);

 
  $(this).parent().remove();
});