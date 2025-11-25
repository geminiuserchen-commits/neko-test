document.addEventListener('DOMContentLoaded', () => {
  // 获取所有导航链接
  const navLinks = document.querySelectorAll('nav ul li a');

  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      // 阻止默认的锚点跳转行为
      e.preventDefault();

      // 获取目标元素的 ID (如 #home, #breeds)
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        // 使用 window.scrollTo 方法实现平滑滚动
        window.scrollTo({
          top: targetElement.offsetTop - 70, // 减去头部高度，避免内容被遮挡
          behavior: 'smooth'
        });
      }
    });
  });

  // 假设 CTA 按钮点击后也滚动到“待售猫咪”区域
  const ctaButton = document.querySelector('.cta-button');
  const availableSection = document.getElementById('available');

  ctaButton.addEventListener('click', () => {
    if (availableSection) {
      window.scrollTo({
        top: availableSection.offsetTop - 70,
        behavior: 'smooth'
      });
    }
  });
});
