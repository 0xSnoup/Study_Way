/**
 * StudyWay Tunisia - Modal Dialog Manager
 */

export const Modal = {
  activeModal: null,

  open(title, contentHtml, footerHtml = "") {
    this.close();

    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.id = "app-modal";

    overlay.innerHTML = `
      <div class="modal-container" role="dialog" aria-modal="true">
        <div class="modal-header">
          <h3 class="modal-title">${title}</h3>
          <button class="modal-close" aria-label="Fermer" id="modal-close-btn">&times;</button>
        </div>
        <div class="modal-body">
          ${contentHtml}
        </div>
        ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ""}
      </div>
    `;

    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";
    this.activeModal = overlay;

    // Event listeners
    overlay.querySelector("#modal-close-btn").addEventListener("click", () => this.close());
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) this.close();
    });

    const handleEsc = (e) => {
      if (e.key === "Escape") {
        this.close();
        document.removeEventListener("keydown", handleEsc);
      }
    };
    document.addEventListener("keydown", handleEsc);
  },

  close() {
    const existing = document.getElementById("app-modal");
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
      document.body.style.overflow = "";
      this.activeModal = null;
    }
  }
};
