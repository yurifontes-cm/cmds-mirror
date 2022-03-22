import React, {useEffect, useState} from 'react';
import './ContentList.css';

interface ContentList {
    id?: string;
    items: React.ReactNode[];
}

const ContentList = ({items, id}: ContentList) => {
    return (
        <ul className="cmds-docs-content-list cmds-docs-styled-links">
            {items.map((item, index) => {
                return (
                    <React.Fragment key={`${id}-${index}`}>
                        {React.cloneElement(item as React.ReactElement, {
                            className: 'cmds-docs-content-list__item',
                            key: index,
                        })}
                    </React.Fragment>
                );
            })}
        </ul>
    );
};

export {ContentList};
