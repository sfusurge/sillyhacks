<script>
  export let title = '';
  export let description = '';
  export let thumbnail = '';
  export let expanded = '';
  export let reference = '';
  export let rotation = 0; // optional custom rotation in degrees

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
  <div class="tack"><img src="/assets/sparkyoval.svg" alt="" aria-hidden="true" /></div>
  <div class="note">
    {#if thumbnail}
      <img src={thumbnail} alt={title} class="meme-img" />
    {:else}
      <div class="placeholder" />
    {/if}
  </div>
</button>

<!-- Popup -->
{#if isOpen}
  <!-- svelte-ignore a11y-click-events-have-key-events -->
  <!-- svelte-ignore a11y-no-static-element-interactions -->
  <div class="backdrop" on:click={() => isOpen = false} role="presentation">
    <div class="popup" on:click|stopPropagation role="dialog" aria-modal="true" aria-label={title}>

      <!-- Big sticky note -->
      <div class="popup-left">
        <div class="tack"><img src="/assets/sparkyoval.svg" alt="" aria-hidden="true" /></div>
        <div class="big-note">
          {#if expanded}
            <img src={expanded} alt={title} class="meme-img" />
          {:else if thumbnail}
            <img src={thumbnail} alt={title} class="meme-img" />
          {:else}
            <div class="placeholder" />
          {/if}
        </div>
      </div>

      <!-- Polaroid + info -->
      <div class="popup-right">
        <div class="polaroid">
          {#if reference}
            <img src={reference} alt="reference" class="meme-img" />
          {:else}
            <div class="polaroid-placeholder" />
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
  /* ── Card ── */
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

  /* hovering to press — 50% opacity, lifts */
  .meme-card.hovered {
    opacity: 0.5;
    transform: rotate(calc(var(--rot, 0deg) + 2deg)) scale(1.08) translateY(-10px);
    z-index: 10;
  }

  /* pressed */
  .meme-card:active {
    opacity: 0.3 !important;
    transform: rotate(calc(var(--rot, 0deg) + 1deg)) scale(1.03) translateY(-4px) !important;
    transition: opacity 0.05s, transform 0.08s;
  }

  /* ── Tack ── */
  .tack { position: relative; z-index: 2; margin-bottom: -12px; }
  .tack img {
    width: 40px;
    height: auto;
    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5));
  }

  /* ── Note ── */
  .note {
    background: linear-gradient(135deg, #e8e4d8 0%, #d4d0c4 100%);
    box-shadow: 0 4px 16px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.2);
    padding: 10px;
    width: 193.61px; height: 211.9px;
    display: flex; align-items: center; justify-content: center;
  }

  .meme-img { width: 100%; height: 100%; object-fit: contain; }
  .placeholder { width: 100%; height: 100%; background: rgba(0,0,0,0.06); border-radius: 2px; }

  /* ── Backdrop ── */
  .backdrop {
    position: fixed; inset: 0;
    background: rgba(0,0,0,0.6);
    backdrop-filter: blur(4px);
    display: flex; align-items: center; justify-content: center;
    z-index: 1000;
    animation: fadeIn 0.2s ease-out;
  }

  /* ── Popup ── */
  .popup {
    position: relative;
    display: flex; align-items: flex-start; gap: 24px;
    animation: popIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .close-btn {
    position: absolute; top: -16px; right: -48px;
    background: rgba(255,255,255,0.15);
    border: 1px solid rgba(255,255,255,0.3);
    border-radius: 50%; width: 36px; height: 36px;
    color: white; font-size: 1rem; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.2s, transform 0.2s; z-index: 10;
  }

  .popup-left { display: flex; flex-direction: column; align-items: center; transform: rotate(-2deg); }

  .big-note {
    background: linear-gradient(135deg, #edeae0 0%, #dbd7cc 100%);
    box-shadow: 0 8px 32px rgba(0,0,0,0.6);
    padding: 20px; width: 420px; height: 460px;
    display: flex; align-items: center; justify-content: center;
  }

  .popup-right { display: flex; flex-direction: column; gap: 16px; padding-top: 40px; }

  .polaroid {
    background: white; padding: 10px 10px 32px 10px;
    box-shadow: 0 4px 16px rgba(0,0,0,0.4);
    width: 260px; height: 240px; transform: rotate(4deg);
    display: flex; align-items: center; justify-content: center;
    overflow: hidden;
  }
  .polaroid-placeholder { width: 100%; height: 100%; background: rgba(0,0,0,0.08); }

  .info-card {
    background: rgba(120, 130, 210, 0.75);
    backdrop-filter: blur(4px);
    border-radius: 6px; padding: 18px 20px; width: 280px;
    transform: rotate(2deg);
    box-shadow: 0 4px 16px rgba(0,0,0,0.3);
  }
  .info-title {
    font-family: 'Impact', 'Arial Black', sans-serif;
    font-size: 1.4rem; color: #ff8c00;
    -webkit-text-stroke: 1px #cc5500; margin-bottom: 10px;
  }
  .info-desc { color: rgba(255,255,255,0.92); font-size: 0.9rem; line-height: 1.55; }

  @keyframes fadeIn {
    from { opacity: 0; } to { opacity: 1; }
  }
  @keyframes popIn {
    from { opacity: 0; transform: scale(0.85) rotate(-3deg); }
    to   { opacity: 1; transform: scale(1) rotate(0deg); }
  }
</style>