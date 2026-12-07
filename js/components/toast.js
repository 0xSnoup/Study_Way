/**
 * StudyWay Tunisia - Toast Notification Manager
 */

export const Toast = {
  container: null,

  init() {
    if (!this.container) {
      let el = document.getElementById("toast-container");
      if (!el) {
        el = document.createElement("div");
        el.id = "toast-container";
        el.className = "toast-container";
        document.body.appendChild(el);
      }
      this.container = el;
    }
  },

  show(message, type = "info", duration = 3500) {
    this.init();

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;

    let icon = "ℹ️";
    if (type === "success") icon = "✅";
    if (type === "warning") icon = "⚠️";
    if (type === "danger") icon = "❌";

    toast.innerHTML = `
      <span style="font-size: 1.1rem;">${icon}</span>
      <div style="flex: 1;">${message}</div>
    `;

    this.container.appendChild(toast);

    setTimeout(() => {
      toast.style.transition = "opacity 0.3s ease, transform 0.3s ease";
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, duration);
  },

  success(msg, duration) { this.show(msg, "success", duration); },
  warning(msg, duration) { this.show(msg, "warning", duration); },
  error(msg, duration) { this.show(msg, "danger", duration); },
  info(msg, duration) { this.show(msg, "info", duration); }
};
