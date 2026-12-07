class MonkeyIdHelper {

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
    }

    getUnderlayId(top, middle, bottom) {
        if (top == 5 || middle == 5 || bottom == 5) {
            return "UpgradeContainerT5";
        }
        else {
            return "UpgradeContainerBlue";
        }
    }
};


export default new MonkeyIdHelper()