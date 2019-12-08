import React from 'react';
import {Spacing} from '@cmds/spacing';

const TabsGuidelines = (data) => {
    return (
        <Spacing childrenSize="base">
            <p>Tabs should group similar information on the same page. Tab labels should clearly and simply describe the associated tab’s content, setting user expectations for what is within the tab. Tab labels should not consist of anything other than text.</p>
            <p>Any content can be included inside of a tab.</p>
        </Spacing>
    );
};

export {TabsGuidelines};