import React from 'react';
import {Spacing} from '@cmds/spacing';

const ProgressGuidelines = (data) => {
    return (
        <Spacing childrenSize="base">
            <p>The Progress component can be used to display the loading progress of an action such as an upload. It can also be used to show the user’s progress in a flow.</p>
            <p>For loading states for small areas of text-based UI, use <a href="/#/skeleton-loader/">SkeletonLoader</a> instead.</p>
            <p>For full-page loading states, use <a href="/#/spinner/">Spinner</a> instead.</p>
        </Spacing>
    );
};

export {ProgressGuidelines};