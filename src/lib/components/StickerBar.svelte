<script lang="ts">
    import { page } from '$app/stores';
    import { stickers, spraySticker, changeSprayState, currentSticker, setSticker } from "./StickerManager.ts";
    
    //var sprayState = $state(spraySticker);
   // var selectedSticker = $state(currentSticker);

    let websiteElement: HTMLElement;

    $: onSponsors = $page.url.pathname.startsWith('/sponsors');

    const toggleSpray = (state: boolean) => {
        changeSprayState(state);
        //sprayState = state;
    }
    const chooseSticker = (i: number) => {
        setSticker(i);
        //selectedSticker = i;
    }

    const addSticker = (e:MouseEvent) => {
        if (!websiteElement || !$spraySticker) return;

        const rect = websiteElement.getBoundingClientRect();
        // account for CSS transforms/scale between layout and measured rect
        const scaleX = rect.width / (websiteElement.clientWidth || rect.width) || 1;
        const scaleY = rect.height / (websiteElement.clientHeight || rect.height) || 1;

        const size = stickers[$currentSticker]?.size ?? 100;
        // coordinates relative to the element (compensate scale) and center the sticker
        const x = (e.clientX - rect.left) / scaleX - size / 2;
        const y = (e.clientY - rect.top) / scaleY - size / 2;

        const sticker = document.createElement("img");
        sticker.src = stickers[$currentSticker].animated;
        sticker.style.position = "absolute";
        sticker.style.left = `${x}px`;
        sticker.style.top = `${y}px`;
        sticker.style.width = `${size}px`;
        sticker.style.height = `${size}px`;
        sticker.style.pointerEvents = "none";
        websiteElement.appendChild(sticker);

        setTimeout(() => {
            if (sticker && sticker.parentElement) sticker.parentElement.removeChild(sticker);
        }, 5000);
    }
</script>

<div id="screen" on:click={addSticker} bind:this={websiteElement} class={$spraySticker ? "interactive" : ""}></div>
<div id="stickerToggle" class="xl:scale-100 md:scale-90 scale-75 xl:right-15 xl:top-15 md:right-15 md:top-15 right-1 top-8">
    <a href={onSponsors ? '/' : '/sponsors'} id="stickerToggleSponsors" class="font-handwriting {onSponsors ? 'active' : ''}">
        <p class="font-handwriting text-black">
            Sponsors
        </p>
    </a>
    <div on:click={() => {toggleSpray(false)}} class={!$spraySticker && !onSponsors ? "active" : ""}>
        <img src="/assets/pointer.svg" style="width: 25px;"/>
    </div>
    <div on:click={() => {toggleSpray(true)}} class={$spraySticker && !onSponsors ? "active" : ""}>
        <img src="/assets/spraycan.svg" style="width: 15px;"/>
    </div>
</div>
{#if $spraySticker}
    <div id="stickerController">
        <div id="stickerInstructions" class="z-11">
            <p>Click Anywhere to Add Spray</p>
        </div>
        <div id="stickerBar">
            {#each stickers as s, i}
                <div id="stickerSlot" class={i == $currentSticker ? "active" : ""} on:click={() => {chooseSticker(i)}}>
                    <img src={i == $currentSticker ? s.animated : s.static} style={s.size ? `min-width: ${s.size}px;`: ""}/>
                </div>
            {/each}
        </div>
    </div>
{/if}

<style>
    #stickerController{
        position: fixed;
        bottom: 20px;
        height: fit-content;
        width: 100%;

        display: flex;
        flex-direction: column;
        align-items: center;
        z-index: 100;
        margin: 0;
    }

    #stickerInstructions{
        position: static;
        margin-bottom: 10px;
        z-index: 99999;
        width: fit-content;
        height: fit-content;
        padding: 5px 10px;

        color: white;
        background: #8B523C; 
        border-radius: 5px;
        border: #AE654F solid 2px;
    }

    #stickerBar{
        position:static; 
        
        z-index: 99999;
        display:flex;
        width: auto;
        max-width: 95vw;
        height: 75px; 

        background: #8B523C; 
        border-radius: 10px;
        border: #AE654F solid 4px;
        z-index: 12;

        overflow-x: auto;
        overflow-y: clip;
        -webkit-overflow-scrolling: touch;
        gap: 14px;
        padding: 7px;
        touch-action: pan-x;
    }

    #stickerSlot{
        flex: 0 0 auto;
        margin: 0px;
        width: 55px; 
        height: 55px; 

        display: flex;
        align-items: center;
        justify-content: center;

        background: white; 
        border-radius: 5px; 
        border: black solid 2px;
        outline: white solid 2px;
        outline-offset: 1px;
        overflow: hidden;

        cursor: pointer;
    }

    #stickerToggle{
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 7px;
        padding: 0 8px;

        width: fit-content; 
        height: 60px;

        position: fixed;
        top: 50px;
        right: 50px;
        z-index: 9999;
        
        border-radius: 5px;
        border: #B5684E solid 1px;

        background: #8D5239; 
    }

    #stickerToggle div{
        width: 44px; 
        height: 44px; 

        display: flex; 
        align-items: center;
        justify-content: center;
        
        border: black 2px solid; 
        border-radius: 5px; 
        
        outline: white 1px solid; 
        outline-offset: -1px; 
        
        background: #B5684E;
        z-index: 11;
    }

    #stickerToggle div:hover{
        background: #56FCF9 !important;
        cursor: pointer;
    }

    #stickerSlot.active{
        outline: #56FCF9 solid 3px;
    }

    #stickerSlot img{
        opacity: 0.5;
    }

    #stickerToggle #stickerToggleSponsors{
        display: flex;
        align-items: center;
        justify-content: center;
        width: auto;
        min-width: 44px;
        height: 44px;
        padding: 0 12px;
        color: #000;
        font-family: "Figma Hand";
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: normal;
        -webkit-text-stroke: 0.5px black;
        flex-shrink: 0;
        white-space: nowrap;
        text-decoration: none;
        border: black 2px solid;
        border-radius: 5px;
        outline: white 1px solid;
        outline-offset: -1px;
        background: #B5684E;
        z-index: 11;
    }

    #stickerSlot.active img{
        opacity: 1;
    }

    #stickerToggle .active{
        background: #56FCF9 !important;
    }

    #screen {
        height: 100%;
        width: 100%;
        position: absolute;
        top: 0;
        z-index: 11;
        pointer-events: none;
    }

    .interactive{
        pointer-events: all !important;
    }

    @media (min-width: 1440px){
        #stickerToggle{
            right: calc(50px + (100% - 1440px) / 2);
        }
    }

    @media (max-width: 600px){
        #stickerToggle{
            top: 100px;
            right: 25px;
        }
    }
</style>