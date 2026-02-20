<script>
  export let title = '';
  export let description = '';
  export let thumbnail = '';
  export let thumbnailGif = ''; // GIF shown on hover
  export let expanded = '';
  export let expandedGif = ''; // GIF shown in popup
  export let reference = '';
  export let rotation = 0;

  let isOpen = false;
  let isHovered = false;
</script>

<!-- Card -->
<button
  class="meme-card"
  class:hovered={isHovered}
  style="--rot: {rotation}deg"
  on:click={() => isOpen = true}
  on:mouseenter={() => isHovered = true}
  on:mouseleave={() => isHovered = false}
  aria-label="View {title}"
>
  <div class="tack">
    <img 
      src="/assets/sparkyoval.svg" 
      alt="" 
      aria-hidden="true" 
      style="width: 56.829px; transform: rotate(-19.85deg);" 
    />
  </div>
  <div class="note">
    {#if thumbnail}
      <img src={isHovered && thumbnailGif ? thumbnailGif : thumbnail} alt={title} class="meme-img" />
    {:else}
      <div class="placeholder"></div>
    {/if}
  </div>
</button>

<!-- Popup -->
{#if isOpen}
  <!-- svelte-ignore a11y-click-events-have-key-events -->
  <!-- svelte-ignore a11y-no-static-element-interactions -->
  <div class="backdrop" on:click={() => isOpen = false} role="presentation">
    <div class="popup" on:click|stopPropagation role="dialog" aria-modal="true" aria-label={title} tabindex="-1">

      <!-- Big sticky note -->
      <div class="popup-left">
        <div class="big-note">
          {#if expandedGif}
            <img src={expandedGif} alt={title} class="meme-img" />
          {:else if expanded}
            <img src={expanded} alt={title} class="meme-img" />
          {:else if thumbnailGif}
            <img src={thumbnailGif} alt={title} class="meme-img" />
          {:else if thumbnail}
            <img src={thumbnail} alt={title} class="meme-img" />
          {:else}
            <div class="placeholder"></div>
          {/if}
        </div>
      </div>

      <!-- Polaroid + info -->
      <div class="popup-right">
        <div class="polaroid">
          {#if reference}
            <img src={reference} alt="reference" class="meme-img" />
          {:else}
            <div class="polaroid-placeholder"></div>
          {/if}
        </div>
        
        {#if title || description}
          <div class="info-card">
            {#if title}<h2 class="info-title">{title}</h2>{/if}
            {#if description}<p class="info-desc">{description}</p>{/if}
          </div>
        {/if}
      </div>

    </div>
  </div>
{/if}

<style>
  .meme-card {
    position: relative;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    opacity: 1;
    transform: rotate(var(--rot, 0deg));
    transition: opacity 0.25s ease, transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .meme-card.hovered {
    opacity: 0.5;
    transform: rotate(calc(var(--rot, 0deg) + 2deg)) scale(1.08) translateY(-10px);
    z-index: 10;
  }

  .meme-card:active {
    opacity: 0.3 !important;
    transform: rotate(calc(var(--rot, 0deg) + 1deg)) scale(1.03) translateY(-4px) !important;
    transition: opacity 0.05s, transform 0.08s;
  }

  .tack { 
    position: relative; 
    z-index: 2; 
    margin-bottom: -12px; 
  }

  .note {
    background: linear-gradient(135deg, #e8e4d8 0%, #d4d0c4 100%);
    box-shadow: 0 4px 16px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.2);
    padding: 1px;
    width: 193.61px; 
    height: 211.9px;
    display: flex; 
    align-items: center; 
    justify-content: center;
  }

  .meme-img { 
    width: 100%; 
    height: 100%; 
    object-fit: contain; 
  }
  
  .placeholder { 
    width: 100%; 
    height: 100%; 
    background: rgba(0,0,0,0.06); 
    border-radius: 2px; 
  }

  .backdrop {
    position: fixed; 
    inset: 0;
    background: rgba(0,0,0,0.6);
    backdrop-filter: blur(4px);
    display: flex; 
    align-items: center; 
    justify-content: center;
    z-index: 1000;
    animation: fadeIn 0.2s ease-out;
  }

  .popup {
    position: relative;
    display: flex; 
    align-items: flex-start; 
    gap: 24px;
    animation: popIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .popup-left { 
    display: flex; 
    flex-direction: column; 
    align-items: center; 
    transform: rotate(-2deg); 
  }

  .big-note {
    background: linear-gradient(135deg, #edeae0 0%, #dbd7cc 100%);
    box-shadow: 0 8px 32px rgba(0,0,0,0.6);
    padding: 20px; 
    width: 420px; 
    height: 460px;
    display: flex; 
    align-items: center; 
    justify-content: center;
  }

  .popup-right { 
    display: flex; 
    flex-direction: column; 
    gap: 16px; 
    padding-top: 40px; 
  }

  .polaroid {
    background: linear-gradient(135deg, #edeae0 0%, #dbd7cc 100%); 
    padding: 10px 10px 32px 10px;
    box-shadow: 0 4px 16px rgba(0,0,0,0.4);
    width: 260px; 
    height: 240px; 
    transform: rotate(4deg);
    display: flex; 
    align-items: center; 
    justify-content: center;
    overflow: hidden;
  }
  
  .polaroid-placeholder { 
    width: 100%; 
    height: 100%; 
    background: rgba(0,0,0,0.08); 
  }

  .info-card {
    background: rgba(120, 130, 210, 0.75);
    backdrop-filter: blur(4px);
    border-radius: 6px; 
    padding: 18px 20px; 
    width: 280px;
    transform: rotate(2deg);
    box-shadow: 0 4px 16px rgba(0,0,0,0.3);
  }
  
  .info-title {
    font-family: 'Impact', 'Arial Black', sans-serif;
    font-size: 1.4rem; 
    color: #ff8c00;
    -webkit-text-stroke: 1px #cc5500; 
    margin-bottom: 10px;
  }
  
  .info-desc { 
    color: rgba(255,255,255,0.92); 
    font-size: 0.9rem; 
    line-height: 1.55; 
  }

  @keyframes fadeIn {
    from { opacity: 0; } 
    to { opacity: 1; }
  }
  
  @keyframes popIn {
    from { opacity: 0; transform: scale(0.85) rotate(-3deg); }
    to { opacity: 1; transform: scale(1) rotate(0deg); }
  }
</style>