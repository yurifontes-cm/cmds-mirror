import React from 'react';
import {Spacing} from '@cmds/spacing';

const StepsGuidelines = (data) => {
    return (
        <Spacing childrenSize="base">
            <p>The style of the counter will be different depending on its status.</p>
            <p>Also the counter will be ticked when it has the completed status.</p>
        </Spacing>
    );
};

export {StepsGuidelines};
