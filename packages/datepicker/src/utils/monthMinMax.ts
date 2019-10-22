const minMax = (min, max) => (value) => {
    if (value > max) {
        return min;
    }

    if (value < min) {
        return max;
    }

    return value;
};

export const monthMinMax = minMax(0, 11);
