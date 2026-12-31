<script setup lang="ts">
    import { useClickOutside } from '@/composables/useClickOutside'

    const regions = ["Africa", "America", "Asia", "Europe", "Oceania"]
    const show = ref(false)
    const selectedRegion = ref('')

    const selectBox = useClickOutside(() => {
        show.value = false
    })

    const emit = defineEmits(["select-region"])

    watch(selectedRegion, (newSelectedRegion) => {
        emit("select-region", newSelectedRegion)
    })

</script>

<template>
    <div ref="selectBox" class="select-box">
        <button @click="show = !show" type="button" class="select-trigger">
            <span>{{ selectedRegion || "Filter by Region" }}</span>
            <svg class="icon-arrow-select" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
                p-id="5467" width="200" height="200">
                <path
                    d="M472.064 751.552 72.832 352.32c-22.08-22.08-22.08-57.792 0-79.872 22.016-22.016 57.792-22.08 79.872 0L512 631.744l359.296-359.296c22.016-22.016 57.792-22.08 79.872 0 22.08 22.08 22.016 57.792 0 79.872l-399.232 399.232C529.856 773.568 494.144 773.568 472.064 751.552z"
                    fill="#272636" p-id="5468"></path>
            </svg>
        </button>
        <ul v-if="show" class="select-menu">
            <li @click="selectedRegion = ''; show = false" :class="{ active: !selectedRegion }">Filter by Region</li>
            <li v-for="region in regions" :key="region" @click="selectedRegion = region; show = false"
                :class="{ active: selectedRegion === region }">{{ region }}</li>
        </ul>
    </div>
</template>

<style lang="scss" scoped>
    .select-box {
        position: relative;
        width: 160px;
        font-weight: 600;

        .select-trigger {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            height: 40px;
            padding: 10px;
            box-shadow: 0 0 5px rgba(0, 0, 0, .1);
            border-radius: 3px;
            background-color: var(--color-elements);

            .icon-arrow-select {
                width: 10px;
                height: 10px;

                path {
                    fill: var(--color-text);
                }
            }
        }

        .select-menu {
            position: absolute;
            top: 45px;
            left: 0;
            padding: 10px 0;
            width: 100%;
            background-color: var(--color-elements);
            color: var(--color-text);
            box-shadow: 0 0 5px rgba(0, 0, 0, .1);
            border-radius: 3px;
            overflow: hidden;

            li {
                padding-left: 20px;
                height: 30px;
                line-height: 30px;

                &:hover,
                &.active {
                    background-color: var(--color-text);
                    color: var(--color-elements);
                }
            }

            &:has(li:hover) li.active:not(:hover) {
                background-color: inherit;
                color: inherit;
            }
        }
    }

    @media (max-width: 375px) {
        .select-box {
            align-self: self-start;
            width: 200px;
            font-size: 12px;

            .select-trigger {
                padding: 10px 20px;
                height: 46px;

                .icon-arrow-select {
                    width: 8px;
                    height: 8px;
                }
            }

            .select-menu {
                top: 51px;
            }
        }
    }
</style>