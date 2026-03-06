<script>
    import CorkBoard from '$lib/components/CorkBoard.svelte';
    import CorkBoardMobile from '$lib/components/CorkBoardMobile.svelte';
    import Frame from '$lib/components/Frame.svelte';
    import StickerBar from '$lib/components/StickerBar.svelte';

    let innerWidth = 0;
    let innerHeight = 0;

    $: isMobile = innerWidth < 500;
</script>

<svelte:window bind:innerWidth bind:innerHeight />

<div
    class="min-h-screen overflow-x-auto bg overflow-y-hidden xl:overflow-hidden bg-center bg-repeat relative xl:flex xl:flex-col xl:items-center"
    style="background-image: url('/assets/bg noise.jpg');"
>
    <img
        src="/assets/DescriptionLeft.png"
        alt="Description left"
        class="fixed bottom-10 left-8 xl:w-[215px] xl:h-[45px] md:w-[215px] md:h-[45px] w-[172px] h-[36px] pointer-events-none select-none opacity-30"
    />
    <img
        src="/assets/ContactInfo.png"
        alt="Contact Info"
        class="fixed bottom-10 right-8 xl:w-[116px] xl:h-[62px] md:w-[116px] md:h-[62px] w-[93px] h-[50px] pointer-events-none select-none opacity-70"
    />

    <div
        class="xl:hidden relative top-8 left-8 w-66 h-auto z-20 flex flex-col items-start lg:scale-100 md:scale-90 scale-85"
    >
        <img src="/assets/sillyhacks_logo.webp" alt="SillyHacks logo" />
        <div class="flex flex-row gap-2">
            <img
                src="/assets/surgelogo.svg"
                alt="SFU Surge logo"
                class="h-auto"
            />
            <div class="text-white text-sm font-normal font-geist text-nowrap">
                SFU Surge
            </div>
        </div>
    </div>
    <Frame />
    <div
        class="xl:hidden w-full max-w-6xl mt-4 md:mt-15 lg:mt-8 relative z-10 ml-2 md:ml-8 lg:mx-auto lg:px-12 mr-15 md:mr-0 lg:mr-auto -mb-45 md:mb-0 lg:mb-0 overflow-hidden"
    >
        <div
            class="absolute left-[1274px] top-[78px] w-[335px] h-[331px] mix-blend-color-dodge opacity-40 z-30 pointer-events-none"
        >
            <div class="w-full h-full flex items-center justify-center">
                <div style="transform: rotate(-48.07deg);">
                    <img
                        src="/assets/stormyblush.webp"
                        alt=""
                        class="w-[210px] h-[262px] opacity-27 object-cover"
                    />
                </div>
            </div>
        </div>

        <div
            class="absolute left-[1066px] top-[625px] w-[291px] h-[343px] mix-blend-color-dodge opacity-50 z-30 pointer-events-none"
        >
            <div class="w-full h-full flex items-center justify-center">
                <div style="transform: rotate(8.64deg);">
                    <img
                        src="/assets/stormyweird.webp"
                        alt=""
                        class="w-[248px] h-[309px] opacity-50 object-cover"
                    />
                </div>
            </div>
        </div>
    </div>

    <StickerBar />

    <div
        id="backNav"
        class="xl:scale-100 md:scale-90 scale-75 xl:left-15 xl:top-15 md:left-15 md:top-15 left-8 top-25"
    >
        <a href="/" style="height: fit-content;">
            <div>
                <img src="/assets/back arrow.svg" style="width: 25px;" />
            </div>
        </a>
    </div>

    {#if isMobile}
        <CorkBoardMobile />
    {:else}
        <div
            class="xl:flex xl:items-center xl:justify-center xl:w-full xl:flex-1"
        >
            <CorkBoard />
        </div>
    {/if}
</div>

<style>
    #backNav {
        position: absolute;

        display: flex;
        align-items: center;
        justify-content: center;

        width: fit-content;
        height: fit-content;
        padding: 8px;

        border-radius: 5px;
        border: #b5684e solid 1px;

        background: #8d5239;
    }

    #backNav div {
        width: 44px;
        height: 44px;

        display: flex;
        align-items: center;
        justify-content: center;

        border: black 2px solid;
        border-radius: 5px;

        outline: white 1px solid;
        outline-offset: -1px;

        background: #b5684e;
    }

    #backNav div:hover {
        background: #56fcf9 !important;
        cursor: pointer;
    }
</style>
