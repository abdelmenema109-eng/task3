// 1. زر رسالة الترحيب - المطلوب الأساسي
document.getElementById("welcomeBtn").addEventListener("click", function() {
  document.getElementById("welcomeMsg").textContent = "أهلاً بيكي في صفحتي البحثية 💗 نورتيني!";
  alert("أهلاً بيكي 💗 نورتيني في موقعي البحثي!");
});

// 2. زر تغيير لون الخلفية - الإضافي لتحسين التقييم
document.getElementById("themeBtn").addEventListener("click", function() {
  document.body.classList.toggle("dark");
});

// 3. زر إظهار / إخفاء قسم
document.querySelector(".toggleBtn").addEventListener("click", function() {
  let content = document.querySelector(".hidden-content");
  if (content.style.display === "none") {
    content.style.display = "block";
  } else {
    content.style.display = "none";
  }
});