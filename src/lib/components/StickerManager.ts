export const stickers = [
    {
        static: "/assets/Mnkey_Think.png",
        animated: "/assets/Monkey_think.gif"
    },
    {
        static: "/assets/Peace_Teeheeheeheeehee.png",
        animated: "/assets/Peace_sign.gif"
    },
    {
        static: "/assets/Thinker.png",
        animated: "/assets/Thinker.gif"
    },
    {
        static: "/assets/Shocked_Sparkachu.png",
        animated: "/assets/Surprised_Pika.gif"
    },
    {
        static: "/assets/Speed.png",
        animated: "/assets/Please_speed.gif"
    },
    {
        static: "/assets/Scummyduckknife.png",
        animated: "/assets/Duck_knife.gif"
    },
    {
        static: "/assets/Cooked sparky.png",
        animated: "/assets/Cooked.gif"
    },
    {
        static: "/assets/Stormby rabbit tomer.png",
        animated: "/assets/Time_rabbit.gif"
    },
    {
        static: "/assets/Laptop biter.png",
        animated: "/assets/Laptop_bite.gif"
    },
    {
        static: "/assets/Baby.png",
        animated: "/assets/AI_baby.gif"
    }
];

export var spraySticker = false;
export var changeSprayState = (state: boolean) => {
    spraySticker = state;
}

export var currentSticker = 0;
export var setSticker = (i: number) => {
    currentSticker = i;
}