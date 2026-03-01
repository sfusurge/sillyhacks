<script>
    import Frame from "$lib/components/Frame.svelte";
    import About from "$lib/components/About.svelte";
    import Workshops from "$lib/components/Workshops.svelte";
    import DateCard from "$lib/components/DateCard.svelte";
    import CircleCard from "$lib/components/CircleCard.svelte";
    import StickerBar from "$lib/components/StickerBar.svelte";
</script>

<div class="min-h-screen bg-cover bg-center bg-no-repeat relative overflow-hidden" style="background-image: url('/assets/bg.png');">
    <div class="relative top-8 left-8 w-66 h-auto z-20 flex flex-col items-start">
        <img src="/assets/sillyhacks_logo.svg" alt="SillyHacks logo" />
        <div class="flex flex-row gap-2">
            <img src="/assets/surgelogo.svg" alt="SFU Surge logo" class="h-auto" />
            <div class="text-white text-sm font-normal font-geist text-nowrap">
                SFU Surge
            </div>
        </div>
    </div>

    <Frame />

    <div class="max-w-6xl mt-4 md:mt-15 lg:mt-28 relative z-10 ml-2 md:ml-8 mr-15 md:mr-0 lg:mr-0 -mb-45 md:mb-0 lg:mb-0">
        <div class="transform origin-top md:origin-center scale-[0.70] md:scale-[0.85] lg:scale-[0.95] mt-46 md:mt-0 lg:mt-32">
            <div class="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:min-h-[460px] gap-8 lg:gap-x-70 md:gap-x-12 pl-0 md:pl-6 lg:pl-12 lg:mb-8">
                
                <div class="w-full md:col-start-1 md:row-start-1 lg:col-auto lg:row-auto -mt-16 md:mt-0 lg:mt-0">
                    <About />
                </div>

                <div class="w-full md:col-start-2 md:row-start-1 mt-36 lg:mt-0 md:mt-24 lg:col-auto lg:row-auto ">
                    <Workshops />
                </div>

                <div class="w-full md:col-start-1 md:row-start-2 lg:col-start-2 lg:row-start-2 mt-36 md:mt-4 lg:-mt-16">
                    <DateCard />
                </div>
                
                <div class="w-full flex justify-center md:col-start-2 md:row-start-2 lg:col-start-3 lg:row-start-1 mt-24 md:mt-0 lg:mt-32">
                    <div class="w-full max-w-[320px]">
                        <CircleCard />
                    </div>
                </div>
            </div>
        </div>

        <div class="absolute left-[1274px] top-[78px] w-[335px] h-[331px] mix-blend-color-dodge opacity-40 z-30 pointer-events-none">
            <div class="w-full h-full flex items-center justify-center">
                <div style="transform: rotate(-48.07deg);">
                    <img src="/assets/stormyblush.png" alt="" class="w-[210px] h-[262px] opacity-27 object-cover" />
                </div>
            </div>
        </div>
        
        <div class="absolute left-[1066px] top-[625px] w-[291px] h-[343px] mix-blend-color-dodge opacity-50 z-30 pointer-events-none">
            <div class="w-full h-full flex items-center justify-center">
                <div style="transform: rotate(8.64deg);">
                    <img src="/assets/stormyweird.png" alt="" class="w-[248px] h-[309px] opacity-50 object-cover" />
                </div>
            </div>
        </div>

        <div class="absolute left-[305px] top-[680px] w-[338px] h-[373px] mix-blend-color-dodge opacity-20 z-30 pointer-events-none">
            <div class="w-full h-full flex items-center justify-center">
                <div style="transform: rotate(20.85deg);">
                    <img src="/assets/stormymog.png" alt="" class="w-[245px] h-[306px] opacity-13 object-cover" />
                </div>
            </div>
        </div>

        <StickerBar/>

    </div>
</div>
