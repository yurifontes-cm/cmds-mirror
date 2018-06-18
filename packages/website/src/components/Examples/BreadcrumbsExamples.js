import React, {Fragment} from 'react';
import {Breadcrumbs} from '@cmds/breadcrumbs';
import {CodeBlock} from '~components/CodeBlock';

const BreadcrumbsExamples = () => (
    <Fragment>
        <div className="c-example">
            <div className="c-example-content cmds-spacing--auto-large">
                <div>
                    <div className="doc-o-container">
                        <input className="c-codeblock-action"
                            id="default"
                            type="checkbox" />
                        <div className="cmds-grid cmds-grid--v-center">
                            <h3 className="doc-h3">Default</h3>
                            <div className="cmds-grid--split">
                                <label className="c-codeblock-trigger"
                                    htmlFor="default">
                                    ＜<span>⁄</span>＞
                                </label>
                            </div>
                        </div>
                        <div className="c-codeblock-target">
                            <CodeBlock>
                                {`<Breadcrumbs data={
    [
        {
            displayValue: 'Hello world',
            id: 'a',
            url: 'https://cmds.campmon.com/'
        },
        {
            displayValue: 'Good morning',
            id: 'b',
            url: 'https://cmds.campmon.com/'
        },
        {
            displayValue: 'Buona notte',
            id: 'c',
            url: 'https://cmds.campmon.com/'
        }
    ]
}></Breadcrumbs>`}
                            </CodeBlock>
                        </div>
                    </div>
                    <div className="cmds-grid--doc doc--no-style">
                        <Breadcrumbs data={
                            [
                                {
                                    displayValue: 'Hello world',
                                    id: 'a',
                                    url: 'https://cmds.campmon.com/',
                                },
                                {
                                    displayValue: 'Good morning',
                                    id: 'b',
                                    url: 'https://cmds.campmon.com/',
                                },
                                {
                                    displayValue: 'Buona notte',
                                    id: 'c',
                                    url: 'https://cmds.campmon.com/',
                                },
                            ]
                        } />
                    </div>
                </div>
            </div>
        </div>
    </Fragment>
);

export {BreadcrumbsExamples};
