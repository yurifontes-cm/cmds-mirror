import React, {PureComponent} from 'react';
import {Spacing} from '@cmds/spacing';
import {Table, Th, Td} from '@cmds/table';

class Layering extends PureComponent {
    constructor(props) {
        super(props);
    }

    componentDidMount() {
        document.title = 'Layering | CMDS Website';
    }

    render() {
        return (
            <div className="c-content">
                <div className="doc-description">
                    <Spacing below="xx-large">
                        <Spacing between="base">
                            <h1 className="doc-h1">Layering</h1>
                            <p className="doc-shortdesc">
                                The layering values are used to update stacking order if elements need to be visible on
                                top of other elements.
                            </p>
                        </Spacing>
                    </Spacing>

                    <Spacing below="large">
                        <Spacing between="base">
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
                    <Spacing below="base">
                        <p>
                            This property should only be specified if an element needs a higher stacking order to be visible
                            on top of other elements, and the variable corresponding to type of element should be chosen.
                        </p>
                    </Spacing>
                    <div className="c-props-table">
                        <Table>
                            <thead>
                                <Th width="50%" textAlign="left">Variable</Th>
                                <Th textAlign="left">Examples of usage</Th>
                            </thead>
                            <tbody>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-underneath</code></th>
                                    <Td>element needs to appear below the base level of the page</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-loader</code></th>
                                    <Td>spinner, component-level progress, skeleton loader</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-sticky</code></th>
                                    <Td>sticky header</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-popover</code></th>
                                    <Td>tooltip</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-context-menu</code></th>
                                    <Td>overflow menu, datepicker, colorpicker, typeahead’s option list</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-page-progress</code></th>
                                    <Td>page-level progress</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-overlay</code></th>
                                    <Td>modal</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-notification</code></th>
                                    <Td>intrusive notifications, e.g. toast</Td>
                                </tr>
                            </tbody>
                        </Table>
                    </div>
                </div>
            </div>
        );
    }
}

export {Layering};
