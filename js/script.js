// Shared JavaScript: mobile navigation, footer year, and contact form validation.
document.addEventListener("DOMContentLoaded", function () {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "إغلاق القائمة" : "فتح القائمة");
    });
  }

  document.querySelectorAll(".current-year").forEach(function (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  });

  const contactForm = document.getElementById("contactForm");
  if (!contactForm) return;

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const fields = {
      name: document.getElementById("name"),
      email: document.getElementById("email"),
      subject: document.getElementById("subject"),
      message: document.getElementById("message")
    };

    const errors = {
      name: document.getElementById("nameError"),
      email: document.getElementById("emailError"),
      subject: document.getElementById("subjectError"),
      message: document.getElementById("messageError")
    };

    const status = document.getElementById("formStatus");
    let isValid = true;

    Object.keys(fields).forEach(function (key) {
      errors[key].textContent = "";
      fields[key].setAttribute("aria-invalid", "false");
    });
    status.textContent = "";

    if (fields.name.value.trim().length < 2) {
      errors.name.textContent = "يرجى كتابة الاسم (حرفان على الأقل).";
      fields.name.setAttribute("aria-invalid", "true");
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(fields.email.value.trim())) {
      errors.email.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
      fields.email.setAttribute("aria-invalid", "true");
      isValid = false;
    }

    if (fields.subject.value.trim().length < 2) {
      errors.subject.textContent = "يرجى كتابة موضوع الرسالة.";
      fields.subject.setAttribute("aria-invalid", "true");
      isValid = false;
    }

    if (fields.message.value.trim().length < 5) {
      errors.message.textContent = "يرجى كتابة رسالة من 5 أحرف على الأقل.";
      fields.message.setAttribute("aria-invalid", "true");
      isValid = false;
    }

    if (!isValid) {
      status.textContent = "يرجى تصحيح الحقول المحددة ثم المحاولة مرة أخرى.";
      return;
    }

    const whatsappMessage =
      "رسالة من موقع مجوهرات علي صلاح" +
      "\nالاسم: " + fields.name.value.trim() +
      "\nالبريد الإلكتروني: " + fields.email.value.trim() +
      "\nالموضوع: " + fields.subject.value.trim() +
      "\nالرسالة: " + fields.message.value.trim();

    const whatsappURL = "https://wa.me/9647801944944?text=" + encodeURIComponent(whatsappMessage);
    status.textContent = "تم التحقق من البيانات. سيتم فتح واتساب لإرسال رسالتك.";
    window.open(whatsappURL, "_blank", "noopener");
  });
});
