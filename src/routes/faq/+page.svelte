<script>
    import CorkBoard from "$lib/components/CorkBoard.svelte";
    import CorkBoardMobile from "$lib/components/CorkBoardMobile.svelte";

    let innerWidth = 0;
    let innerHeight = 0;

    $: isMobile = innerWidth < 500;
</script>

<svelte:window bind:innerWidth bind:innerHeight />

<div class="relative flex flex-col items-center">
    <!-- <div
        id="backNav"
        class="xl:scale-100 md:scale-90 scale-75 xl:left-15 xl:top-15 md:left-15 md:top-15 left-8 top-25"
    >
        <a href="/" style="height: fit-content;">
            <img src="/assets/back arrow.svg" style="width: 25px;" />
        </a>
    </div> -->

    {#if isMobile}
        <CorkBoardMobile />
    {:else}
        <CorkBoard />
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

    #backNav {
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

    #backNav:hover {
        background: #56fcf9 !important;
        cursor: pointer;
    }
</style>
