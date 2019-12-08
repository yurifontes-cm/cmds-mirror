import React from 'react';
import {Spacing} from '@cmds/spacing';

const BoxGuidelines = (data) => {
    return (
        <Spacing childrenSize="base">
            <p>Boxes are used to build collections and are only to be used when there is an action associated that can be taken with the corresponding information. The content can be anything you like and can be of any width.</p>
            <p>Boxes always have a primary action and can be extended with supplemental actions (e.g. pin, share, create a campaign).</p>
            <p>When there is no direct action that can be taken from a set of information, consider other layout options.</p>
            <p>When creating a new collection, the Box container is the only required element in each Box. All other elements are optional.</p>
        </Spacing>
    );
};

export {BoxGuidelines};