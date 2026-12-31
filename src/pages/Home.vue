<script setup lang="ts">
    import countries from '@/assets/data/data.json'
    // console.log(countries.map(country => (country.topLevelDomain ? country.topLevelDomain?.length>1: 0)))

    const searchText = ref('')
    const viewSearchCountry = (keyword: string): void => { searchText.value = keyword }
    const filteredCountries = computed(() =>
        countries.filter((country) => {
            return (!searchText.value || country.name.toLowerCase().includes(searchText.value.toLowerCase())) &&
                (!selectedRegionName.value || country.region === (selectedRegionName.value !== "America" ? selectedRegionName.value : "Americas"))
        }
        ))

    const selectedRegionName = ref('')
    const viewSelectedRegion = (selectedRegion: string): void => { selectedRegionName.value = selectedRegion }
</script>

<template>
    <!-- 主体 -->
    <div class="home-page">
        <main class="main w">
            <!-- 搜索和筛选 -->
            <div class="toolbar">
                <!-- 搜索 -->
                <SearchBox @search-country="viewSearchCountry" />
                <!-- 筛选 -->
                <SelectBox @select-region="viewSelectedRegion" />
            </div>

            <!-- 国家展示 -->
            <div class="country">
                <RouterLink v-for="country in filteredCountries" :key="country.name"
                    :to="`/country/${country.alpha3Code}`">
                    <CountryCard :country="country" />
                </RouterLink>
            </div>


        </main>
    </div>
</template>

<style lang="scss" scoped>

    // 主体
    .home-page {
        min-height: calc(100vh - 60px);
        background-color: var(--color-home-background);
        overflow: hidden;

        .main {
            margin-bottom: 40px;

            // 搜索和筛选
            .toolbar {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 40px 0;
            }

            // 国家展示
            .country {
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                row-gap: 60px;
                column-gap: 100px;
            }
        }
    }

    @media (max-width: 375px) {
        .home-page {
            .main {
                .toolbar {
                    flex-direction: column;
                    padding: 24px 0 28px;
                }

                .country {
                    grid-template-columns: 1fr;
                    gap: 30px;
                    padding: 0 40px;
                }
            }
        }
    }


</style>