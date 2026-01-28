
  // تحميل مكتبة Lottie
  const animation = lottie.loadAnimation({
    container : document.getElementById('tic_animation'), // عنصر HTML الذي سيعرض الرسوم
    renderer: 'svg', // نوع العرض (svg, canvas, html)
    loop: true, // هل تريد تشغيل الرسوم في حلقة؟
    autoplay: true, // هل تريد تشغيل الرسوم تلقائيًا؟
    path: 'Animation/tic.json' // مسار ملف JSON
  });
 
  const animatio = lottie.loadAnimation({
    container : document.getElementById('Rock_animation'), // عنصر HTML الذي سيعرض الرسوم
    renderer: 'svg', // نوع العرض (svg, canvas, html)
    loop: true, // هل تريد تشغيل الرسوم في حلقة؟
    autoplay: true, // هل تريد تشغيل الرسوم تلقائيًا؟
    path: 'Animation/Rock_slow.json' // مسار ملف JSON
  });
  animatio.setSpeed(0.5);


 

// استدعاء العنصر
const box = document.querySelector('#nav_icon');

// تأخير الأنيميشن بعد 3 ثوانٍ
setTimeout(() => {
  box.classList.add('rotate'); // إضافة الكلاس لتفعيل الأنيميشن
}, 1000);
