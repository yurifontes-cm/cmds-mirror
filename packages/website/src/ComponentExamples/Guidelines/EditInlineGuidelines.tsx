import React from 'react';
import {Spacing} from '@cmds/spacing';

const EditInlineGuidelines = (data) => {
    return (
        <Spacing childrenSize="base">
            <p>EditInline should only be used for the purpose of quickly updating a text value that appears on the page. Usually this is an important piece of text such as a custom name or identifier.</p>
        </Spacing>
    );
};

export {EditInlineGuidelines};