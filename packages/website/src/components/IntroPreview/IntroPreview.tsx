import React, {useEffect, useState} from 'react';
import './IntroPreview.css';
import {Lozenge} from '@cmds/lozenge';
import {Positioner} from '../Positioner';
import {Spacing} from '@cmds/spacing';

interface IntroPreviewProps {
    children: React.ReactNode;
}
const IntroPreview = ({children}: IntroPreviewProps) => {
    return (
        <div className="cmds-docs-intro-preview">
            <Positioner top="0px" right="0px" layer={8}>
                <Spacing inside="small">
                    <Lozenge appearance="dark" isUppercase={false}>
                        Preview
                    </Lozenge>
                </Spacing>
            </Positioner>
            {children}
        </div>
    );
};

export {IntroPreview};
