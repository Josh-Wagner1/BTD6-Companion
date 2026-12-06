function getIdFromUpgrades(top, middle, bottom) {
    if (top > middle && top > bottom) {
        return top + "00";
    }
    else if (middle > top && middle > bottom) {
        return "0" + middle + "0";
    }
    else {
        return "00" + bottom;
    }
}