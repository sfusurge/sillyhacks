<script>
    import Frame from "$lib/components/Frame.svelte";
    import About from "$lib/components/About.svelte";
    import Workshops from "$lib/components/Workshops.svelte";
    import DateCard from "$lib/components/DateCard.svelte";
    import CircleCard from "$lib/components/CircleCard.svelte";
    import StickerBar from "$lib/components/StickerBar.svelte";
</script>

<div class="min-h-screen xl:h-screen overflow-x-hidden xl:overflow-hidden bg-cover bg-center bg-no-repeat relative xl:flex xl:flex-col xl:items-center" style="background-image: url('/assets/bg.png');">
    <img src="/assets/DescriptionLeft.png" alt="Description left" class="fixed bottom-10 left-8 w-[215px] h-[45px] pointer-events-none select-none opacity-30" />
    <img src="/assets/ContactInfo.png" alt="Contact Info" class="fixed bottom-10 right-8 w-[116px] h-[62px] pointer-events-none select-none opacity-70" />
    <Frame />

    <div class="xl:hidden relative top-8 left-8 w-66 h-auto z-20 flex flex-col items-start">
        <img src="/assets/sillyhacks_logo.webp" alt="SillyHacks logo" />
        <div class="flex flex-row gap-2">
            <img src="/assets/surgelogo.svg" alt="SFU Surge logo" class="h-auto" />
            <div class="text-white text-sm font-normal font-geist text-nowrap">
                SFU Surge
            </div>
        </div>
    </div>

    <div class="xl:hidden w-full max-w-6xl mt-4 md:mt-15 lg:mt-8 relative z-10 ml-2 md:ml-8 lg:mx-auto lg:px-12 mr-15 md:mr-0 lg:mr-auto -mb-45 md:mb-0 lg:mb-0 overflow-hidden">
        <div class="transform origin-top md:origin-center scale-[0.70] md:scale-[0.85] lg:scale-100 mt-46 md:mt-0 lg:mt-0">
            <div class="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 md:min-h-[460px] gap-8 lg:gap-8 md:gap-x-12 pl-0 md:pl-6 lg:pl-0 lg:mb-8">

                <div class="w-full md:col-start-1 md:row-start-1 lg:col-auto lg:row-auto -mt-16 md:mt-0 lg:mt-0">
                    <About />
                </div>

                <div class="w-full md:col-start-2 md:row-start-1 mt-36 lg:mt-0 md:mt-24 lg:col-auto lg:row-auto">
                    <Workshops />
                </div>

                <div class="w-full md:col-start-1 md:row-start-2 lg:col-start-1 lg:row-start-2 mt-36 md:mt-4 lg:mt-4">
                    <DateCard />
                </div>

                <div class="w-full flex justify-center md:col-start-2 md:row-start-2 lg:col-start-2 lg:row-start-2 mt-24 md:mt-0 lg:mt-4">
                    <div class="w-full max-w-[320px]">
                        <CircleCard />
                    </div>
                </div>
            </div>
        </div>

        <div class="absolute left-[1274px] top-[78px] w-[335px] h-[331px] mix-blend-color-dodge opacity-40 z-30 pointer-events-none">
            <div class="w-full h-full flex items-center justify-center">
                <div style="transform: rotate(-48.07deg);">
                    <img src="/assets/stormyblush.webp" alt="" class="w-[210px] h-[262px] opacity-27 object-cover" />
                </div>
            </div>
        </div>

        <div class="absolute left-[1066px] top-[625px] w-[291px] h-[343px] mix-blend-color-dodge opacity-50 z-30 pointer-events-none">
            <div class="w-full h-full flex items-center justify-center">
                <div style="transform: rotate(8.64deg);">
                    <img src="/assets/stormyweird.webp" alt="" class="w-[248px] h-[309px] opacity-50 object-cover" />
                </div>
            </div>
        </div>

        <div class="absolute left-[305px] top-[680px] w-[338px] h-[373px] mix-blend-color-dodge opacity-20 z-30 pointer-events-none">
            <div class="w-full h-full flex items-center justify-center">
                <div style="transform: rotate(20.85deg);">
                    <img src="/assets/stormymog.webp" alt="" class="w-[245px] h-[306px] opacity-13 object-cover" />
                </div>
            </div>
        </div>

        <StickerBar/>

    </div>

    <div class="hidden xl:block content-canvas">
        <div class="absolute top-6 left-8 w-60 h-auto z-20 flex flex-col items-start">
            <img src="/assets/sillyhacks_logo.webp" alt="SillyHacks logo" />
            <div class="flex flex-row gap-2">
                <img src="/assets/surgelogo.svg" alt="SFU Surge logo" class="h-auto" />
                <div class="text-white text-sm font-normal font-geist">
                    SFU Surge
                </div>
            </div>
        </div>

        <div class="relative w-full h-screen flex items-center justify-center">

            <div class="relative w-[1400px] h-[600px]" style="margin-top: -160px;">

                <div class="absolute left-[1274px] w-[335px] h-[331px] mix-blend-color-dodge pointer-events-none opacity-40 z-0">
                    <div class="w-full h-full flex items-center justify-center">
                        <div style="transform: rotate(-48.07deg);">
                            <img src="/assets/stormyblush.webp" alt="" class="w-[210px] h-[262px] opacity-27 object-cover" />
                        </div>
                    </div>
                </div>

                <div class="absolute z-10" style="left: 113px; top: 150px;">
                    <About />
                </div>

                <div class="absolute z-10" style="left: 593px; top: 110px;">
                    <Workshops />
                </div>

                <div class="absolute z-10" style="left: 636px; top: 415px;">
                    <DateCard />
                </div>

                <div class="absolute z-10" style="left: 1066px; top: 195px;">
                    <CircleCard />
                </div>

                <div class="absolute z-10" style="left: 1230px; top: 203px;">
                    <div class="w-[77px] h-[48px] flex items-center justify-center">
                        <div style="transform: rotate(-13.85deg);">
                            <img src="/assets/blueribbonthick.webp" alt="" class="w-[71px] h-[32px]" />
                        </div>
                    </div>
                </div>

                <div class="absolute left-[794px] top-[107px] w-[80px] h-[80px] z-10">
                    <img src="/assets/starpin.webp" alt="" class="w-full h-full" />
                </div>

                <div class="absolute left-[1066px] top-[455px] w-[291px] h-[343px] mix-blend-color-dodge pointer-events-none opacity-50 z-0">
                    <div class="w-full h-full flex items-center justify-center">
                        <div style="transform: rotate(8.64deg);">
                            <img src="/assets/stormyweird.webp" alt="" class="w-[248px] h-[309px] opacity-50 object-cover" />
                        </div>
                    </div>
                </div>

                <div class="absolute left-[305px] top-[460px] w-[338px] h-[373px] mix-blend-color-dodge pointer-events-none opacity-20 z-0">
                    <div class="w-full h-full flex items-center justify-center">
                        <div style="transform: rotate(20.85deg);">
                            <img src="/assets/stormymog.webp" alt="" class="w-[245px] h-[306px] opacity-13 object-cover" />
                        </div>
                    </div>
                </div>

            </div>

            <StickerBar/>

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
</style>