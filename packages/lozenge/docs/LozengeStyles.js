import React from 'react';
import {Lozenge} from '../../lozenge/src';
import '../../css-global/src/index.scss';
import '../src/Lozenge.scss';

const LozengeStyles = () => (
    <div>
        <h3>Default styling</h3>
        <Lozenge>Developer</Lozenge>
        <h3>Alongside text</h3>
        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-small cmds-grid--v-center">
            <div className="cmds-grid__item">
                This is the history of CMDS
            </div>
            <div className="cmds-grid__item">
                <Lozenge>Editor</Lozenge>
            </div>
        </div>
        <h3>Alongside heading (larger text)</h3>
        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-small cmds-grid--v-center">
            <div className="cmds-grid__item">
                <h1>This is the history of CMDS</h1>
            </div>
            <div className="cmds-grid__item">
                <Lozenge>Editor</Lozenge>
            </div>
        </div>
        <h3>Lozenges in a row</h3>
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
    </div>
);

export {LozengeStyles};
