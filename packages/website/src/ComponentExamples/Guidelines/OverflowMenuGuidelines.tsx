import React from 'react';
import {Spacing} from '@cmds/spacing';

const OverflowMenuGuidelines = (data) => {
    return (
        <Spacing childrenSize="base">
            <p>An Overflow menu contains additional actions available to the user, and are usually infrequent or dangerous actions such as “duplicate” or “delete”. An Overflow menu shouldn’t be used for navigation.</p>
            <p>When an Overflow menu item contains an icon, all other items in the same menu must also have an icon.</p>
        </Spacing>
    );
};

export {OverflowMenuGuidelines};