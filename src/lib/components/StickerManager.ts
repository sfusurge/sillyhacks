export const stickers = [
    {
        static: "/assets/Mnkey_Think.webp",
        animated: "/assets/Monkey_think.gif",
        size: 70
    },
    {
        static: "/assets/Peace_Teeheeheeheeehee.webp",
        animated: "/assets/Peace_sign.gif",
        size: 70
    },
    {
        static: "/assets/Thinker.webp",
        animated: "/assets/Thinker.gif",
        size: 70
    },
    {
        static: "/assets/Shocked_Sparkachu.webp",
        animated: "/assets/Surprised_Pika.gif",
        size: 75
    },
    {
        static: "/assets/Speed.webp",
        animated: "/assets/Please_speed.gif",
        size: 75
    },
    {
        static: "/assets/Scummyduckknife.webp",
        animated: "/assets/Duck_knife.gif",
        size: 75
    },
    {
        static: "/assets/Cooked sparky.webp",
        animated: "/assets/Cooked.gif",
        size: 70
    },
    {
        static: "/assets/Stormby rabbit tomer.webp",
        animated: "/assets/Time_rabbit.gif",
        size: 60
    },
    {
        static: "/assets/Laptop biter.webp",
        animated: "/assets/Laptop_bite.gif",
        size: 80
    },
    {
        static: "/assets/Baby.webp",
        animated: "/assets/AI_baby.gif",
        size: 60
    }
];

export var spraySticker = true;
export var changeSprayState = (state: boolean) => {
    spraySticker = state;
}

export var currentSticker = 0;
export var setSticker = (i: number) => {
    currentSticker = i;
}