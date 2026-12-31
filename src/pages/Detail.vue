<script setup lang="ts">
    import countries from '@/assets/data/data.json'

    const route = useRoute()
    const countryCode = computed(() => route.params.code)
    const currentCountry = computed(() => countries.find(country => country.alpha3Code === countryCode.value))
    const borderCountries = computed(() => currentCountry.value?.borders?.map(code => countries.find(country => country.alpha3Code === code)))
    const router = useRouter()
    const goBack = () => {
        history.state.back ? router.back() : router.push("/")
    }

</script>

<template>
    <!-- 主体 -->
    <div class="detail-page">
        <main class="country-page w">
            <!-- 返回按钮 -->
            <button class="back-btn" type="button" @click="goBack">
                <svg class="icon-arrow-back" aria-hidden="true" viewBox="0 0 1024 1024" version="1.1"
                    xmlns="http://www.w3.org/2000/svg" p-id="13173" width="200" height="200">
                    <path
                        d="M853.333333 469.333333H273.066667l183.466666-183.466666c17.066667-17.066667 17.066667-42.666667 4.266667-59.733334s-42.666667-17.066667-59.733333-4.266666l-4.266667 4.266666-256 256c-4.266667 4.266667-4.266667 8.533333-8.533333 8.533334-4.266667 8.533333-4.266667 21.333333 0 34.133333 0 4.266667 4.266667 8.533333 8.533333 8.533333l256 256c17.066667 17.066667 42.666667 12.8 59.733333-4.266666 12.8-17.066667 12.8-42.666667 0-55.466667L273.066667 554.666667H853.333333c25.6 0 42.666667-17.066667 42.666667-42.666667s-21.333333-42.666667-42.666667-42.666667z"
                        p-id="13174"></path>
                </svg>
                <span>Back</span>
            </button>
            <!-- 国家详情主体 -->
            <section v-if="currentCountry" class="country-detail">
                <!-- 国旗 -->
                <div class="country-flag">
                    <img :src="currentCountry.flags.svg" :alt="currentCountry.name">
                </div>

                <!-- 信息区 -->
                <div class="country-content">
                    <h2>{{ currentCountry.name }}</h2>
                    <div class="country-meta">
                        <div class="country-meta-col">
                            <p><strong>Native Name:</strong> {{ currentCountry.nativeName }}</p>
                            <p><strong>Population:</strong> {{ currentCountry.population.toLocaleString() }}</p>
                            <p><strong>Region:</strong> {{ currentCountry.region }}</p>
                            <p><strong>Sub Region:</strong> {{ currentCountry.subregion }}</p>
                            <p v-if="currentCountry?.capital"><strong>Capital:</strong> {{ currentCountry.capital }}</p>
                        </div>
                        <div class="country-meta-col">
                            <p><strong>Top Level Domain:</strong> {{ currentCountry.topLevelDomain.join(", ") }}</p>
                            <p v-if="currentCountry.currencies?.length"><strong>Currencies:</strong> {{
                                currentCountry.currencies.map(country => country.name).join(", ")}}</p>
                            <p v-if="currentCountry.languages?.length"><strong>Languages:</strong> {{
                                currentCountry.languages.map(language => language.name).join(", ")}}</p>
                        </div>
                    </div>
                    <div v-if="borderCountries?.length" class="country-border">
                        <span class="country-border-label"><strong>Border Countries:</strong></span>
                        <div class="country-border-list">
                            <RouterLink v-for="borderCountry in borderCountries" :key="borderCountry?.alpha3Code"
                                :to="`/country/${borderCountry?.alpha3Code}`" class="border-tag" type="button">
                                {{ borderCountry?.name }}
                            </RouterLink>
                        </div>
                    </div>
                </div>
            </section>

        </main>
    </div>
</template>

<style lang="scss" scoped>
    .detail-page {
        min-height: calc(100vh - 60px);
        background-color: var(--color-detail-background);
        overflow: hidden;

        // 单个国家细节主体
        .country-page {

            // 返回按钮
            .back-btn {
                display: flex;
                justify-content: center;
                align-items: center;
                gap: 8px;
                width: 120px;
                height: 32px;
                box-shadow: 0 0 5px rgba(0, 0, 0, .3);
                border-radius: 5px;
                background-color: var(--color-elements);
                margin-top: 60px;
                cursor: pointer;
                transition: all .1s;

                &:hover,
                &:active {
                    transform: translateY(2px);
                    box-shadow: 0 0 2px rgba(0, 0, 0, .3);
                }


                .icon-arrow-back {
                    width: 16px;
                    height: 16px;
                    line-height: 32px;

                    path {
                        fill: var(--color-text);
                    }
                }
            }

            // 国家细节
            .country-detail {
                display: grid;
                grid-template-columns: 560px 1fr;
                align-items: center;
                gap: 120px;
                margin-top: 80px;
                font-size: 16px;

                .country-flag {
                    width: 100%;
                    aspect-ratio: 1.4 / 1;

                    img {
                        display: block;
                        width: 100%;
                        height: 100%;
                        object-fit: fill;
                    }
                }

                .country-content {
                    color: var(--color-text);

                    h2 {
                        margin-bottom: 20px;
                    }

                    .country-meta {
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        margin-bottom: 60px;

                        .country-meta-col {
                            display: flex;
                            flex-direction: column;
                            gap: 10px;
                        }
                    }

                    .country-border {
                        display: flex;
                        gap: 20px;

                        .country-border-label {
                            flex-shrink: 0;
                        }

                        .country-border-list {
                            display: flex;
                            flex-wrap: wrap;
                            gap: 10px;

                            .border-tag {
                                display: inline-flex;
                                align-items: center;
                                justify-content: center;
                                padding: 6px 24px;
                                min-width: 100px;
                                height: 30px;
                                background-color: var(--color-elements);
                                box-shadow: 0 0 5px rgba(0, 0, 0, .3);
                                border-radius: 3px;
                                cursor: pointer;
                                transition: all .1s;

                                &:hover,
                                &:active {
                                    transform: translateY(2px);
                                    box-shadow: 0 0 2px rgba(0, 0, 0, .3);
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    @media (max-width: 375px) {
        .detail-page {
            .country-page {
                .back-btn {
                    width: 100px;
                    margin-top: 40px;
                }

                .country-detail {
                    grid-template-columns: 1fr;
                    gap: 60px;
                    margin-top: 60px;

                    .country-content {
                        .country-meta {
                            grid-template-columns: 1fr;
                            gap: 50px;
                            font-size: 14px;
                            margin-bottom: 50px;

                            .country-meta-col {
                                gap: 15px;
                            }
                        }
                        .country-border {
                            flex-direction: column;
                            margin-bottom: 30px;
                            font-size: 12px;
                        }
                    }
                }
            }
        }
    }
</style>