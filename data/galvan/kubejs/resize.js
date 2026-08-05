const GALVAN = 'grave.htaliens:galvan';
const GALVAN_KEY = 'galvan_commands';
const ITEM_SCALE = 1.0;
const STATE = 'resize';


function isGalvanForm(player) {
    try {
        return palladium.superpowers.hasSuperpower(player, GALVAN)
            || palladium.abilities.isEnabled(player, GALVAN, GALVAN_KEY);
    } catch (e) {
        try {
            return String(palladium.powers.getPowerIds(player)).includes(GALVAN);
        } catch (e2) {
            return false;
        }
    }
}

function setItemScale(server, player, scale) {
    server.runCommandSilent(
        `execute as ${player.getGameProfile().getName()} run scale set pehkui:held_item ${scale}`
    );
}

PlayerEvents.tick(event => {
    const player = event.player;
    const isGalvan = isGalvanForm(player);
    const wasGalvan = player.persistentData.getBoolean(STATE);

    if (isGalvan) {
        if (!wasGalvan) {
            player.persistentData.putBoolean(STATE, true);
        }
        setItemScale(event.server, player, ITEM_SCALE);
    } else if (wasGalvan) {
        setItemScale(event.server, player, 1);
        player.persistentData.putBoolean(STATE, false);
    }
});
