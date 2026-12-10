const rewardGrid = document.querySelector('.reward-grid');
const rewardMotionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window && !rewardMotionPreference.matches) {
  const rewards = Array.from(rewardGrid.querySelectorAll('.reward-amount'), (element) => ({
    element,
    amount: Number(element.textContent),
  }));

  const rewardObserver = new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();

    const duration = 950;
    let start;

    function countRewards(timestamp) {
      start ??= timestamp;
      const progress = rewardMotionPreference.matches ? 1 : Math.min((timestamp - start) / duration, 1);
      const easedProgress = 1 - (1 - progress) ** 3;

      for (const { element, amount } of rewards) {
        element.textContent = Math.floor(amount * easedProgress);
      }

      if (progress < 1) requestAnimationFrame(countRewards);
    }

    requestAnimationFrame(countRewards);
  }, { threshold: 0.15 });

  rewardObserver.observe(rewardGrid);
}
