class MonkeyIdHelper {

    formatStr(idx, name) {
        return (idx + 1) % 5 === 0
            ? "T5_" + name
            : name;
    }

    getUnderlayImage(idx, upgrades) {
        const row = Math.floor(idx / 5);
        const tier = (idx % 5) + 1;

        const currentUpgrade = upgrades[row];

        // Already selected upgrades should remain active
        if (currentUpgrade >= tier) {
            return this.formatStr(idx, "Active");
        }

        // Check whether another path has reached tier 3
        const hasHighTierOtherPath = upgrades.some(
            (upgrade, i) => i !== row && upgrade > 2
        );

        // Only disable tiers 3-5 of other paths
        if (hasHighTierOtherPath && tier > 2) {
            return this.formatStr(idx, "Disabled");
        }

        // Check whether both other paths have upgrades
        const otherRowsWithUpgrades = upgrades.filter(
            (upgrade, i) => i !== row && upgrade >= 1
        ).length;

        if (otherRowsWithUpgrades === 2) {
            return this.formatStr(idx, "Disabled");
        }

        return this.formatStr(idx, "Neutral");
    }

    getImgId(top, middle, bottom) {
        if (top > middle && top > bottom) {
            return top + "00";
        }
        else if (middle > top && middle > bottom) {
            return "0" + middle + "0";
        }
        else {
            return "00" + bottom;
        }
    };
};


export default new MonkeyIdHelper()