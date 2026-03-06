<script>
    export let notes = [
        {
            id: 1,
            text: 'What is SillyHacks?',
            answer: 'SillyHacks is a 12-hour hackathon where people people build things very quickly in that short span of time. At SillyHacks specifically, we celebrate not just polished and impressive projects, but also fun, chaotic, and unhinged ones. There will be prizes. There will be food. There will be workshops. There will be fun side events. You should come!',
            bg: 'white',
            textColor: '#2d7a3a',
            top: '14%',
            left: '4%',
            width: '32%',
            height: '67%',
            rotation: '-4deg',
            shape: 'rect',
            pins: [{ type: 'blue', x: '40%', y: '14px' }],
        },
        {
            id: 2,
            text: 'Is SillyHacks beginner-friendly?',
            answer: 'SillyHacks is absolutely beginner friendly. We’ll have resources and mentors available throughout the day to help you get up to speed or unstuck. No experience needed — just a willingness to make something silly!',
            bg: '#4caf6e',
            textColor: '#1a3a24',
            top: '20%',
            left: '24%',
            width: '16.9%',
            height: '19.8%',
            rotation: '5deg',
            shape: 'rect',
            pins: [
                {
                    type: 'blue-ribbon',
                    x: '0',
                    y: '-12px',
                    rotate: '-18.47deg',
                    size: 'w-[55px] h-[25px]',
                },
            ],
        },
        {
            id: 3,
            text: 'How many people can be on a team?',
            answer: "We ask that you have no more than 4 people in a team. It's the ideal size to ensure everyone can contribute significantly and collaborate effectively.",
            bg: '#f5d76e',
            textColor: '#5a3e00',
            top: '8%',
            left: '44%',
            width: '13.8%',
            height: '28.9%',
            rotation: '-13deg',
            shape: 'rect',
            pins: [
                {
                    type: 'yellow-ribbon',
                    x: '50%',
                    y: '-18px',
                    rotate: '-20deg',
                },
                { type: 'yellow', x: '0%', y: '60%', rotate: '-20deg' },
            ],
        },
        {
            id: 4,
            text: 'Where and when will SillyHacks be?',
            answer: 'SillyHacks will take place on April 1, 2026 from 8:30 AM to 8:00 PM at Simon Fraser University, Burnaby campus. The exact room locations are still being finalized.',
            bg: 'white',
            textColor: '#1a4fa3',
            top: '4%',
            left: '69%',
            width: '16%',
            height: '33.4%',
            rotation: '4.37deg',
            shape: 'rect',
            pins: [{ type: 'blue', x: '40%', y: '14px' }],
        },
        {
            id: 9,
            text: 'What should I bring? (Besides my silliest ideas!)',
            answer: "You should bring your laptop, charger, and any other tech essentials you need for coding and designing. We will not be providing any hardware, so please bring those materials if you’d like to work on a hardware project! Don't forget to bring an ID and your QR code for registration. It's also a good idea to have a water bottle to stay hydrated and a notebook for jotting down ideas.",
            bg: '#8b68d4',
            textColor: 'white',
            top: '60%',
            left: '3%',
            width: '17.1%',
            height: '19.9%',
            rotation: '-27deg',
            shape: 'rect',
            pins: [
                { type: 'star', x: '50%', y: '-10px', rotate: '27deg' },
                { type: 'blue-ribbon', x: '94%', y: '8%', rotate: '39deg' },
            ],
        },
        {
            id: 5,
            text: 'Will there be food at SillyHacks?',
            answer: 'Yes, lunch and dinner will be provided to all hackers. There will also be snacks distributed throughout the event.',
            bg: '#f5d76e',
            textColor: '#5a3e00',
            top: '45%',
            left: '31%',
            width: '11.3%',
            height: '15.3%',
            rotation: '-5.81deg',
            shape: 'rect',
            pins: [],
        },
        {
            id: 6,
            text: 'Can I work on a previous project?',
            answer: 'We ask that you start from scratch. We will only accept new, silly ideas and we will not accept projects with code written before the official start to the hacking period.',
            bg: '#4ec4c4',
            textColor: '#0d3535',
            top: '43%',
            left: '51%',
            width: '11.3%',
            height: '15.3%',
            rotation: '11.14deg',
            shape: 'rect',
            pins: [{ type: 'yellow', x: '50%', y: '-12px' }],
        },
        {
            id: 7,
            text: 'What are the tracks at SillyHacks?',
            answer: 'The SillyHacks tracks will be announced all on the day of the event. You can reasonably expect them to be very silly.',
            bg: '#e8b4e8',
            textColor: '#4a1a6a',
            top: '43%',
            left: '69%',
            width: '13.8%',
            height: '28.9%',
            rotation: '1.67deg',
            shape: 'rect',
            pins: [{ type: 'blue', x: '40%', y: '14px' }],
        },
        {
            id: 8,
            text: 'How much does it cost to participate?',
            answer: 'SillyHacks is free to attend. It will cost you and your team $0 to show up and make something silly.',
            bg: '#e84040',
            textColor: 'white',
            top: '50%',
            left: '86%',
            width: '10.9%',
            height: '14.7%',
            rotation: '-6.63deg',
            shape: 'rect',
            pins: [],
        },
        // {
        //     id: 14,
        //     text: 'Where will we submit our projects?',
        //     answer: 'Projects are submitted via Devpost — link provided at the event.',
        //     bg: '#e87090',
        //     textColor: '#3a0015',
        //     top: '82%',
        //     left: '14%',
        //     width: '11.3%',
        //     height: '15.3%',
        //     rotation: '-13.62deg',
        //     shape: 'rect',
        //     pins: [],
        // },
        {
            id: 10,
            text: 'What if I don’t have a team?',
            answer: "No worries at all! SillyHacks is a fantastic place to meet new people and form teams. We'll have a team formation session after the opening presentation, so stay after to mingle and find your perfect match of skills and interests. Alternatively, we will also have a team formation channel on our Discord.",
            bg: '#a8c8f0',
            textColor: '#0d2a4a',
            top: '66%',
            left: '26%',
            width: '11.3%',
            height: '15.3%',
            rotation: '4deg',
            shape: 'rect',
            pins: [],
        },
        {
            id: 11,
            text: 'How many people can be on a team?',
            answer: "We ask that you have no more than 4 people in a team. It's the ideal size to ensure everyone can contribute significantly and collaborate effectively.",
            bg: '#4caf6e',
            textColor: '#1a3a24',
            top: '64%',
            left: '44%',
            width: '11.3%',
            height: '15.3%',
            rotation: '-19.01deg',
            shape: 'rect',
            pins: [],
        },
        {
            id: 12,
            text: 'Is there a theme to the hackathon?',
            answer: 'SillyHacks has no theme as we want participants to have complete creative freedom to build anything they’re excited about without any strict constraints. However, we ask that your projects are fun and align with the spirit of SillyHacks!',
            bg: '#5ab4f0',
            textColor: '#0d2a4a',
            top: '72%',
            left: '57%',
            width: '16.5%',
            rotation: '0deg',
            shape: 'circle',
            pins: [
                { type: 'blue-ribbon', x: '50%', y: '-12px', rotate: '-10deg' },
                { type: 'yellow', x: '8%', y: '12%', rotate: '-24deg' },
            ],
        },
        {
            id: 13,
            text: 'What kind of workshops, talks, and activities will there be?',
            answer: 'We’re currently cooking up the lineup of events throughout the day and we’ll be releasing the full schedule before the hackathon. Keep an eye on our Discord and Instagram so you’re the first to know!',
            bg: '#f0956a',
            textColor: '#3a1500',
            top: '76%',
            left: '76%',
            width: '21.9%',
            height: '14%',
            rotation: '0deg',
            shape: 'rect',
            pins: [
                {
                    type: 'yellow-ribbon',
                    x: '96%',
                    y: '10%',
                    rotate: '43.22deg',
                },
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
        blue: 'w-7 h-4',
        'blue-ribbon': 'w-14 h-6',
        'yellow-ribbon': 'w-11 h-4',
        star: 'w-8 h-8',
        yellow: 'w-10 h-8',
    };

    // Track which notes are flipped
    let flipped = {};

    function toggleFlip(id) {
        flipped = { ...flipped, [id]: !flipped[id] };
    }
</script>

<div
    class="min-h-screen w-full flex items-center justify-center overflow-x-scroll overflow-y-auto md:items-center md:overflow-y-hidden md:overflow-x-auto"
>
    <!-- Cork board -->
    <div
        class="bg-[#c68642] relative flex-shrink-0 rounded-2xl w-[92vw] h-auto min-h-[90vh] md:w-[80vw] md:h-[60vh] rotate-[-2.63deg] rotate-0 origin-center transform-gpu overflow-x-hidden lg:scale-100 md:scale-90 scale-75 lg:mt-0 md:mt-0 mt-40"
        style="
            box-shadow:
                0 8px 32px rgba(0,0,0,0.45),
                0 2px 8px rgba(0,0,0,0.3),
                inset 0 1px 0 rgba(255,255,255,0.15),
                inset 0 -2px 6px rgba(0,0,0,0.2);
        "
    >

            <div
               class="absolute flex items-center justify-center z-10 text-white font-black tracking-widest text-base px-2 py-4 rounded-l-sm w-[32px] h-[120px]"
                style="
                    right: 0.5rem;
                    top: 50%;
                    transform: translateY(-50%);
                    writing-mode: vertical-lr;
                    text-orientation: mixed;
                    background: #2a8a3a;
                    box-shadow: -2px 0 6px rgba(0,0,0,0.3);
                "
            >
                FAQ SECTION
            </div>

        <!-- Bottom-right protruding rectangle -->
        <div
            class="absolute z-[1] w-[92px] h-[280px] rounded-[12px] top-0 right-[-20px]"
            style="background-color: #a06830;"
        >
            <div
                class="absolute inset-0 z-[1] pointer-events-none rounded-2xl"
                style="
                    background-image: url('/assets/texture_coarse.webp');
                    background-size: cover;
                    background-repeat: repeat;
                    mix-blend-mode: multiply;
                    opacity: 0.9;
                    "
            ></div>
        </div>

        <!-- Top-left protruding rectangle -->
        <div
            class="absolute z-[1] w-[92px] h-[280px] rounded-[12px] bottom-0 left-[-20px]"
            style="background-color: #a06830;"
        >
            <div
                class="absolute inset-0 z-[1] pointer-events-none rounded-2xl"
                style="
                    background-image: url('/assets/texture_coarse.webp');
                    background-size: cover;
                    background-repeat: repeat;
                    mix-blend-mode: multiply;
                    opacity: 0.9;
                "
            ></div>
        </div>

        <!-- Inner surface: clipped to rounded corners -->
        <div
            class="bg-[#a06830] absolute inset-0 rounded-2xl md:overflow-hidden overflow-y-auto z-[2]"
        >
            <!-- Texture overlay -->
            <div
                class="absolute inset-0 z-[1] pointer-events-none"
                style="
                    background-image: url('/assets/texture_coarse.webp');
                    background-size: cover;
                    background-repeat: repeat;
                    mix-blend-mode: multiply;
                    opacity: 0.9;
                "
            ></div>

            <!-- FAQ tab on right edge -->
            

            <!-- Notes -->
             <div class="hidden md:block">
                {#each notes as note (note.id)}
                    <!-- Flip container -->
                    <div
                        class="note-flipper absolute z-[4] cursor-pointer hover:z-20
                        hover:scale-125 transition-transform duration-200 ease-out
                            {note.shape === 'circle' ? 'note-circle' : 'note-rect'}"
                        style="
                            top: {note.top};
                            left: {note.left};
                            width: {note.width};
                            {note.shape === 'circle'
                            ? `aspect-ratio: 1 / 1;`
                            : `height: ${note.height};`}
                            transform: rotate({note.rotation});
                        "
                        on:click={() => toggleFlip(note.id)}
                        role="button"
                        tabindex="0"
                        on:keydown={(e) => e.key === 'Enter' && toggleFlip(note.id)}
                    >
                        <div
                            class="note-inner {flipped[note.id]
                                ? 'is-flipped'
                                : ''}"
                        >
                            <!-- FRONT: question -->
                            <div
                                class="note-front font-semibold {note.shape ===
                                'circle'
                                    ? 'rounded-full'
                                    : 'rounded-[3px]'}"
                                style="
                                    background: {note.bg};
                                    color: {note.textColor};
                                    font-size: 15px;
                                    line-height: 1.4;
                                    padding: {note.shape === 'circle'
                                    ? '22px'
                                    : '14px 16px'};
                                    box-shadow: 2px 4px 10px rgba(0,0,0,0.28), 0 1px 3px rgba(0,0,0,0.15);
                                "
                            >
                                <!-- Texture -->
                                <div
                                    class="absolute inset-0 pointer-events-none z-[1]
                                        {note.shape === 'circle'
                                        ? 'rounded-full'
                                        : 'rounded-[3px]'}"
                                    style="
                                        background-image: url('/assets/sheet.webp');
                                        background-size: cover;
                                        background-repeat: repeat;
                                        mix-blend-mode: multiply;
                                        opacity: 0.6;
                                    "
                                ></div>

                                <!-- Pins — each with its own x/y position -->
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

                            <!-- BACK: answer — counter-rotated so text reads correctly after flip -->
                            <div
                                class="note-back {note.shape === 'circle'
                                    ? 'rounded-full'
                                    : 'rounded-[3px]'}"
                                style="
                                    background: {note.bg};
                                    color: {note.textColor};
                                    font-size: 14px;
                                    font-weight: 600;
                                    line-height: 1.4;
                                    padding: {note.shape === 'circle'
                                    ? '22px'
                                    : '14px 16px'};
                                    box-shadow: 2px 4px 10px rgba(0,0,0,0.28), 0 1px 3px rgba(0,0,0,0.15);
                                    filter: brightness(0.92);
                                "
                            >
                                <!-- Texture -->
                                <div
                                    class="absolute inset-0 pointer-events-none z-[1]
                                        {note.shape === 'circle'
                                        ? 'rounded-full'
                                        : 'rounded-[3px]'}"
                                    style="
                                        background-image: url('/assets/sheet.webp');
                                        background-size: cover;
                                        background-repeat: repeat;
                                        mix-blend-mode: multiply;
                                        opacity: 0.6;
                                    "
                                ></div>

                                <span class="relative z-[2]">{note.answer}</span>
                            </div>
                        </div>
                    </div>
                {/each}
            </div>

            <div class="block md:hidden p-4 space-y-4">
                {#each notes as note (note.id)}
                    <div class=" scale-85 note-flipper relative z-10 cursor-pointer" on:click={() => toggleFlip(note.id)} role="button" tabindex="0" on:keydown={(e) => e.key === 'Enter' && toggleFlip(note.id)}>
                        <div class="note-inner" class:is-flipped={flipped[note.id]}>
                            <div class="note-front rounded-lg overflow-hidden" style="background: {note.bg}; color: {note.textColor}; padding: 14px; box-shadow: 2px 4px 10px rgba(0,0,0,0.18); min-height: 72px; display:flex; align-items:center; justify-content:center;">
                                <div class="relative w-full">
                                    <div class="absolute right-2 top-2 flex space-x-1">
                                        {#each note.pins as pin}
                                            <img src={pinSrc[pin.type]} alt="{pin.type} pin" class={pin.size || pinSize[pin.type]} style="transform: rotate({pin.rotate || '0deg'}); opacity: {pin.opacity || '0.9'};" />
                                        {/each}
                                       </div>
                                    <div class="relative z-10 text-center">{note.text}</div>
                                </div>
                            </div>
                            <div class="note-back rounded-lg" style="background: {note.bg}; color: {note.textColor}; padding: 14px; box-shadow: 2px 4px 10px rgba(0,0,0,0.18);">
                                {note.answer}
                            </div>
                        </div>
                    </div>
                {/each}
            </div>

        </div>
    </div>
</div>
