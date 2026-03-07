<script>
    import Frame from "$lib/components/Frame.svelte";
    import About from "$lib/components/About.svelte";
    import Workshops from "$lib/components/Workshops.svelte";
    import DateCard from "$lib/components/DateCard.svelte";
    import CircleCard from "$lib/components/CircleCard.svelte";
    import MentorCard from "$lib/components/MentorCard.svelte";
</script>

<div class="bg relative xl:flex xl:flex-col xl:items-center" style="">
    <div class="hidden xl:block contentcanvas">
        <div class="absolute z-10 About">
            <About />
        </div>

        <div class="absolute z-10 Workshops" style="">
            <Workshops />
        </div>

        <div class="absolute z-10 DateCard" style="">
            <DateCard />
        </div>

        <div class="absolute z-10 CircleCard" style="">
            <CircleCard />
        </div>

        <div class="absolute z-10 MentorCard" style="">
            <MentorCard />
        </div>
    </div>
</div>

<style>
    .contentcanvas {
        position: relative;
        width: 100%;
        max-width: 100%;

        margin: auto;
        flex-shrink: 0;
        min-height: 800px;

        display: flex;
        align-items: center;
        overflow: hidden;
    }

    @media (max-width: 400px) {
        .About {
            scale: 0.8;
        }
    }

    @media (max-width: 475px) {
        .About {
            scale: 0.85;
        }

        .Workshops {
            scale: 0.85;
        }

        .DateCard {
            scale: 0.85;
        }
    }

    @media (max-width: 850px) {
        .contentcanvas {
            display: flex;
            flex-direction: column;
            height: fit-content;
            gap: 2.5rem;

            padding-top: 5rem;
            padding-bottom: 10rem;
        }

        .contentcanvas > * {
            display: block;
            position: static;
        }
    }

    @media (min-width: 850px) {
        .contentcanvas {
            max-width: 850px;
            height: 950px;
        }

        .About {
            top: 75px;
            left: 60px;
        }

        .Workshops {
            left: 425px;
            top: 50px;
        }

        .DateCard {
            left: 425px;
            top: 415px;
        }

        .CircleCard {
            left: 55px;
            top: 540px;
        }

        .MentorCard {
            left: 450px;
            top: 670px;
        }
    }

    @media (min-width: 1300px) {
        .contentcanvas {
            max-width: 1400px;
        }
        .About {
            left: 113px;
        }

        .Workshops {
            left: 525px;
            top: 50px;
        }

        .DateCard {
            left: 550px;
            top: 415px;
        }

        .CircleCard {
            left: 925px;
            top: 340px;
        }

        .MentorCard {
            left: 980px;
            top: 120px;
        }
    }
</style>
