<script setup lang="ts">
    import { useThemeStore } from '@/stores/theme'

    const themeStore = useThemeStore()
</script>

<template>
    <!-- 头部 -->
    <header class="header">
        <div class="site-header w">
            <RouterLink to="/">
                <h2>Where in the world?</h2>
            </RouterLink>
            <!-- 主题切换按钮 -->
            <button type="button" class="theme-toggle" @click="themeStore.toggleTheme()">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon-mode">
                    <path
                        d="M160 136c0-30.62 4.51-61.61 16-88C99.57 81.27 48 159.32 48 248c0 119.29 96.71 216 216 216 88.68 0 166.73-51.57 200-128-26.39 11.49-57.38 16-88 16-119.29 0-216-96.71-216-216"
                        fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                        stroke-width="32px" />
                </svg>
                <span class="mode">{{ themeStore.theme === 'light' ? 'Dark Mode' : 'Light Mode' }}</span>
            </button>
        </div>
    </header>
</template>

<style lang="scss" scoped>

    // 头部
    .header {
        position: relative;
        z-index: 999;
        background-color: var(--color-header);
        box-shadow: 0 2px 8px rgba(0, 0, 0, .1);

        .site-header {
            height: 60px;
            display: flex;
            justify-content: space-between;
            align-items: center;

            .theme-toggle {
                display: flex;
                align-items: center;
                gap: 10px;
                background: transparent;
                cursor: pointer;

                .icon-mode {
                    width: 20px;
                    height: 20px;

                    path {
                        fill: var(--white);
                    }
                }

                .mode {
                    width: 80px;
                    text-align: center;
                    font-weight: 600;
                }
            }
        }
    }

    @media (max-width: 375px) {
        .header {
            .site-header {
                height: 80px;

                h2 {
                    font-size: 14px;
                }

                .theme-toggle {
                    .icon-mode {
                        width: 15px;
                        height: 15px;
                    }
                }
            }
        }
    }

</style>