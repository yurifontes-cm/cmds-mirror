import React, {useEffect, useState} from 'react';
import './IntroPreview.css';
import {Positioner} from '../Positioner';

interface IntroPreviewProps {
    children: React.ReactNode;
}
const IntroPreview = ({children}: IntroPreviewProps) => {
    return (
        <div className="cmds-docs-intro-preview">
            <Positioner top="0px" right="0px" layer={8}>
                <div className="cmds-docs-intro-preview__inner">
                    <div className="cmds-docs-intro-preview__lozenge">Preview</div>
                </div>
            </Positioner>
            {children}
        </div>
    );
};

export {IntroPreview};
