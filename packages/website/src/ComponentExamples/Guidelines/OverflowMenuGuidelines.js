import React from 'react';
import {Spacing} from '@cmds/spacing';

const OverflowMenuGuidelines = (data) => {
    return (
        <Spacing childrenSize="base">
            <p>An Overflow menu contains additional actions available to the user, and are usually infrequent or dangerous actions such as “duplicate” or “delete”. An Overflow menu shouldn’t be used for navigation.</p>
        </Spacing>
    );
};

export {OverflowMenuGuidelines};