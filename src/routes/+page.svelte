<script>
    import Frame from "$lib/components/Frame.svelte";
    import About from "$lib/components/About.svelte";
    import Workshops from "$lib/components/Workshops.svelte";
    import DateCard from "$lib/components/DateCard.svelte";
    import CircleCard from "$lib/components/CircleCard.svelte";
    import StickerBar from "$lib/components/StickerBar.svelte";
</script>

<div class="min-h-screen bg-cover bg-center bg-no-repeat relative overflow-hidden" style="background-image: url('/assets/bg.png');">
    <div class="absolute top-6 left-8 w-60 h-auto z-20 flex flex-col items-start">
        <img src="/assets/sillyhacks_logo.svg" alt="SillyHacks logo" />
        <div class="flex flex-row gap-2">
            <img src="/assets/surgelogo.svg" alt="SFU Surge logo" class="h-auto" />
            <div class="text-white text-sm font-normal font-geist">
                SFU Surge
            </div>
        </div>
    </div>

    <Frame />

    <div class="relative w-full min-h-screen flex items-center justify-center">
        <div class="absolute left-[1274px] top-[78px] w-[335px] h-[331px] mix-blend-color-dodge pointer-events-none opacity-40 z-0">
            <div class="w-full h-full flex items-center justify-center">
                <div style="transform: rotate(-48.07deg);">
                    <img src="/assets/stormyblush.png" alt="" class="w-[210px] h-[262px] opacity-27 object-cover" />
                </div>
            </div>
        </div>
        
        <div class="absolute z-10" style="left: 113px; top: 115px;">
            <About />
        </div>
        
        <div class="absolute z-10" style="left: 593px; top: 76px;">
            <Workshops />
        </div>
        
        <div class="absolute z-10" style="left: 636px; top: 381px;">
            <DateCard />
        </div>
        
        <div class="absolute z-10" style="left: 1066px; top: 263px;">
            <CircleCard />
        </div>

        <div class="absolute z-10" style="left: 1230px; top: 271px;">
            <div class="w-[77px] h-[48px] flex items-center justify-center">
                <div style="transform: rotate(-13.85deg);">
                    <img src="/assets/blueribbonthick.svg" alt="" class="w-[71px] h-[32px]" />
                </div>
            </div>
        </div>

        <div class="absolute left-[794px] top-[75px] w-[80px] h-[80px] z-10">
            <img src="/assets/starpin.svg" alt="" class="w-full h-full" />
        </div>

        <div class="absolute left-[1066px] top-[625px] w-[291px] h-[343px] mix-blend-color-dodge pointer-events-none opacity-50 z-0">
            <div class="w-full h-full flex items-center justify-center">
                <div style="transform: rotate(8.64deg);">
                    <img src="/assets/stormyweird.png" alt="" class="w-[248px] h-[309px] opacity-50 object-cover" />
                </div>
            </div>
        </div>

        <div class="absolute left-[305px] top-[680px] w-[338px] h-[373px] mix-blend-color-dodge pointer-events-none opacity-20 z-0">
            <div class="w-full h-full flex items-center justify-center">
                <div style="transform: rotate(20.85deg);">
                    <img src="/assets/stormymog.png" alt="" class="w-[245px] h-[306px] opacity-13 object-cover" />
                </div>
            </div>
        </div>

        <StickerBar/>

    </div>

</div>
