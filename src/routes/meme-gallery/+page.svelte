<script>
  import Frame from '$lib/components/Frame.svelte';
  import MemeCard from '$lib/components/MemeCard.svelte';
</script>

<div class="min-h-screen bg-cover bg-center bg-no-repeat relative overflow-hidden" style="background-image: url('/assets/bg.png');">

  <Frame />

  <div class="relative w-full min-h-screen flex items-start justify-center pt-8">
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

    <!-- Gallery -->
    <div class="relative z-10 flex flex-col items-center gap-6">

      <!-- Title -->
      <div class="text-center">
        <h1 class="gallery-title">Meme Gallery</h1>
        <p class="gallery-subtitle">Click On One to Expand</p>
      </div>

      <!-- Row 1 -->
      <div class="meme-row">
        <MemeCard title="Thinking Monkey" description="This meme shows a monkey touching its chin as if thinking. 
        It’s used to express confusion, suspicion, or trying to process something that doesn’t make sense. 
        The humor comes from the exaggerated “thinking hard” expression." 
        thumbnail="/assets/Mnkey_Think.png" thumbnailGif="/assets/Monkey_think.gif" reference={"https://tr.rbxcdn.com/180DAY-9b442dba882d0e6da150f1f40faab709/420/420/FaceAccessory/Webp/noFilter"} rotation={-6.32} />

        <MemeCard title="Mspaint Stick Man" description="It shows the classic MS Paint character holding up a peace sign 
        like posing for a photo. It’s usually used sarcastically in awkward or chaotic situations.
        " thumbnail="/assets/Peace_Teeheeheeheeehee.png" thumbnailGif="/assets/Peace_sign.gif" reference={"https://i.pinimg.com/1200x/72/e3/d6/72e3d6f08b4db664acdb4be7194418a8.jpg"} rotation={-6.32} />

        <MemeCard title="Roll Safe" description="This meme shows someone tapping their head as if they’ve 
        had a genius idea. It’s used sarcastically to point out flawed or overly simple logic. 
        The humor comes from pretending a bad idea is actually smart." thumbnail="/assets/Thinker.png" 
        thumbnailGif="/assets/Thinker.gif" reference={"https://pyxis.nymag.com/v1/imgs/d6a/dc7/4a5001b7beea096457f480c8808572428b-09-roll-safe.rsquare.w400.jpg"} rotation={-6.32} />

        <MemeCard title="Surprised Pikachu" description="This meme shows Pikachu with a shocked expression. 
        It’s used when someone reacts with surprise to something that was clearly predictable. 
        The humor comes from pointing out the obvious outcome." thumbnail="/assets/Shocked_Sparkachu.png" 
        thumbnailGif="/assets/Surprised_Pika.gif" reference={"https://en.meming.world/images/en/6/6e/Surprised_Pikachu.jpg"} rotation={-6.32}/>

        <MemeCard title="Why You Laughing" description="This meme highlights an awkward moment where something 
        serious is met with laughter. The humor comes from the contrast, and it’s often used when someone 
        is trying not to laugh and makes it hilarious face. " thumbnail="/assets/Speed.png" 
        thumbnailGif="/assets/Please_speed.gif" reference={'https://media.tenor.com/A13EUCXasVQAAAAe/ishowspeed-speed-trying-to-not-laugh.png'} rotation={-6.32} />
      </div>

      <!-- Row 2 -->
      <div class="meme-row">
        <MemeCard title="Duck Knife" description="This meme shows a harmless looking duck holding a knife. 
        The humor comes from the contrast between its cute appearance and the small but unexpected threat." 
        thumbnail="/assets/Scummyduckknife.png" thumbnailGif="/assets/Duck_knife.gif" reference={"https://i.etsystatic.com/25077242/r/il/269a04/4087479005/il_570xN.4087479005_m86u.jpg"} rotation={-6.32} />

        <MemeCard title="Cooked Dog" description="This meme shows a dog looking completely exhausted. 
        It’s used to express feeling defeated or overwhelmed in a dramatic way." thumbnail="/assets/Cooked sparky.png" thumbnailGif="/assets/Cooked.gif" 
        reference={"https://preview.redd.it/cooked-dog-v0-m3p4oeuhyjhf1.jpg?width=640&crop=smart&auto=webp&s=5c3d52b7ca81e218f8182d6f9fce0a73a8274b11"} rotation={-6.32} />

        <MemeCard title="Time Ticking" description="This meme shows someone pointing at a clock to signal urgency. 
        It’s used when time is running out or when someone needs to hurry up. 
        The humor comes from dramatically emphasizing the pressure of time." 
        thumbnail="/assets/Stormby rabbit tomer.png" thumbnailGif="/assets/Time_rabbit.gif" reference={"https://media.tenor.com/c_xe3Yu68MMAAAAM/%D0%B7%D0%B0%D1%8F%D1%86-%D1%87%D0%B0%D1%81%D1%8B.gif"} rotation={-6.32} />

        <MemeCard title="Biting Laptop" description="This meme shows someone biting their laptop out of frustration. 
        It’s used to express extreme stress or anger while working online. 
        The humor comes from exaggerating tech frustration in a dramatic way." 
        thumbnail="/assets/Laptop biter.png" thumbnailGif="/assets/Laptop_bite.gif" reference={"https://external-preview.redd.it/Y3KlKO3xIK7o5gl74krOcazG-JuXtARgYM3bCLv9-To.jpg?auto=webp&s=f34e98b4c8247a4903eb795f81fc962002747bab"} rotation={-6.32} />

        <MemeCard title="A.I. Baby" description="This meme shows a baby trying not to laugh. 
        It’s used when something is funny and you’re trying to hold back the laughter. 
        The humor comes from the barely contained smile." thumbnail="/assets/Baby.png" thumbnailGif="/assets/AI_baby.gif" reference={"https://media.tenor.com/_OFPuqj02HgAAAAe/baby-laugh-ai-baby.png"} rotation={-6.32} />
      </div>

    </div>
  </div>
</div>

<style>
  @font-face {
    font-family: 'FigmaHand';
    src: url('/assets/font/Figma-Hand-Regular.ttf') format('truetype');
  }

  .back-btn {
    display: inline-block;
    padding: 0.5rem 1rem;
    background: rgba(255,255,255,0.12);
    color: white;
    text-decoration: none;
    border-radius: 8px;
    border: 1px solid rgba(255,255,255,0.2);
  }

  .gallery-title {
    font-family: 'FigmaHand', cursive;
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
</style>