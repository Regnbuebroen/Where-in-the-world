<script setup lang="ts">
    const emit = defineEmits(["search-country"])
    const keyword = ref('')

    watch(keyword, (newKeyword) => {
        emit("search-country", newKeyword)
    })
</script>

<template>
    <div class="search-box">
        <svg class="icon-search" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1783"
            width="200" height="200">
            <path
                d="M966.436571 903.606857L669.622857 606.793143c46.08-59.538286 70.948571-132.388571 70.948572-208.969143a340.845714 340.845714 0 0 0-100.425143-242.395429A340.333714 340.333714 0 0 0 397.750857 55.003429a340.845714 340.845714 0 0 0-242.395428 100.425142A340.114286 340.114286 0 0 0 54.857143 397.897143c0 91.574857 35.84 177.737143 100.498286 242.395428a340.114286 340.114286 0 0 0 242.395428 100.498286 340.114286 340.114286 0 0 0 208.749714-70.875428l296.813715 296.667428a9.508571 9.508571 0 0 0 6.582857 2.779429 9.435429 9.435429 0 0 0 6.656-2.779429l49.883428-49.737143a9.289143 9.289143 0 0 0 2.048-10.166857 9.362286 9.362286 0 0 0-2.048-2.998857z m-387.657142-324.754286A254.610286 254.610286 0 0 1 397.750857 653.897143a254.610286 254.610286 0 0 1-181.028571-74.971429A254.610286 254.610286 0 0 1 141.750857 397.897143c0-68.315429 26.624-132.681143 74.971429-181.028572A254.610286 254.610286 0 0 1 397.750857 141.897143c68.315429 0 132.681143 26.550857 181.028572 74.971428A254.610286 254.610286 0 0 1 653.750857 397.897143c0 68.388571-26.624 132.681143-74.971428 181.028571z"
                p-id="1784"></path>
        </svg>
        <input v-model="keyword" type="search" id="search" placeholder="Search for a country..."
            aria-label="Search for a country">
    </div>
</template>

<style lang="scss" scoped>
    .search-box {
        width: 380px;
        height: 40px;
        box-shadow: 0 0 5px rgba(0, 0, 0, .1);
        border-radius: 3px;
        display: flex;
        align-items: center;
        gap: 20px;
        background-color: var(--color-elements);
        padding: 20px;

        .icon-search {
            height: 15px;
            width: 15px;

            path {
                fill: var(--color-text);
            }
        }

        input {
            width: 320px;
            background-color: inherit;

            &::placeholder {
                font-weight: 600;
                color: var(--color-input);
            }

            &[type="search"]::-webkit-search-cancel-button {
                -webkit-appearance: none;
                appearance: none;
            }
        }
    }

    @media (max-width: 375px) {
        .search-box {
            width: 100%;
            height: 46px;
            margin-bottom: 36px;
            border-radius: 5px;
            padding-left: 30px;

            .icon-search {
                height: 18px;
                width: 18px;

                path {
                    opacity: .5;
                }
            }

           
            input::placeholder {
                font-size: 12px;
                font-weight: 300;
                opacity: .5;
            }
        }
    }
</style>