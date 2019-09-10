import React, {PureComponent} from 'react';
import {CodeBlock} from '../CodeBlock';
import {Spacing} from '@cmds/spacing';

class Layering extends PureComponent {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div className="c-content">
                <div className="doc-description">
                    <Spacing outsideSize="xx-large">
                        <Spacing childrenSize="base">
                            <h1 className="doc-h1">Layering</h1>
                            <p className="doc-shortdesc">
                                The layering values are used to update stacking order if elements need to be visible on
                                top of other elements.
                            </p>
                        </Spacing>
                    </Spacing>

                    <Spacing outsideSize="large">
                        <Spacing childrenSize="base">
                            <h2 className="doc-h2">CMDS Layer Bookmarklet</h2>
                            <p>Click and drag the button to your bookmark bar.</p>
                            <p>
                                <a
                                    className="cmds-button cmds-button--primary"
                                    href="javascript: (function() {
	var styleEl = document.getElementById('css-layout-hack');
	if (styleEl) {
		styleEl.remove();
		return;
	}
	styleEl = document.createElement('style');
	styleEl.id = 'css-layout-hack';
	styleEl.innerHTML = '* { background-color: rgba(255,0,0,.2) !important; }\
    * * { background-color: rgba(0,255,0,.2) !important; }\
    * * * { background-color: rgba(0,0,255,.2) !important; }\
    * * * * { background-color: rgba(255,0,255,.2) !important; }\
    * * * * * { background-color: rgba(0,255,255,.2) !important; }\
    * * * * * * { background-color: rgba(255,255,0,.2) !important; }\
    * * * * * * * { background-color: rgba(255,0,0,.2) !important; }\
    * * * * * * * * { background-color: rgba(0,255,0,.2) !important; }\
    * * * * * * * * * { background-color: rgba(0,0,255,.2) !important; }';
	document.body.append(styleEl);
})();">
                                    CMDS Layer
                                </a>
                            </p>
                        </Spacing>
                    </Spacing>

                    <p>
                        The <code>z-index</code> property specifies how an element is layered on the z-axis (see the{' '}
                        <a href="https://cssguide.campmon.com/#/layering/stacking-context/">
                            CSS Guide on stacking context
                        </a>{' '}
                        for more detail).
                    </p>
                    <p>
                        This property should only be specified if an element needs a higher stacking order to be visible
                        on top of other elements, and the variable corresponding to the smallest possible value should
                        be chosen.
                    </p>
                    <div class="c-codeblock">
                        <pre>
                            <code>
                                $cmds-g-layer-underneath: -1;
                                <br />
                                $cmds-g-layer-0: 0;
                                <br />
                                $cmds-g-layer-1: 1;
                                <br />
                                $cmds-g-layer-2: 2;
                                <br />
                                $cmds-g-layer-3: 3;
                                <br />
                                $cmds-g-layer-4: 4;
                                <br />
                                $cmds-g-layer-5: 5;
                                <br />
                                $cmds-g-layer-6: 6;
                                <br />
                                $cmds-g-layer-7: 7;
                                <br />
                                $cmds-g-layer-8: 8;
                                <br />
                                $cmds-g-layer-9: 9;
                                <br />
                                $cmds-g-layer-10: 10;
                                <br />
                            </code>
                        </pre>
                    </div>
                </div>
            </div>
        );
    }
}

export {Layering};
