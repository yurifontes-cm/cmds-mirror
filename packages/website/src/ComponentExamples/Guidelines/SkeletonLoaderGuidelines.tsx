import React from 'react';
import {Spacing} from '@cmds/spacing';

const SkeletonLoaderGuidelines = (data) => {
    return (
        <Spacing childrenSize="base">
            <p>The SkeletonLoader component as the loading state of text-based UI. As it is a placeholder and will only be seen for a very brief period of time, it should have enough rows to roughly represent the loaded UI, but it does not need to have each row exactly the same widths as the UI that will load in its place.</p>
            <p>For full-page loading states, use <a href="/#/spinner/">Spinner</a> instead.</p>
            <p>For displaying progress of an action or flow, use <a href="/#/progress/">Progress</a> instead.</p>
        </Spacing>
    );
};

export {SkeletonLoaderGuidelines};