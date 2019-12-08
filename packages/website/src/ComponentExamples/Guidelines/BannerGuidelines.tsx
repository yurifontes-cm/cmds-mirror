import React from 'react';
import {Spacing} from '@cmds/spacing';

const BannerGuidelines = (data) => {
    return (
        <Spacing childrenSize="base">
            <p>There are four types of banners.</p>
            <ul>
                <li><strong>Information:</strong> general information for the user</li>
                <li><strong>Success:</strong> confirmation that something has happened successfully</li>
                <li><strong>Caution:</strong> something needs attention/action</li>
                <li><strong>Error:</strong> something has gone wrong and needs attention</li>
            </ul>
        </Spacing>
    );
};

export {BannerGuidelines};