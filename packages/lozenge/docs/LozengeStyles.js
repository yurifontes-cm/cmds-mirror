import React from 'react';
import {Lozenge} from '../../lozenge/src';

import '../src/Lozenge.scss';

const LozengeStyles = () => (
    <div>
        <h3>Default styling</h3>
        <Lozenge>Developer</Lozenge>
        <h3>Alongside text</h3>
        <p>This is the history of CMDS <Lozenge>Editor</Lozenge></p>
        <h3>Lozenges side by side (using CMDS grid)</h3>
        <div className="cmds-grid cmds-grid--gutter-small">
            <div className="cmds-grid__item">
                <Lozenge>Pez</Lozenge>
            </div>
            <div className="cmds-grid__item">
                <Lozenge>Lifesavers</Lozenge>
            </div>
            <div className="cmds-grid__item">
                <Lozenge>Carmello Koala</Lozenge>
            </div>
        </div>
    </div>
);

export {LozengeStyles};
