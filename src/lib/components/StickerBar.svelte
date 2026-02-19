<script lang="ts">
    var stickerBar = ["","","","","","","","","",""]
</script>

<div id="stickerBar">
    {#each stickerBar as s}
        <div id="stickerSlot"></div>
    {/each}
</div>

<style>
    #stickerBar{
        position:absolute; 
        left: auto; 
        bottom:50px; 

        display:flex;
        width: auto;
        height: 75px; 

        background: #8B523C; 
        border-radius: 10px;
        border: #AE654F solid 4px;
    }

    #stickerSlot{
        margin: 7px;
        width: 55px; 
        height: 55px; 

        background: white; 
        border-radius: 10px; 
        border: white solid 4px;
    }
</style>