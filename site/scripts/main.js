// Appearance selector: saves the choice under the key DocC uses, as the plain string DocC
// stores, so the documentation opens in the same appearance.
const colorSchemeKey = "developer.setting.preferredColorScheme";

for (const toggle of document.querySelectorAll(".color-scheme-toggle")) {
    const buttons = toggle.querySelectorAll("button");

    const select = (scheme) => {
        document.documentElement.dataset.colorScheme = scheme;
        for (const button of buttons) {
            button.setAttribute("aria-checked", String(button.dataset.colorScheme === scheme));
        }
    };

    for (const button of buttons) {
        button.addEventListener("click", () => {
            select(button.dataset.colorScheme);
            try {
                localStorage.setItem(colorSchemeKey, button.dataset.colorScheme);
            } catch {
                // Private browsing can refuse storage; the choice still applies to this page.
            }
        });
    }

    select(document.documentElement.dataset.colorScheme || "auto");
}

// Tabbed gallery: choosing a tab fades in its screenshot, and slides the pill from the previous
// tab to the new one. The arrow keys move between tabs, as in any tab list.
for (const gallery of document.querySelectorAll("[data-gallery]")) {
    const items = gallery.querySelectorAll(".gallery-item");
    const tabs = Array.from(gallery.querySelectorAll(".tabnav-item"));
    const indicator = gallery.querySelector(".tabnav-indicator");
    let current = 0;

    // Lines the pill up with the current tab.
    const moveIndicator = () => {
        const tab = tabs[current];
        indicator.style.width = `${tab.offsetWidth}px`;
        indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
    };

    const show = (index) => {
        current = index;
        items.forEach((item, i) => item.classList.toggle("current", i === current));
        tabs.forEach((tab, i) => {
            tab.classList.toggle("current", i === current);
            tab.setAttribute("aria-selected", String(i === current));
            tab.tabIndex = i === current ? 0 : -1;
        });
        moveIndicator();
    };

    tabs.forEach((tab, i) => {
        tab.addEventListener("click", () => show(i));
        tab.addEventListener("keydown", (event) => {
            const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
            if (!step) return;
            event.preventDefault();
            const next = (current + step + tabs.length) % tabs.length;
            show(next);
            tabs[next].focus();
        });
    });

    // Place the pill without animating it in, then keep it in step with the layout.
    indicator.style.transition = "none";
    moveIndicator();
    requestAnimationFrame(() => indicator.style.removeProperty("transition"));
    window.addEventListener("resize", moveIndicator);
    document.fonts?.ready.then(moveIndicator);
}
