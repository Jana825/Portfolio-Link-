// تنفيذ القائمة المتحركة على الهواتف والوضع الليلي
document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = themeToggle.querySelector("i");
  const body = document.body;

  // تحميل تفضيلات المستخدم من localStorage
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark-mode") {
    body.classList.add("dark-mode");
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
  }

  // تبديل القائمة على الهواتف
  hamburger.addEventListener("click", function () {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("active");
  });

  // إغلاق القائمة عند النقر على رابط
  const navItems = document.querySelectorAll(".nav-links a");
  navItems.forEach((item) => {
    item.addEventListener("click", function () {
      navLinks.classList.remove("active");
      hamburger.classList.remove("active");
    });
  });

  // تبديل الوضع الليلي/النهاري
  themeToggle.addEventListener("click", function () {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
      themeIcon.classList.remove("fa-moon");
      themeIcon.classList.add("fa-sun");
      localStorage.setItem("theme", "dark-mode");
    } else {
      themeIcon.classList.remove("fa-sun");
      themeIcon.classList.add("fa-moon");
      localStorage.setItem("theme", "light-mode");
    }
  });

  // إضافة تأثير التمرير السلس للروابط
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: "smooth",
        });
      }
    });
  });

  // إضافة تأثير الظهور عند التمرير
  const fadeElems = document.querySelectorAll(
    ".skill-category, .project-card, .timeline-item, .education-item, .certificate-item, .language-item"
  );

  const fadeOptions = {
    threshold: 0.3,
  };

  const fadeOnScroll = new IntersectionObserver(function (
    entries,
    fadeOnScroll
  ) {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      } else {
        entry.target.classList.add("fade-in");
        fadeOnScroll.unobserve(entry.target);
      }
    });
  },
  fadeOptions);

  fadeElems.forEach((elem) => {
    elem.style.opacity = "0";
    elem.style.transition = "opacity 0.5s ease-in-out";
    fadeOnScroll.observe(elem);
  });

  // إضافة class للعناصر التي تظهر
  const fadeInClass = "fade-in";
  const fadeInStyle = document.createElement("style");
  fadeInStyle.textContent = `
        .${fadeInClass} {
            opacity: 1 !important;
        }
    `;
  document.head.appendChild(fadeInStyle);

  // زر تحميل السيرة الذاتية
  const downloadCV = document.getElementById("downloadCV");
  downloadCV.addEventListener("click", function (e) {
    e.preventDefault();

    // هنا يمكنك إضافة رابط لملف السيرة الذاتية الخاص بك
    // هذا مثال لإنشاء ملف PDF افتراضي للتحميل
    alert(
      "سيتم تحميل السيرة الذاتية. يرجى استبدال هذا الرابط برابط السيرة الذاتية الفعلي."
    );

    // إنشاء عنصر a للتحميل
    const link = document.createElement("a");
    link.href = "path-to-your-cv.pdf"; // استبدل هذا برابط السيرة الذاتية الخاص بك
    link.download = "Jana_ElFateh_CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
});
