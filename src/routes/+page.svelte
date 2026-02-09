<script>
    import Frame from "$lib/components/Frame.svelte";
    import About from "$lib/components/About.svelte";
    import Workshops from "$lib/components/Workshops.svelte";
    import DateCard from "$lib/components/DateCard.svelte";
    import CircleCard from "$lib/components/CircleCard.svelte";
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

    <!-- Cards container with absolute positioning for organic layout -->
    <div class="relative w-full min-h-screen py-20">
        <div class="absolute left-[1274px] top-[78px] w-[335px] h-[331px] mix-blend-color-dodge pointer-events-none opacity-40 z-0">
            <div class="w-full h-full flex items-center justify-center">
                <div style="transform: rotate(-48.07deg);">
                    <img src="/assets/stormyblush.png" alt="" class="w-[210px] h-[262px] opacity-27 object-cover" />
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
        
        <div class="absolute left-[1066px] top-[625px] w-[291px] h-[343px] mix-blend-color-dodge pointer-events-none opacity-50 z-0">
            <div class="w-full h-full flex items-center justify-center">
                <div style="transform: rotate(8.64deg);">
                    <img src="/assets/stormyweird.png" alt="" class="w-[248px] h-[309px] opacity-50 object-cover" />
                </div>
            </div>
        </div>
        
        <!-- About Card - Left -->
        <div class="absolute z-10" style="left: 113px; top: 115px;">
            <About />
        </div>
        
        <!-- Workshops Card - Center-right top -->
        <div class="absolute z-10" style="left: 593px; top: 76px;">
            <Workshops />
        </div>
        
        <!-- Date Card - Center bottom -->
        <div class="absolute z-10" style="left: 636px; top: 381px;">
            <DateCard />
        </div>
        
        <!-- Circle Card - Right -->
        <div class="absolute z-10" style="left: 1066px; top: 263px;">
            <CircleCard />
        </div>
        
        <!-- Decorative rectangles -->
        <div class="absolute z-10" style="left: 239px; top: 100px;">
            <div class="w-[99px] h-[72px] flex items-center justify-center">
                <div style="transform: rotate(-27.55deg);">
                    <img src="/assets/ribbon.svg" alt="" class="w-[95px] h-[32px]" />
                </div>
            </div>
        </div>
        
        <div class="absolute z-10" style="left: 311px; top: 513px;">
            <div class="w-[100px] h-[62px] flex items-center justify-center">
                <div style="transform: rotate(19.66deg);">
                    <img src="/assets/ribbon.svg" alt="" class="w-[95px] h-[32px]" />
                </div>
            </div>
        </div>
        
        <div class="absolute z-10" style="left: 1230px; top: 271px;">
            <div class="w-[77px] h-[48px] flex items-center justify-center">
                <div style="transform: rotate(-13.85deg);">
                    <img src="/assets/blueribbonthick.svg" alt="" class="w-[71px] h-[32px]" />
                </div>
            </div>
        </div>
        
        <!-- Decorative characters/elements -->
        <div class="absolute left-[794px] top-[75px] w-[80px] h-[80px] z-10">
            <img src="/assets/starpin.svg" alt="" class="w-full h-full" />
        </div>
        
        <div class="absolute left-[116px] top-[499px] z-10">
            <div class="w-[78px] h-[70px] flex items-center justify-center">
                <div style="transform: rotate(22.96deg);">
                    <img src="/assets/sparkyoval.svg" alt="" class="w-[64px] h-[49px]" />
                </div>
            </div>
        </div>
        
        <div class="absolute left-[788px] top-[386px] z-10">
            <div class="w-[69px] h-[56px] flex items-center justify-center">
                <div style="transform: rotate(-6.47deg);">
                    <img src="/assets/sparkyoval.svg" alt="" class="w-[64px] h-[49px]" />
                </div>
            </div>
        </div>
    </div>

</div>
