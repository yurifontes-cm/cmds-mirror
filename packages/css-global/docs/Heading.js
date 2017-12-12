import React from 'react';
import '../src/index.scss';

const Heading = () => (
    <div>
        <div>
            <h1>Heading 1</h1>
            <h2>Heading 2</h2>
            <h3>Heading 3</h3>
            <h4>Heading 4</h4>
            <h5>Heading 5</h5>
            <h6>Heading 6</h6>
        </div>
        <div>
            <h1 className="cmds-heading-headline">Heading with class cmds-heading-headline</h1>
        </div>
        <div>
            <h1 className="cmds-heading-headline--large">Heading with class cmds-heading-headline--large</h1>
        </div>
        <div>
            <h1 className="cmds-heading-title">Heading with class cmds-heading-title</h1>
        </div>
        <div>
            <h1 className="cmds-heading-sub-title">Heading with class cmds-heading-sub-title</h1>
        </div>
        <div>
            <h1>Let Me Go Out in Style</h1>
            <p className="cmds-heading-supplementary">Jeremy Neale</p>
        </div>
    </div>
);

export {Heading};
