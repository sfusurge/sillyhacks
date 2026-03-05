<script>
  import Frame from '$lib/components/Frame.svelte';
  import MemeCard from '$lib/components/MemeCard.svelte';
  import StickerBar from '$lib/components/StickerBar.svelte';
</script>

<div class="min-h-screen bg bg-center bg-repeat relative overflow-hidden" style="background-image: url('/assets/bg noise.jpg');">
  <img src="/assets/DescriptionLeft.png" alt="Description left" class="fixed bottom-10 left-8 w-[215px] h-[45px] pointer-events-none select-none opacity-30" />
    <img src="/assets/ContactInfo.png" alt="Contact Info" class="fixed bottom-10 right-8 w-[116px] h-[62px] pointer-events-none select-none opacity-70" />
  <Frame />

  <div class="relative w-full min-h-screen flex items-start justify-center pt-8">
    <div class="absolute left-[1066px] top-[625px] w-[291px] h-[343px] mix-blend-color-dodge pointer-events-none opacity-40 z-0">
      <div class="w-full h-full flex items-center justify-center">
        <div style="transform: rotate(8.64deg);">
          <img src="/assets/stormyweird.webp" alt="" class="w-[248px] h-[309px] opacity-50 object-cover" />
        </div>
      </div>
    </div>

    <div class="absolute left-[305px] top-[680px] w-[338px] h-[373px] mix-blend-color-dodge pointer-events-none opacity-20 z-0">
      <div class="w-full h-full flex items-center justify-center">
        <div style="transform: rotate(20.85deg);">
          <img src="/assets/stormymog.webp" alt="" class="w-[245px] h-[306px] opacity-13 object-cover" />
        </div>
      </div>
    </div>

    <div class="absolute left-[1274px] top-[78px] w-[335px] h-[331px] mix-blend-color-dodge pointer-events-none opacity-40 z-0">
      <div class="w-full h-full flex items-center justify-center">
        <div style="transform: rotate(-48.07deg);">
          <img src="/assets/stormyblush.webp" alt="" class="w-[210px] h-[262px] opacity-27 object-cover" />
        </div>
      </div>
    </div>

    <div id="backNav" class="xl:scale-100 md:scale-90 scale-75 xl:left-15 xl:top-15 md:left-15 md:top-15 left-8 top-8 z-100">
      <a href="/" style="height: fit-content;">
        <div>
          <img src="/assets/back arrow.svg" style="width: 25px;"/>
        </div>
      </a>
    </div>

    <!-- Gallery -->
    <div class="relative z-10 flex flex-col items-center gap-6">

      <!-- Title -->
      <div class="text-center xl:scale-100 md:scale-90 scale-75">
        <h1 class="gallery-title font-handwriting">Meme Gallery</h1>
        <p class="gallery-subtitle">Click On One to Expand</p>
      </div>

      <div class="w-full max-w-6xl px-6 grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <MemeCard title="Thinking Monkey" description="This meme shows a monkey touching its chin as if thinking. 
          It’s used to express confusion, suspicion, or trying to process something that doesn’t make sense. 
          The humor comes from the exaggerated “thinking hard” expression." 
          thumbnail="/assets/Mnkey_Think.webp" thumbnailGif="/assets/Monkey_think.gif" reference={"/assets/Thinking_Monke.webp"} rotation={-6.32} />

          <MemeCard title="Mspaint Stick Man" description="It shows the classic MS Paint character holding up a peace sign 
          like posing for a photo. It’s usually used sarcastically in awkward or chaotic situations.
          " thumbnail="/assets/Peace_Teeheeheeheeehee.webp" thumbnailGif="/assets/Peace_sign.gif" reference={"/assets/MSpaint_Stick_Man.webp"} rotation={-6.32} />

          <MemeCard title="Roll Safe" description="This meme shows someone tapping their head as if they’ve 
          had a genius idea. It’s used sarcastically to point out flawed or overly simple logic. 
          The humor comes from pretending a bad idea is actually smart." thumbnail="/assets/Thinker.webp" 
          thumbnailGif="/assets/Thinker.gif" reference={"/assets/Roll_Safe.webp"} rotation={-6.32} />

          <MemeCard title="Surprised Pikachu" description="This meme shows Pikachu with a shocked expression. 
          It’s used when someone reacts with surprise to something that was clearly predictable. 
          The humor comes from pointing out the obvious outcome." thumbnail="/assets/Shocked_Sparkachu.webp" 
          thumbnailGif="/assets/Surprised_Pika.gif" reference={"/assets/Surprised_Pikachu.webp"} rotation={-6.32}/>

          <MemeCard title="Why You Laughing" description="This meme highlights an awkward moment where something 
          serious is met with laughter. The humor comes from the contrast, and it’s often used when someone 
          is trying not to laugh and makes it hilarious face. " thumbnail="/assets/Speed.webp" 
          thumbnailGif="/assets/Please_speed.gif" reference={'/assets/Speed_No_Laugh.webp'} rotation={-6.32} />

          <MemeCard title="Duck Knife" description="This meme shows a harmless looking duck holding a knife. 
          The humor comes from the contrast between its cute appearance and the small but unexpected threat." 
          thumbnail="/assets/Scummyduckknife.webp" thumbnailGif="/assets/Duck_knife.gif" reference={"/assets/Knife_Duck.webp"} rotation={-6.32} />

          <MemeCard title="Cooked Dog" description="This meme shows a dog looking completely exhausted. 
          It’s used to express feeling defeated or overwhelmed in a dramatic way." thumbnail="/assets/Cooked sparky.webp" thumbnailGif="/assets/Cooked.gif" 
          reference={"/assets/Cooked_Dog.webp"} rotation={-6.32} />

          <MemeCard title="Time Ticking" description="This meme shows someone pointing at a clock to signal urgency. 
          It’s used when time is running out or when someone needs to hurry up. 
          The humor comes from dramatically emphasizing the pressure of time." 
          thumbnail="/assets/Stormby rabbit tomer.webp" thumbnailGif="/assets/Time_rabbit.gif" reference={"/assets/Time_Ticking.gif"} rotation={-6.32} />

          <MemeCard title="Biting Laptop" description="This meme shows someone biting their laptop out of frustration. 
          It’s used to express extreme stress or anger while working online. 
          The humor comes from exaggerating tech frustration in a dramatic way." 
          thumbnail="/assets/Laptop biter.webp" thumbnailGif="/assets/Laptop_bite.gif" reference={"/assets/Laptop_Bite.webp"} rotation={-6.32} />

          <MemeCard title="A.I. Baby" description="This meme shows a baby trying not to laugh. 
          It’s used when something is funny and you’re trying to hold back the laughter. 
          The humor comes from the barely contained smile." thumbnail="/assets/Baby.webp" thumbnailGif="/assets/AI_baby.gif" reference={"/assets/AI_Baby.webp"} rotation={-6.32} />
      </div>
    </div>

    <StickerBar/>
  </div>
</div>

<style>
  .gallery-title {
    font-size: 1.75rem;
    font-weight: normal;
    color: #f0ece0;
    text-shadow: 0 2px 8px rgba(0,0,0,0.5);
    margin-bottom: 2px;
  }

  .gallery-subtitle {
    color: rgba(240, 236, 224, 0.65);
    font-size: 0.8rem;
  }

  .meme-row {
    display: flex;
    gap: 47px;
    align-items: flex-start;
  }
  
  #backNav{
    position: absolute;
 

    display: flex;
    align-items: center;
    justify-content: center;

    width: fit-content; 
    height: fit-content;
    padding: 8px;
    
    border-radius: 5px;
    border: #B5684E solid 1px;

    background: #8D5239; 
  }

  #backNav div{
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
  }

  #backNav div:hover{
    background: #56FCF9 !important;
    cursor: pointer;
  }

  .bg{
    background-size: 50px;
  }
</style>