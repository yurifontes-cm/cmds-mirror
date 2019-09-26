import React from 'react';
import {Spacing} from '@cmds/spacing';

const SpinnerGuidelines = (data) => {
    return (
        <Spacing childrenSize="base">
            <p>The Spinner component is used for the loading state of full pages or of large areas of a page (e.g. the content area beneath a header).</p>
            <p>For loading states for small areas of text-based UI, use <a href="/#/skeleton-loader/">SkeletonLoader</a> instead.</p>
            <p>For displaying progress of an action or flow, use <a href="/#/progress/">Progress</a> instead.</p>
        </Spacing>
    );
};

export {SpinnerGuidelines};