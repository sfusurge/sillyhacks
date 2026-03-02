<script>
  export let show = true;
  export let angles = ['-20deg','-20deg','0deg'];
  export let barHeight = '250vh'
</script>

{#if show}
  <div class="sun-overlay">
    <div class="light-wash"></div>

    <div class="bar-vertical bar-1 w-[10vh] md:w-[15vh] lg:w-[20vh]" style="transform: rotate({angles[0]}); height: {barHeight};"></div>
    <div class="bar-vertical bar-2 w-[10vh] md:w-[15vh] lg:w-[20vh]" style="transform: rotate({angles[1]}); height: {barHeight};"></div>
    <div class="bar-horizontal h-[10vh] md:h-[15vh] lg:h-[20vh]" style="left:50%; top:50%; transform: translate(-50%,-80%) rotate({angles[2]});"></div>
    <div class="bar-horizontal h-[10vh] md:h-[15vh] lg:h-[20vh]" style="left:50%; top:50%; transform: translate(-50%,80%) rotate({angles[2]});"></div>

  </div>
{/if}

<style>
  .sun-overlay {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 9999;
  }

  .light-wash {
    position: absolute;
    inset: 0;

    background: linear-gradient(
      to left and right,
      rgba(255, 245, 220, 0.35),
      rgba(255, 245, 220, 0.25),
      transparent 60%
    );

    filter: blur(15px);
  }

  .bar-vertical {
    position: absolute;
    top: -30vh;
    height: 140vh;
    /*width: 20vh;*/

    background: rgba(0, 0, 0, 0.4);
    filter: blur(40px);
    transform-origin: top right;
    will-change: transform;
  }

  .bar-horizontal {
    position: absolute;
    top: 0;
    left: 50%;
    /* height: 20vh; */
    width: 240vh;

    background: rgba(0, 0, 0, 0.4);
    filter: blur(40px);
    transform-origin: center;
    will-change: transform;
  }

  .bar-1 {
    right: 30%;
  }

  .bar-2 {
    right: 80%;
  }
</style>