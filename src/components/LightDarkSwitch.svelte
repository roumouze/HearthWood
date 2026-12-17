<script lang="ts">
import { DARK_MODE, LIGHT_MODE } from "@constants/constants.ts";
import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import Icon from "@iconify/svelte";
import { getStoredTheme, setTheme } from "@utils/setting-utils.ts";
import { onMount } from "svelte";
import type { LIGHT_DARK_MODE } from "@/types/config.ts";

let mode: LIGHT_DARK_MODE = DARK_MODE;

onMount(() => {
	mode = getStoredTheme();
});

function switchScheme(newMode: LIGHT_DARK_MODE) {
	mode = newMode;
	setTheme(newMode);
}

function toggleScheme() {
	switchScheme(mode === DARK_MODE ? LIGHT_MODE : DARK_MODE);
}

function showPanel() {
	const panel = document.querySelector("#light-dark-panel");
	panel?.classList.remove("float-panel-closed");
}

function hidePanel() {
	const panel = document.querySelector("#light-dark-panel");
	panel?.classList.add("float-panel-closed");
}
</script>

<div class="relative z-50" role="menu" tabindex="-1" on:mouseleave={hidePanel}>
    <button
        aria-label={mode === DARK_MODE ? "Switch to Hearth Morning theme" : "Switch to Moonlit Forest theme"}
        title={mode === DARK_MODE ? "Moonlit Forest (click for Hearth Morning)" : "Hearth Morning (click for Moonlit Forest)"}
        role="menuitem"
        class="relative btn-plain scale-animation rounded-lg h-11 w-11 active:scale-90"
        id="scheme-switch"
        on:click={toggleScheme}
        on:mouseenter={showPanel}
    >
        <div class="absolute transition-opacity" class:opacity-0={mode !== LIGHT_MODE}>
            <Icon icon="material-symbols:wb-sunny-outline-rounded" class="text-[1.25rem]"></Icon>
        </div>
        <div class="absolute transition-opacity" class:opacity-0={mode !== DARK_MODE}>
            <Icon icon="material-symbols:dark-mode-outline-rounded" class="text-[1.25rem]"></Icon>
        </div>
    </button>

    <div id="light-dark-panel" class="hidden lg:block absolute transition float-panel-closed top-11 -right-2 pt-5">
        <div class="card-base float-panel p-2">
            <button
                class="flex transition whitespace-nowrap items-center !justify-start w-full btn-plain scale-animation rounded-lg h-9 px-3 font-medium active:scale-95 mb-0.5"
                class:current-theme-btn={mode === DARK_MODE}
                on:click={() => switchScheme(DARK_MODE)}
            >
                <Icon icon="material-symbols:dark-mode-outline-rounded" class="text-[1.2rem] mr-2.5"></Icon>
                {i18n(I18nKey.darkMode)}
            </button>
            <button
                class="flex transition whitespace-nowrap items-center !justify-start w-full btn-plain scale-animation rounded-lg h-9 px-3 font-medium active:scale-95"
                class:current-theme-btn={mode === LIGHT_MODE}
                on:click={() => switchScheme(LIGHT_MODE)}
            >
                <Icon icon="material-symbols:wb-sunny-outline-rounded" class="text-[1.2rem] mr-2.5"></Icon>
                {i18n(I18nKey.lightMode)}
            </button>
        </div>
    </div>
</div>
