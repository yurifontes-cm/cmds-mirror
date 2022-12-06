import React from 'react';

interface TabFilterItem {
    label: string;
    supplementaryText?: string;
    id: string;
}
// This is here so we can force react docgen to generate a type
const NoOpComponent = (props: TabFilterItem) => {
    return <div />;
};

export {NoOpComponent, TabFilterItem};
