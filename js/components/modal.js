class SiteModal extends HTMLElement {
  connectedCallback() {
    const template = this.querySelector("template");

    const bodyContent = template ? template.innerHTML : "";
    console.log(this.id);
    console.log(bodyContent);
    this.innerHTML = `
<div class="modal">
<div class="modal-content">
<span class="modal-close">
&times;
</span>
<div class="modal-body">
${bodyContent}
</div>
</div>
</div>
`;

    this.modal = this.querySelector(".modal");
    this.modal.addEventListener("click", (event) => {
      if (event.target === this.modal) {
        this.close();
      }
    });
    this.querySelector(".modal-close").addEventListener("click", () => {
      this.close();
    });
  }
  open() {
    console.log("open called");
    this.modal.style.display = "block";
  }
  close() {
    this.modal.style.display = "none";
  }
}
customElements.define("site-modal", SiteModal);
