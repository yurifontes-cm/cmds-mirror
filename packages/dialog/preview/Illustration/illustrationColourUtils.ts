export enum CustomerType {
    Agency = 'Agency',
    Direct = 'Direct',
}

const MEDIUM_GREY = '#BEBEC2';
const DARK_GREY = '#5D5D65';

export const getAccentColor50Percent = (baseColor: string, customerType?: CustomerType) => {
    return customerType === CustomerType.Agency ? MEDIUM_GREY : baseColor;
};

export const getAccentColor100Percent = (baseColor: string, customerType?: CustomerType) => {
    return customerType === CustomerType.Agency ? DARK_GREY : baseColor;
};
