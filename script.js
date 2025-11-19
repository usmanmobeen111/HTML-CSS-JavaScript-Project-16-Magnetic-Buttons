const btnWrapper = document.querySelector(".btn-wrapper");
const btn = document.querySelector(".magnetic-btn");

btnWrapper.addEventListener("mousemove", (e) => {
    const rect = btnWrapper.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
});

btnWrapper.addEventListener("mouseleave", () => {
    btn.style.transform = "translate(0, 0)";
});
