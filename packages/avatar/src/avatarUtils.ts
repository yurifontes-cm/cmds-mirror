/**
 * Returns true if value is a letter of the alphabet
 * @param string of text
 */
export const isAlpha = (char: string) => (/^[a-zA-Z]$/).exec(char);

/**
 * Returns true if value contains a character
 * @param string of text
 * @param string representing character
 */
export const valueIncludes = (value: string, character: string) => {
    return value.includes(character) ? true : false;
}

/**
 * Checks if value is lowercase
 * @param string of text
 */
export const isLowerCase = (value: string) => value === value.toLowerCase();

/**
 * Separates string into array of values based on a separator character
 * @param string of text
 * @param string representing character
 */
export const splitValueByCharacter = (value: string, character: string) => value.split(character);

/**
 * Returns first letter of each item in an array as a single string
 * @param string of text
 * @param string representing character
 */
export const getFirstLetters = (array: React.ReactNode[]) => array.map(arrayItem => arrayItem[0]).join('');


