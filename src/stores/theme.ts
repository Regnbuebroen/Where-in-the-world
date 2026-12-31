type Theme = "light" | "dark"

export const useThemeStore = defineStore("theme", {
    state: () => ({
        theme: (localStorage.getItem("theme") === "dark" ? "dark" : "light") as Theme
    }),
    actions: {
        toggleTheme() {
            this.theme = this.theme === "light" ? "dark" : "light"

            localStorage.setItem("theme", this.theme)

            document.documentElement.setAttribute("data-theme", this.theme)
        }
    }
})