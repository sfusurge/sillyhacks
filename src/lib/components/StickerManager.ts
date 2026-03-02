import { writable } from "svelte/store";


export const stickers = [
    {
        static: "/assets/Mnkey_Think.png",
        animated: "/assets/Monkey_think.gif",
        size: 70
    },
    {
        static: "/assets/Peace_Teeheeheeheeehee.png",
        animated: "/assets/Peace_sign.gif",
        size: 70
    },
    {
        static: "/assets/Thinker.png",
        animated: "/assets/Thinker.gif",
        size: 70
    },
    {
        static: "/assets/Shocked_Sparkachu.png",
        animated: "/assets/Surprised_Pika.gif",
        size: 75
    },
    {
        static: "/assets/Speed.png",
        animated: "/assets/Please_speed.gif",
        size: 75
    },
    {
        static: "/assets/Scummyduckknife.png",
        animated: "/assets/Duck_knife.gif",
        size: 75
    },
    {
        static: "/assets/Cooked sparky.png",
        animated: "/assets/Cooked.gif",
        size: 70
    },
    {
        static: "/assets/Stormby rabbit tomer.png",
        animated: "/assets/Time_rabbit.gif",
        size: 60
    },
    {
        static: "/assets/Laptop biter.png",
        animated: "/assets/Laptop_bite.gif",
        size: 80
    },
    {
        static: "/assets/Baby.png",
        animated: "/assets/AI_baby.gif",
        size: 60
    }
];

export const spraySticker = writable(true);
export const currentSticker = writable(0);

export const changeSprayState = (state: boolean) => spraySticker.set(state);
export const setSticker = (i: number) => currentSticker.set(i);