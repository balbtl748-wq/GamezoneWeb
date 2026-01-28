$(document).ready(function () {
    // تعيين الروابط النشطة عند التمرير
    $(window).scroll(function () {
        var scrollPosition = $(document).scrollTop();

        $('.section').each(function (index) {
            var sectionOffset = $(this).offset().top - 100; // تعديل حسب ارتفاع الشريط
            var sectionHeight = $(this).outerHeight();

            if (
                scrollPosition >= sectionOffset &&
                scrollPosition < sectionOffset + sectionHeight
            ) {
                $('.nav_links').removeClass('active');
                $('.nav_links').eq(index).addClass('active');
            }
        });

        // تغيير لون شريط التنقل عند التمرير
        if ($(this).scrollTop() > 50) {
            $('#navbar').addClass('scrolled');
        } else {
            $('#navbar').removeClass('scrolled');
        }
    });

    // خاصية التمرير السلس عند النقر
    $('.nav_links').click(function (e) {
        e.preventDefault();
        var targetSection = $(this).attr('href');
        var offset = $(targetSection).offset().top - 50;
        $('html, body').animate({ scrollTop: offset }, 500);
    });
});




// Rock btn 
$(document).ready(function () {
    // تعيين الروابط النشطة عند التمرير
    $(window).scroll(function () {
        var scrollPosition = $(document).scrollTop();

        $('.section').each(function (index) {
            var sectionOffset = $(this).offset().top - 100; // تعديل حسب ارتفاع الشريط
            var sectionHeight = $(this).outerHeight();

            if (
                scrollPosition >= sectionOffset &&
                scrollPosition < sectionOffset + sectionHeight
            ) {
                $('.nav_links').removeClass('active');
                $('.nav_links').eq(index).addClass('active');
            }
        });

        // تغيير لون شريط التنقل عند التمرير
        if ($(this).scrollTop() > 50) {
            $('#navbar').addClass('scrolled');
        } else {
            $('#navbar').removeClass('scrolled');
        }
    });

    // خاصية التمرير السلس عند النقر
    $('.rock-btn').click(function (e) {
        e.preventDefault();
        var targetSection = $(this).attr('href');
        var offset = $(targetSection).offset().top - 50;
        $('html, body').animate({ scrollTop: offset }, 500);
    });
});


// Tic tac toe btn 
$(document).ready(function () {
    // تعيين الروابط النشطة عند التمرير
    $(window).scroll(function () {
        var scrollPosition = $(document).scrollTop();

        $('.section').each(function (index) {
            var sectionOffset = $(this).offset().top - 100; // تعديل حسب ارتفاع الشريط
            var sectionHeight = $(this).outerHeight();

            if (
                scrollPosition >= sectionOffset &&
                scrollPosition < sectionOffset + sectionHeight
            ) {
                $('.nav_links').removeClass('active');
                $('.nav_links').eq(index).addClass('active');
            }
        });

        // تغيير لون شريط التنقل عند التمرير
        if ($(this).scrollTop() > 50) {
            $('#navbar').addClass('scrolled');
        } else {
            $('#navbar').removeClass('scrolled');
        }
    });

    // خاصية التمرير السلس عند النقر
    $('.tic-btn').click(function (e) {
        e.preventDefault();
        var targetSection = $(this).attr('href');
        var offset = $(targetSection).offset().top - 50;
        $('html, body').animate({ scrollTop: offset }, 500);
    });
});


// choice button
// مرجع إلى العناصر
const choicesContainer = document.getElementById('choices');
const choiceButton = document.getElementById('choiceButton');
const closeButton = document.getElementById('closeButton');
const choiceOptions = document.querySelectorAll('.choice-option'); // الأزرار داخل القائمة

// إظهار القائمة عند الضغط على زر "Choice"
choiceButton.addEventListener('click', function() {
    choicesContainer.style.display = "block"; // يظهر القائمة
});

// إغلاق القائمة عند الضغط على علامة الإغلاق
closeButton.addEventListener('click', function() {
    choicesContainer.style.display = "none"; // يخفي القائمة
});

// إغلاق القائمة عند اختيار أي خيار
choiceOptions.forEach(function(button) {
    button.addEventListener('click', function() {
        choicesContainer.style.display = "none"; // يخفي القائمة
        console.log(this.textContent + " selected!"); // طباعة اسم الخيار (للاختبار فقط)
    });
});
