import React from 'react';
import {Spacing} from '@cmds/spacing';

const ModalGuidelines = (data) => {
    return (
        <Spacing childrenSize="base">
            <p>The Modal can be built with different sizes and anatomy to best fit the amount of content you have. It should never completely cover the screen it belongs to.</p>
            <p>The Modal must be triggered by user interaction, but should never be triggered from another modal – a modal should never appear inside of another modal.</p>
        </Spacing>
    );
};

export {ModalGuidelines};