<script>
  import Frame from '$lib/components/Frame.svelte';
</script>

<div class="min-h-screen bg-cover bg-center bg-no-repeat relative overflow-hidden" style="background-image: url('/assets/bg.png');">


  <Frame />

  <div class="relative w-full min-h-screen flex items-center justify-center pt-32">
    <div class="absolute left-[1066px] top-[625px] w-[291px] h-[343px] mix-blend-color-dodge pointer-events-none opacity-40 z-0">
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

    <div class="absolute left-[1274px] top-[78px] w-[335px] h-[331px] mix-blend-color-dodge pointer-events-none opacity-40 z-0">
      <div class="w-full h-full flex items-center justify-center">
          <div style="transform: rotate(-48.07deg);">
              <img src="/assets/stormyblush.png" alt="" class="w-[210px] h-[262px] opacity-27 object-cover" />
          </div>
      </div>
    </div>

    
  
  </div>
</div>

<style>
  .back-btn{display:inline-block;padding:0.5rem 1rem;background:rgba(255,255,255,0.12);color:white;text-decoration:none;border-radius:8px;border:1px solid rgba(255,255,255,0.2)}
</style>