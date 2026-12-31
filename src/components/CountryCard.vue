<script setup lang="ts">
    import { type Country } from '@/types/interface'
    defineProps<{
        country: Country
    }>()
</script>

<template>
    <div class="country-card">
        <img :src="country.flags.svg" :alt="country.name">
        <div class="country-info">
            <h3>{{ country.name }}</h3>
            <p><strong>Population:</strong> {{ country.population.toLocaleString() }}</p>
            <p><strong>Region:</strong> {{ country.region }}</p>
            <p><strong>Capital:</strong> {{ country.capital || 'No capital' }}</p>
        </div>
    </div>
</template>

<style lang="scss" scoped>
    .country-card {
        background-color: var(--color-elements);
        width: 100%;
        height: 280px;
        box-shadow: 0 0 5px rgba(0, 0, 0, .1);
        border-radius: 4px;
        overflow: hidden;

        img {
            width: 100%;
            height: 140px;
            object-fit: cover;
        }

        .country-info {
            padding: 20px;

            h3 {
                margin-bottom: 20px;
            }

            p {
                margin-bottom: 5px;
            }
        }
    }

    @media (max-width: 375px) {
        .country-card {
            height: 300px;

            .country-info {
                padding: 20px;

                p {
                    margin-bottom: 8px;
                }
            }
        }
    }
</style>