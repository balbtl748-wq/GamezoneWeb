const navbar = document.getElementById("navbar");

window.addEventListener("scroll", function () {
    if (window.scrollY > 50) { // إذا كان التمرير أكثر من 50px
        navbar.classList.add("scrolled"); // إضافة الكلاس
    } else {
        navbar.classList.remove("scrolled"); // إزالة الكلاس
    }
});

function scrollToElement(id) {
    const element = document.getElementById(id);
    const offset = 75; // عدد البكسلات قبل العنصر
    const elementPosition = element.getBoundingClientRect().top + window.scrollY; // موضع العنصر
    const offsetPosition = elementPosition - offset; // موضع العنصر مع الإزاحة

    window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth' // التمرير السلس
    });
}

document.getElementById('choiceButton').addEventListener('click', function() {
    var choices = document.getElementById('choices');
    if (choices.style.display === "none") {
        choices.style.display = "block";
    } else {
        choices.style.display = "none";
    }
});

// إغلاق القائمة عند الضغط على علامة الإغلاق
document.getElementById('closeButton').addEventListener('click', function() {
    var choices = document.getElementById('choices');
    choices.style.display = "none";
});





document.getElementById('saveOpinionBtn').addEventListener('click', function() {
    const userName = document.getElementById('userName').value;
    const userOpinion = document.getElementById('userOpinion').value;

    if (userName && userOpinion) {
        localStorage.setItem('userName', userName);
        localStorage.setItem('userOpinion', userOpinion);
        alert('تم حفظ رأيك بنجاح!') .style.backgroung = '#444';
    } else {
        alert('يرجى ملء جميع الحقول!');
    }
});alert.style.backgroung="#554322";
