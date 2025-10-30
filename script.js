// Wait until page loads
document.addEventListener("DOMContentLoaded", () => {
  console.log("Welcome to the Future — Cloud Deployed Web App Loaded ✅");

  // Add smooth fade-in animation to cards
  const cards = document.querySelectorAll(".card");
  const fadeInOnScroll = () => {
    cards.forEach((card) => {
      const cardTop = card.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      if (cardTop < windowHeight - 50) {
        card.classList.add("visible");
      }
    });
  };
  window.addEventListener("scroll", fadeInOnScroll);
  fadeInOnScroll(); // Run once on load

  // Button animation
  const button = document.querySelector("button");
  if (button) {
    button.addEventListener("click", () => {
      button.classList.add("clicked");
      setTimeout(() => button.classList.remove("clicked"), 400);
      alert("🚀 Deployed successfully on EC2! Your app is live!");
    });
  }
});
