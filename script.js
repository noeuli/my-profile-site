// ===== 다크모드 토글 =====
const themeToggle = document.getElementById('theme-toggle');

themeToggle.addEventListener('click', () => {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// ===== 푸터 연도 자동 표기 =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== 스크롤 진입 페이드인 애니메이션 =====
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  // IntersectionObserver 미지원 환경: 모두 즉시 표시
  revealEls.forEach((el) => el.classList.add('is-visible'));
}
