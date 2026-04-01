<script>
    import Frame from "$lib/components/Frame.svelte";

    const sponsors = [
        { name: "GitHub", logo: "/assets/sponsors/github.svg", url: "https://github.com" },
        { name: "Vercel", logo: "/assets/sponsors/vercel.svg", url: "https://vercel.com" },
        { name: "MLH", logo: "/assets/sponsors/mlh-logo.png", url: "https://mlh.io" },
        { name: "Tacofino", logo: "/assets/sponsors/tacofino.svg", url: "https://tacofino.com" },
        { name: "Indomie", logo: "/assets/sponsors/indomie.png", url: "https://indomie.com" },
        { name: "CSSS", logo: "/assets/sponsors/csss.svg", url: "https://sfucsss.org/" },
        { name: "SSSS", logo: "/assets/sponsors/SSSS_Logo.png", url: "https://sfussss.org/" },
        { name: "IATSU", logo: "/assets/sponsors/IATSU_logo.png", url: "https://www.instagram.com/iatsuu/" },
        { name: "RedBull", logo: "/assets/sponsors/redbull-basement-logo.png", url: "https://www.redbull.com/ca-en/event-series/basement" },

    ];
</script>

<div
    class="relative xl:flex xl:flex-col xl:items-center"
    style="margin-top: 2rem; margin-bottom: 2rem;"
>
    <div class="xl:hidden w-full relative z-10 ml-2 flex items-center">
        <div class="transform origin-top md:origin-center w-full">
            <div class="relative w-full max-w-5xl mx-auto px-4 sm:px-8 pt-12 pb-12 z-10">
                <div class="w-full text-center absolute top-0 left-0">
                    <span
                        class="text-white font-bold font-handwriting"
                        style="font-size: 48px; line-height: normal;"
                    >
                        Our Sponsors
                    </span>
                </div>

                <div
                    class="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10 place-items-center"
                >
                    {#each sponsors as sponsor}
                        <a
                            href={sponsor.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="h-[218px] relative w-full max-w-[252px] block hover:opacity-90 transition-opacity"
                        >
                            <img
                                src={sponsor.logo}
                                alt={sponsor.name}
                                class="max-h-full max-w-full object-contain"
                            />
                        </a>
                    {/each}
                </div>
            </div>
        </div>
    </div>

    <div class="hidden xl:flex content-canvas" style="flex-direction: column; align-items: center;">
        <span
            class="text-white font-bold font-handwriting"
            style="font-size: 48px; line-height: normal;"
        >
            Our Sponsors
        </span>

        <div class="relative w-full flex items-center justify-center">
            <div class="relative w-[1400px] h-fit">
                <div
                    class="content-start flex flex-wrap gap-[40px] items-center justify-center relative w-full max-w-5xl mx-auto px-4 pt-24 pb-12 xl:py-20 z-10"
                >
                    {#each sponsors as sponsor}
                        <a
                            href={sponsor.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="h-[300px] relative shrink-0 w-[300px] block hover:opacity-90 transition-opacity"
                        >
                            <img src={sponsor.logo} alt={sponsor.name} />
                        </a>
                    {/each}
                </div>
            </div>
        </div>
    </div>
</div>

<style>
    .content-canvas {
        position: relative;
        width: 1400px;
        flex-shrink: 0;
    }

    .bg {
        background-size: 50px;
    }

    a {
        background-image: url("/assets/sponsors/background.png");
        background-size: 100% 100%;

        display: flex;
        align-items: center;
        justify-content: center;

        padding: 2rem;
    }

    img {
        margin: 2rem;
        max-height: 50%;
        width: auto;
    }
</style>
