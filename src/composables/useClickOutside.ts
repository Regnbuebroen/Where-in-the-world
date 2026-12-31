import { onMounted, onUnmounted, ref } from 'vue'

export function useClickOutside(callback: () => void) {
    const elementRef = ref<HTMLElement | null>(null)

    function handleClick(event: MouseEvent) {
        if (
            elementRef.value &&
            !elementRef.value.contains(event.target as Node)
        ) {
            callback()
        }
    }

    onMounted(() => {
        document.addEventListener('click', handleClick)
    })

    onUnmounted(() => {
        document.removeEventListener('click', handleClick)
    })

    return elementRef
}