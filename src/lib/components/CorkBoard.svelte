<script>
    export let notes = [
        {
            // portrait: 423px × 545px — tall
            text: 'What is SillyHacks?',
            answer: 'SillyHacks is a 12-hour hackathon where people build things very quickly in that short span of time. At SillyHacks specifically, we celebrate not just polished and impressive projects, but also fun, chaotic, and unhinged ones. There will be prizes. There will be food. There will be workshops. There will be fun side events. You should come!',
            bg: 'white',
            textColor: '#2d7a3a',
            rotation: '-4deg',
            shape: 'rect',
            w: '38%',
            h: '70%',
            pins: [{ type: 'blue', x: '40%', y: '14px' }],
        },
        {
            // landscape: 534px × 295px — wide
            text: 'Where and when will SillyHacks be?',
            answer: 'SillyHacks will take place on April 1, 2026 from 8:30 AM to 8:00 PM at Simon Fraser University, Burnaby campus. The exact room locations are still being finalized.',
            bg: '#8b68d4',
            textColor: 'white',
            rotation: '4.37deg',
            shape: 'rect',
            w: '48%',
            h: '38%',
            pins: [
                { type: 'star', x: '50%', y: '-12%' },
                { type: 'blue-ribbon', x: '95%', y: '0%', rotate: '20deg' },
            ],
        },
        {
            // landscape: 512px × 264px — wide
            text: 'Is there a theme to the hackathon?',
            answer: "SillyHacks has no theme as we want participants to have complete creative freedom to build anything they're excited about without any strict constraints. However, we ask that your projects are fun and align with the spirit of SillyHacks!",
            bg: '#00ff55',
            textColor: '#000000',
            rotation: '-3deg',
            shape: 'rect',
            w: '46%',
            h: '34%',
            pins: [{ type: 'blue-ribbon', x: '0%', y: '0%', rotate: '-10deg' }],
        },
        {
            // portrait: 356px × 483px — tall
            text: 'What are the tracks at SillyHacks?',
            answer: 'The SillyHacks tracks will be announced all on the day of the event. You can reasonably expect them to be very silly.',
            bg: '#8eded7',
            textColor: '#000000',
            rotation: '1.67deg',
            shape: 'rect',
            w: '32%',
            h: '62%',
            pins: [{ type: 'yellow', x: '40%', y: '14px' }],
        },
        {
            // landscape: 490px × 280px — wide
            text: 'How much does it cost to participate?',
            answer: 'SillyHacks is free to attend. It will cost you and your team $0 to show up and make something silly.',
            bg: '#ffc235',
            textColor: '#000000',
            rotation: '-6.63deg',
            shape: 'rect',
            w: '44%',
            h: '36%',
            pins: [],
        },
        {
            // portrait: 367px × 467px — tall
            text: 'Will there be food at SillyHacks?',
            answer: 'Yes, lunch and dinner will be provided to all hackers. There will also be snacks distributed throughout the event.',
            bg: '#f7f1ed',
            textColor: '#000000',
            rotation: '-5.81deg',
            shape: 'rect',
            w: '33%',
            h: '60%',
            pins: [{ type: 'blue', x: '40%', y: '14px' }],
        },
        {
            // landscape: 534px × 311px — wide
            text: 'Is SillyHacks beginner-friendly?',
            answer: "SillyHacks is absolutely beginner friendly. We'll have resources and mentors available throughout the day to help you get up to speed or unstuck. No experience needed — just a willingness to make something silly!",
            bg: '#ffc235',
            textColor: '#000000',
            rotation: '5deg',
            shape: 'rect',
            w: '48%',
            h: '40%',
            pins: [],
        },
        {
            // portrait: 378px × 452px — tall
            text: 'Can I work on a previous project?',
            answer: 'We ask that you start from scratch. We will only accept new, silly ideas and we will not accept projects with code written before the official start to the hacking period.',
            bg: '#f571c5',
            textColor: '#e5fffc',
            rotation: '11.14deg',
            shape: 'rect',
            w: '34%',
            h: '58%',
            pins: [],
        },
        {
            // landscape: 512px × 295px — wide
            text: 'What should I bring? (Besides my silliest ideas!)',
            answer: "You should bring your laptop, charger, and any other tech essentials you need for coding and designing. We will not be providing any hardware, so please bring those materials if you'd like to work on a hardware project! Don't forget to bring an ID and your QR code for registration.",
            bg: '#71a8f5',
            textColor: '#ffe6e6',
            rotation: '-27deg',
            shape: 'rect',
            w: '46%',
            h: '38%',
            pins: [],
        },
        {
            // portrait: 356px × 452px — tall
            text: "What if I don't have a team?",
            answer: "No worries at all! SillyHacks is a fantastic place to meet new people and form teams. We'll have a team formation session after the opening presentation, so stay after to mingle and find your perfect match of skills and interests.",
            bg: '#9ee277',
            textColor: '#000000',
            rotation: '4deg',
            shape: 'rect',
            w: '32%',
            h: '58%',
            pins: [],
        },
        {
            // landscape: 523px × 280px — wide
            text: 'How many people can be on a team?',
            answer: "We ask that you have no more than 4 people in a team. It's the ideal size to ensure everyone can contribute significantly and collaborate effectively.",
            bg: '#e277d7',
            textColor: '#000000',
            rotation: '-13deg',
            shape: 'rect',
            w: '47%',
            h: '36%',
            pins: [{ type: 'blue', x: '40%', y: '14px' }],
        },
        {
            // portrait: 400px × 514px — tall
            text: 'What kind of workshops, talks, and activities will there be?',
            answer: "We're currently cooking up the lineup of events throughout the day and we'll be releasing the full schedule before the hackathon. Keep an eye on our Discord and Instagram so you're the first to know!",
            bg: '#ff0004',
            textColor: '#fcfff0',
            rotation: '0deg',
            shape: 'rect',
            w: '36%',
            h: '66%',
            pins: [],
        },
        {
            // circle ~356px diameter
            text: 'Do you offer travel reimbursements?',
            answer: 'Sadly, SillyHacks does not offer travel reimbursements. We wish we could.',
            bg: '#ffa135',
            textColor: '#000000',
            rotation: '18.83deg',
            shape: 'circle',
            w: '32%',
            pins: [
                { type: 'blue', x: '40%', y: '14px' },
                { type: 'star', x: '6%', y: '65%' },
            ],
        },
    ];

    const pinSrc = {
        blue: '/assets/pin.webp',
        'blue-ribbon': '/assets/blueribbonthick.webp',
        'yellow-ribbon': '/assets/ribbon.webp',
        star: '/assets/starpin.webp',
        yellow: '/assets/sparkyoval.webp',
    };

    const pinSize = {
        blue: 'w-15 h-8',
        'blue-ribbon': 'w-30 h-12',
        'yellow-ribbon': 'w-11 h-4',
        star: 'w-24 h-24',
        yellow: 'w-20 h-16',
    };

    let flipped = {};
    let scrollContainer;

    function toggleFlip(i) {
        flipped = { ...flipped, [i]: !flipped[i] };
    }

    function handleWheel(event) {
        if (event.deltaY !== 0) {
            scrollContainer.scrollLeft += event.deltaY;
            event.preventDefault();
        }
    }
</script>

<div
    class="bg-[#c68642] relative flex-shrink-0 rounded-2xl w-[75vw] h-[72vh] rotate-[-2.63deg]"
    style="
            box-shadow:
                0 8px 32px rgba(0,0,0,0.45),
                0 2px 8px rgba(0,0,0,0.3),
                inset 0 1px 0 rgba(255,255,255,0.15),
                inset 0 -2px 6px rgba(0,0,0,0.2);
        "
>
    <!-- Top-right protruding rectangle -->
    <div
        class="absolute z-[1] w-[92px] h-[280px] rounded-[12px] top-0 right-[-20px]"
        style="background-color: #a06830;"
    >
        <div
            class="absolute inset-0 z-[1] pointer-events-none rounded-2xl"
            style="
                    background-image: url('/assets/noise.png');
                    background-size: cover; background-repeat: repeat;
                    mix-blend-mode: multiply; opacity: 0.9;
                "
        ></div>
    </div>

    <!-- Bottom-left protruding rectangle -->
    <div
        class="absolute z-[1] w-[92px] h-[280px] rounded-[12px] bottom-0 left-[-20px]"
        style="background-color: #a06830;"
    >
        <div
            class="absolute inset-0 z-[1] pointer-events-none rounded-2xl"
            style="
                    background-image: url('/assets/noise.png');
                    background-size: cover; background-repeat: repeat;
                    mix-blend-mode: multiply; opacity: 0.9;
                "
        ></div>
    </div>

    <!-- Inner surface -->
    <div
        class="bg-[#a06830] absolute inset-0 rounded-2xl overflow-hidden z-[2]"
    >
        <!-- Texture overlay -->
        <div
            class="absolute inset-0 z-[1] pointer-events-none"
            style="
                    background-image: url('/assets/noise.png');
                    background-size: cover; background-repeat: repeat;
                    mix-blend-mode: multiply; opacity: 0.9;
                "
        ></div>

        <!-- FAQ tab -->
        <div
            class="absolute flex items-center justify-center z-10 text-white font-black tracking-widest
                text-base px-2 py-4 rounded-l-sm w-[32px] h-[166px] right-0 top-[15%]"
            style="                    transform: translateY(-50%);
                    writing-mode: vertical-lr; text-orientation: mixed;
                    background: #2a8a3a;
                    box-shadow: -2px 0 6px rgba(0,0,0,0.3);
                "
        >
            FAQ SECTION
        </div>

        <!-- Horizontal scroll strip -->
        <div
            bind:this={scrollContainer}
            class="scroll-strip absolute inset-0 z-[2] flex items-center
                justify-evenly overflow-x-auto overflow-y-hidden py-0 px-15 gap-48"
            style="scroll-snap-type: x mandatory;"
            on:wheel={handleWheel}
        >
            {#each notes as note, i}
                <div
                    class="note-flipper flex-shrink-0 cursor-pointer z-[4]
                            hover:scale-105 transition-transform duration-200 ease-out
                            {note.shape === 'circle'
                        ? 'note-circle'
                        : 'note-rect'}"
                    style="
                            width: {note.w};
                            {note.shape === 'circle'
                        ? `aspect-ratio: 1 / 1;`
                        : `height: ${note.h};`}
                            transform: rotate({note.rotation});
                            scroll-snap-align: start;
                            scroll-snap-stop: always;
                        "
                    on:click={() => toggleFlip(i)}
                    role="button"
                    tabindex="0"
                    on:keydown={(e) => e.key === 'Enter' && toggleFlip(i)}
                >
                    <div class="note-inner {flipped[i] ? 'is-flipped' : ''}">
                        <!-- FRONT -->
                        <div
                            class="note-front font-bold font-2xl {note.shape ===
                            'circle'
                                ? 'rounded-full'
                                : 'rounded-[3px]'}"
                            style="
                                    background: {note.bg};
                                    color: {note.textColor};
                                    font-size: 20px;
                                    line-height: 1.4;
                                    padding: {note.shape === 'circle'
                                ? '32px'
                                : '24px 28px'};
                                    box-shadow: 2px 4px 10px rgba(0,0,0,0.28), 0 1px 3px rgba(0,0,0,0.15);
                                "
                        >
                            <div
                                class="absolute inset-0 pointer-events-none z-[1]
                                        {note.shape === 'circle'
                                    ? 'rounded-full'
                                    : 'rounded-[3px]'}"
                                style="
                                        background-image: url('/assets/sheet.webp');
                                        background-size: cover; background-repeat: repeat;
                                        mix-blend-mode: multiply; opacity: 0.6;
                                    "
                            ></div>

                            {#each note.pins as pin}
                                <img
                                    src={pinSrc[pin.type]}
                                    alt="{pin.type} pin"
                                    class="absolute z-[5] {pin.size ||
                                        pinSize[pin.type]}"
                                    style="left: {pin.x}; top: {pin.y}; transform: translateX(-50%); rotate: {pin.rotate ||
                                        '0deg'}; opacity: {pin.opacity ||
                                        '0.9'};"
                                />
                            {/each}

                            <span class="relative z-[2]">{note.text}</span>
                        </div>

                        <!-- BACK -->
                        <div
                            class="note-back {note.shape === 'circle'
                                ? 'rounded-full'
                                : 'rounded-[3px]'}"
                            style="
                                    background: {note.bg};
                                    color: {note.textColor};
                                    font-size: 17px;
                                    font-weight: 500;
                                    line-height: 1.5;
                                    padding: {note.shape === 'circle'
                                ? '32px'
                                : '24px 28px'};
                                    box-shadow: 2px 4px 10px rgba(0,0,0,0.28), 0 1px 3px rgba(0,0,0,0.15);
                                    filter: brightness(0.92);
                                "
                        >
                            <div
                                class="absolute inset-0 pointer-events-none z-[1]
                                        {note.shape === 'circle'
                                    ? 'rounded-full'
                                    : 'rounded-[3px]'}"
                                style="
                                        background-image: url('/assets/sheet.webp');
                                        background-size: cover; background-repeat: repeat;
                                        mix-blend-mode: multiply; opacity: 0.6;
                                    "
                            ></div>

                            <span
                                class="relative z-[2] font-semibold text-xl
                                    text-left">{note.answer}</span
                            >
                        </div>
                    </div>
                </div>
            {/each}
        </div>
    </div>
</div>

<style>
    .scroll-strip {
        scrollbar-width: auto;
        -ms-overflow-style: auto;
    }
    .scroll-strip::-webkit-scrollbar {
        display: block;
        height: 12px;
    }
    .scroll-strip::-webkit-scrollbar-track {
        background: rgba(0, 0, 0, 0.1);
        border-radius: 6px;
        margin: 0 20px;
    }
    .scroll-strip::-webkit-scrollbar-thumb {
        background: #bfbfbf;
        border-radius: 6px;
        border: 2px solid #a06830;
    }
    .scroll-strip::-webkit-scrollbar-thumb:hover {
        background: #bfbfbf;
    }

    .note-flipper {
        perspective: 1000px;
    }

    .note-inner {
        width: 100%;
        height: 100%;
        position: relative;
        transform-style: preserve-3d;
        -webkit-transform-style: preserve-3d;
        transition: transform 0.55s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .note-inner.is-flipped {
        transform: rotateX(180deg);
    }

    .note-front,
    .note-back {
        position: absolute;
        inset: 0;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        transform: translateZ(0);
    }

    .note-back {
        transform: rotateX(180deg) translateZ(0);
    }
</style>
