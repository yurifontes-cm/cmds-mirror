import React from 'react';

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
export const getFirstLetters = (array: React.ReactNode[]) => array.map((arrayItem: any) => arrayItem[0]).join('');

/**
 * Filters and returns initials based on a given string
 * @param string of text
 */
export const getNameInitials = (name: string) => {
    if (!name) {
        return '';
    }

    const names = name.trim().split(' ');
    const firstInitial = names[0].charAt(0);

    if (!isAlpha(firstInitial)) {
        return '';
    }

    if (names.length > 1) {
        const initialLimit = 2;
        const lastName = name.substr(name.indexOf(' ')).trim();
        const lastInitial = lastName.charAt(0);

        const showTwoInitials = `${firstInitial}${lastInitial}`.toUpperCase();

        const getInitials = () => {
            if (isLowerCase(lastInitial)) {
                return `${firstInitial}`.toUpperCase() + `${lastInitial}`;
            }

            if (valueIncludes(lastName, '-') && valueIncludes(lastName, ' ')) {
                const splitBySpace = splitValueByCharacter(lastName, ' ');
                const splitNameInitials = getFirstLetters(splitBySpace);

                return (splitBySpace.length <= initialLimit)
                    ? `${firstInitial}${splitNameInitials}`.toUpperCase()
                    : showTwoInitials;
            }

            if (valueIncludes(lastName, '-')) {
                const hyphenatedLastName = splitValueByCharacter(lastName, '-');
                const hyphenatedInitials = getFirstLetters(splitValueByCharacter(lastName, '-'));

                return (hyphenatedLastName.length <= initialLimit)
                    ? `${firstInitial}`.toUpperCase() + `${hyphenatedInitials}`
                    : showTwoInitials;
            }

            if (valueIncludes(lastName, ' ')) {
                const multiLastName = splitValueByCharacter(lastName, ' ');
                const multiLastNameInitials = getFirstLetters(multiLastName);
                const multiLastInitial = multiLastName[multiLastName.length - 1].charAt(0);
                const hasInitialsNonAlpha = multiLastName.some(arrayItem => !isAlpha(arrayItem.charAt(0)));

                if (hasInitialsNonAlpha) {
                    return '';
                }

                return (multiLastName.length <= initialLimit)
                    ? `${firstInitial}${multiLastNameInitials}`.toUpperCase()
                    : `${firstInitial}${multiLastInitial}`.toUpperCase();
            }

            return showTwoInitials;
        }

        return getInitials();
    }

    return firstInitial.toUpperCase();
};