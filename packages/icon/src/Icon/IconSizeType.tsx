import React from 'react';

export type IconSize =
    | '8'
    | '16'
    | '20'
    | '24'
    | '28'
    | '32'
    | '40'
    | '64'
    | 'tiny'
    | 'small'
    | 'base'
    | 'medium'
    | 'x-large';

export interface Size {
    union: IconSize;
}

// This is here so we can force react docgen to generate a type
const NoOpComponent = (props: Size) => {
    return <div />;
};

export {NoOpComponent};
