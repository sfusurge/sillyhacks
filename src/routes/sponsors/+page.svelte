<script>
    import StickerBar from '$lib/components/StickerBar.svelte';
    import Frame from '$lib/components/Frame.svelte';


    const sponsors = [
        { name: 'GitHub', logo: '/assets/sponsors/github.svg', url: 'https://github.com' },
        { name: 'Vercel', logo: '/assets/sponsors/vercel.svg', url: 'https://vercel.com' },
        { name: 'MLH', logo: '/assets/sponsors/mlh-logo.png', url: 'https://mlh.io' },
        { name: 'Tacofino', logo: '/assets/sponsors/tacofino.svg', url: 'https://tacofino.com' },
        { name: 'Indomie', logo: '/assets/sponsors/indomie.png', url: 'https://indomie.com' }
    ];
</script>

<div
        class="min-h-screen overflow-x-auto bg overflow-y-hidden xl:overflow-hidden bg-center bg-repeat relative xl:flex xl:flex-col xl:items-center"
        style="background-image: url('/assets/bg noise.jpg');"
>
    <img
            src="/assets/DescriptionLeft.png"
            alt=""
            class="fixed bottom-10 left-8 xl:w-[215px] xl:h-[45px] md:w-[215px] md:h-[45px] w-[172px] h-[36px] pointer-events-none select-none opacity-30"
    />
    <img
            src="/assets/ContactInfo.png"
            alt=""
            class="fixed bottom-10 right-8 xl:w-[116px] xl:h-[62px] md:w-[116px] md:h-[62px] w-[93px] h-[50px] pointer-events-none select-none opacity-70"
    />

    <div class="xl:hidden relative top-8 left-8 w-66 h-auto z-20 flex flex-col items-start lg:scale-100 md:scale-90 scale-85">
        <img src="/assets/sillyhacks_logo.webp" alt="SillyHacks logo" />
        <div class="flex flex-row gap-2">
            <img src="/assets/surgelogo.svg" alt="SFU Surge logo" class="h-auto" />
            <div class="text-white text-sm font-normal font-geist text-nowrap">
                SFU Surge
            </div>
        </div>
    </div>

    <Frame />
    <StickerBar />

    <div class="xl:hidden w-full max-w-6xl mt-4 md:mt-15 lg:mt-8 relative z-10 ml-2 md:ml-8 lg:mx-auto lg:px-12 mr-15 md:mr-0 lg:mr-auto overflow-x-hidden min-h-[calc(100vh-100px)] flex items-center">
        <div class="transform origin-top md:origin-center scale-[0.70] md:scale-[0.85] lg:scale-100 mt-28 md:mt-0 lg:mt-0 w-full">
            <div class="relative w-full max-w-5xl mx-auto px-4 sm:px-8 pt-12 pb-12 z-10">
                <div class="w-full text-center absolute top-0 left-0">
                    <span class="text-white font-bold font-handwriting" style="font-size: 16px; line-height: normal;">
                        Our Sponsors
                    </span>
                </div>

                <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10 place-items-center">
                    {#each sponsors as sponsor}
                        <a
                                href={sponsor.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                class="h-[218px] relative w-full max-w-[252px] block hover:opacity-90 transition-opacity"
                        >
                            <img
                                    src="/assets/sponsors/background.png"
                                    alt=""
                                    class="absolute inset-0 size-full object-fill pointer-events-none"
                            />
                            <div class="absolute inset-0 flex items-center justify-center pb-12 pt-10 px-12">
                                <img
                                        src={sponsor.logo}
                                        alt={sponsor.name}
                                        class="max-h-full max-w-full object-contain"
                                />
                            </div>
                        </a>
                    {/each}
                </div>
            </div>
        </div>
    </div>

    <div class="hidden xl:block content-canvas">
        <div class="absolute top-6 left-8 w-60 h-auto z-20 flex flex-col items-start lg:scale-100 md:scale-90 scale-85">
            <img src="/assets/sillyhacks_logo.webp" alt="SillyHacks logo" />
            <div class="flex flex-row gap-2">
                <img src="/assets/surgelogo.svg" alt="SFU Surge logo" class="h-auto" />
                <div class="text-white text-sm font-normal font-geist">
                    SFU Surge
                </div>
            </div>
        </div>

        <div class="w-full text-center absolute top-15 z-20 pointer-events-none">
            <span class="text-white font-bold font-handwriting" style="font-size: 16px; line-height: normal;">
                Our Sponsors
            </span>
        </div>

        <div class="relative w-full h-screen flex items-center justify-center">
            <div class="relative w-[1400px] h-fit">
                <div class="content-start flex flex-wrap gap-[40px] items-center justify-center relative w-full max-w-5xl mx-auto px-8 pt-24 pb-12 xl:py-20 z-10">

                    {#each sponsors as sponsor}
                        <a
                                href={sponsor.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                class="h-[218px] relative shrink-0 w-[252px] block hover:opacity-90 transition-opacity"
                        >
                            <img
                                    src="/assets/sponsors/background.png"
                                    alt=""
                                    class="absolute inset-0 size-full object-fill pointer-events-none"
                            />
                            <div class="absolute inset-0 flex items-center justify-center pb-12 pt-10 px-12">
                                <img
                                        src={sponsor.logo}
                                        alt={sponsor.name}
                                        class="max-h-full max-w-full object-contain"
                                />
                            </div>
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
        min-height: 100vh;
        flex-shrink: 0;
    }

    .bg {
        background-size: 50px;
    }
</style>