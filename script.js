
// زر رسالة الترحيب
const welcomeBtn = document.getElementById("welcomeBtn");

welcomeBtn.addEventListener("click", function() {

    document.getElementById("message").textContent =
        "أهلاً وسهلاً بك في عالم التكنولوجيا الحديثة ❤️";

});

// زر تغيير لون الخلفية
const colorBtn = document.getElementById("colorBtn");

colorBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        colorBtn.textContent = "الوضع الفاتح";
    } else {
        colorBtn.textContent = "تغيير الوضع";
    }

});
