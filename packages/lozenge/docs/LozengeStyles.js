import React from 'react';
import {Lozenge} from '../../lozenge/src';
import '../../css-global/src/index.scss';
import '../src/Lozenge.scss';

const LozengeStyles = () => (
    <React.Fragment>
        <h3>Default styling</h3>
        <Lozenge>Developer</Lozenge>
        <h3 className="cmds-heading-title">Alongside text</h3>
        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-small cmds-grid--v-center">
            <div className="cmds-grid__item">
                This is the history of CMDS
            </div>
            <div className="cmds-grid__item">
                <Lozenge>Editor</Lozenge>
            </div>
        </div>
        <h3 className="cmds-heading-title">Alongside heading (larger text)</h3>
        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-small cmds-grid--v-center">
            <div className="cmds-grid__item">
                <h1 className="cmds-heading-headline--large">This is the history of CMDS</h1>
            </div>
            <div className="cmds-grid__item">
                <Lozenge>Editor</Lozenge>
            </div>
        </div>
        <h3 className="cmds-heading-title">Lozenges in a row</h3>
        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-large cmds-grid--v-center">
            <div className="cmds-grid__item">
                <Lozenge>Developer setting</Lozenge>
            </div>
            <div className="cmds-grid__item">
                <Lozenge>Campaign Monitor</Lozenge>
            </div>
            <div className="cmds-grid__item">
                <Lozenge>Email is not dead</Lozenge>
            </div>
            <div className="cmds-grid__item">
                <Lozenge>Eat your greens</Lozenge>
            </div>
            <div className="cmds-grid__item">
                <Lozenge>Australia Day</Lozenge>
            </div>
        </div>
    </React.Fragment>
);

export {LozengeStyles};
