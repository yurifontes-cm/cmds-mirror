import React from 'react';
import {SkeletonLoader} from '@cmds/skeleton-loader';
import {CodeBlock} from '~components/CodeBlock';

const SkeletonLoaderExamples = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="default"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default (single item/row)</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="default">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <p className="cmds-spacing--outer-large">This has just one Block with one Item in it.</p>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<SkeletonLoader>
    <div className="cmds-skeleton-loader__section">
        <div className="cmds-skeleton-loader__block">
            <div className="cmds-skeleton-loader__item" />
        </div>
    </div>
</SkeletonLoader>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <SkeletonLoader>
                    <div className="cmds-skeleton-loader__section">
                        <div className="cmds-skeleton-loader__block">
                            <div className="cmds-skeleton-loader__item" />
                        </div>
                    </div>
                </SkeletonLoader>
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="two-rows"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Two rows</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="two-rows">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <p className="cmds-spacing--outer-large">This has one Block with two Items in it.</p>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<SkeletonLoader>
    <div className="cmds-skeleton-loader__section">
        <div className="cmds-skeleton-loader__block">
            <div className="cmds-skeleton-loader__item" />
            <div className="cmds-skeleton-loader__item" />
        </div>
    </div>
</SkeletonLoader>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <SkeletonLoader>
                    <div className="cmds-skeleton-loader__section">
                        <div className="cmds-skeleton-loader__block">
                            <div className="cmds-skeleton-loader__item" />
                            <div className="cmds-skeleton-loader__item" />
                        </div>
                    </div>
                </SkeletonLoader>
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="multiple-rows-spacing"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Multiple rows with spacing</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="multiple-rows-spacing">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <p className="cmds-spacing--outer-large">
                    This has one block, with many items, some of which are wrapped in <code>div</code>s that contain CMDS{' '}
                    <a href="/spacing">spacing</a> classes.
                </p>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<SkeletonLoader>
    <div className="cmds-skeleton-loader__section">
        <div className="cmds-skeleton-loader__block">
            <div className="cmds-spacing--outer-x-large">
                <div className="cmds-skeleton-loader__item" />
                <div className="cmds-skeleton-loader__item" />
            </div>
            <div className="cmds-skeleton-loader__item" />
            <div className="cmds-spacing--outer-x-large">
                <div className="cmds-skeleton-loader__item" />
                <div className="cmds-skeleton-loader__item" />
            </div>
            <div className="cmds-skeleton-loader__item" />
        </div>
    </div>
</SkeletonLoader>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <SkeletonLoader>
                    <div className="cmds-skeleton-loader__section">
                        <div className="cmds-skeleton-loader__block">
                            <div className="cmds-spacing--outer-x-large">
                                <div className="cmds-skeleton-loader__item" />
                                <div className="cmds-skeleton-loader__item" />
                            </div>
                            <div className="cmds-skeleton-loader__item" />
                            <div className="cmds-spacing--outer-x-large">
                                <div className="cmds-skeleton-loader__item" />
                                <div className="cmds-skeleton-loader__item" />
                            </div>
                            <div className="cmds-skeleton-loader__item" />
                        </div>
                    </div>
                </SkeletonLoader>
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="width-20"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Row with 20% width</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="width-20">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <p className="cmds-spacing--outer-large">
                    This has one Item with a <code>div</code> of 20% width, followed by a mask.
                </p>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<SkeletonLoader>
    <div className="cmds-skeleton-loader__section">
        <div className="cmds-skeleton-loader__block">
            <div className="cmds-skeleton-loader__item">
                <div style={{width: '20%'}} />
                <div className="cmds-skeleton-loader__item-mask" />
            </div>
        </div>
    </div>
        </SkeletonLoader>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <SkeletonLoader>
                    <div className="cmds-skeleton-loader__section">
                        <div className="cmds-skeleton-loader__block">
                            <div className="cmds-skeleton-loader__item">
                                <div style={{width: '20%'}} />
                                <div className="cmds-skeleton-loader__item-mask" />
                            </div>
                        </div>
                    </div>
                </SkeletonLoader>
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="width-50"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Row width 50% width</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="width-50">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <p className="cmds-spacing--outer-large">
                    This has one Item with a <code>div</code> of 50% width, followed by a mask.
                </p>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<SkeletonLoader>
    <div className="cmds-skeleton-loader__section">
        <div className="cmds-skeleton-loader__block">
            <div className="cmds-skeleton-loader__item">
                <div style={{width: '50%'}} />
                <div className="cmds-skeleton-loader__item-mask" />
            </div>
        </div>
    </div>
</SkeletonLoader>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <SkeletonLoader>
                    <div className="cmds-skeleton-loader__section">
                        <div className="cmds-skeleton-loader__block">
                            <div className="cmds-skeleton-loader__item">
                                <div style={{width: '50%'}} />
                                <div className="cmds-skeleton-loader__item-mask" />
                            </div>
                        </div>
                    </div>
                </SkeletonLoader>
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="multiple-rows-varying-widths"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Multiple rows with varying widths</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="multiple-rows-varying-widths">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <p className="cmds-spacing--outer-large">This has many Items with widths specified.</p>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<SkeletonLoader>
    <div className="cmds-skeleton-loader__section">
        <div className="cmds-skeleton-loader__block">
            <div className="cmds-skeleton-loader__item">
                <div style={{width: '20%'}} />
                <div className="cmds-skeleton-loader__item-mask" />
            </div>
            <div className="cmds-skeleton-loader__item">
                <div style={{width: '40%'}} />
                <div className="cmds-skeleton-loader__item-mask" />
            </div>
            <div className="cmds-skeleton-loader__item">
                <div style={{width: '60%'}} />
                <div className="cmds-skeleton-loader__item-mask" />
            </div>
            <div className="cmds-skeleton-loader__item">
                <div style={{width: '20%'}} />
                <div className="cmds-skeleton-loader__item-mask" />
            </div>
            <div className="cmds-skeleton-loader__item">
                <div style={{width: '40%'}} />
                <div className="cmds-skeleton-loader__item-mask" />
            </div>
            <div className="cmds-skeleton-loader__item">
                <div style={{width: '60%'}} />
                <div className="cmds-skeleton-loader__item-mask" />
            </div>
        </div>
    </div>
</SkeletonLoader>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <SkeletonLoader>
                    <div className="cmds-skeleton-loader__section">
                        <div className="cmds-skeleton-loader__block">
                            <div className="cmds-skeleton-loader__item">
                                <div style={{width: '20%'}} />
                                <div className="cmds-skeleton-loader__item-mask" />
                            </div>
                            <div className="cmds-skeleton-loader__item">
                                <div style={{width: '40%'}} />
                                <div className="cmds-skeleton-loader__item-mask" />
                            </div>
                            <div className="cmds-skeleton-loader__item">
                                <div style={{width: '60%'}} />
                                <div className="cmds-skeleton-loader__item-mask" />
                            </div>
                            <div className="cmds-skeleton-loader__item">
                                <div style={{width: '20%'}} />
                                <div className="cmds-skeleton-loader__item-mask" />
                            </div>
                            <div className="cmds-skeleton-loader__item">
                                <div style={{width: '40%'}} />
                                <div className="cmds-skeleton-loader__item-mask" />
                            </div>
                            <div className="cmds-skeleton-loader__item">
                                <div style={{width: '60%'}} />
                                <div className="cmds-skeleton-loader__item-mask" />
                            </div>
                        </div>
                    </div>
                </SkeletonLoader>
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="multi-section"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Multi-section</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="multi-section">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <p className="cmds-spacing--outer-large">This has multiple Sections that are separated by a divider by default.</p>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<SkeletonLoader>
    <div className="cmds-skeleton-loader__section">
        <div className="cmds-skeleton-loader__block">
            <div className="cmds-spacing--outer-x-large">
                <div className="cmds-skeleton-loader__item">
                    <div style={{width: '20%'}} />
                    <div className="cmds-skeleton-loader__item-mask" />
                </div>
            </div>
            <div className="cmds-skeleton-loader__item">
                <div style={{width: '40%'}} />
                <div className="cmds-skeleton-loader__item-mask" />
            </div>
        </div>
    </div>
    <div className="cmds-skeleton-loader__section">
        <div className="cmds-skeleton-loader__block">
            <div className="cmds-spacing--outer-x-large">
                <div className="cmds-skeleton-loader__item">
                    <div style={{width: '20%'}} />
                    <div className="cmds-skeleton-loader__item-mask" />
                </div>
            </div>
            <div className="cmds-skeleton-loader__item">
                <div style={{width: '40%'}} />
                <div className="cmds-skeleton-loader__item-mask" />
            </div>
        </div>
    </div>
    <div className="cmds-skeleton-loader__section">
        <div className="cmds-skeleton-loader__block">
            <div className="cmds-spacing--outer-x-large">
                <div className="cmds-skeleton-loader__item">
                    <div style={{width: '20%'}} />
                    <div className="cmds-skeleton-loader__item-mask" />
                </div>
            </div>
            <div className="cmds-skeleton-loader__item">
                <div style={{width: '40%'}} />
                <div className="cmds-skeleton-loader__item-mask" />
            </div>
        </div>
    </div>
</SkeletonLoader>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <SkeletonLoader>
                    <div className="cmds-skeleton-loader__section">
                        <div className="cmds-skeleton-loader__block">
                            <div className="cmds-spacing--outer-x-large">
                                <div className="cmds-skeleton-loader__item">
                                    <div style={{width: '20%'}} />
                                    <div className="cmds-skeleton-loader__item-mask" />
                                </div>
                            </div>
                            <div className="cmds-skeleton-loader__item">
                                <div style={{width: '40%'}} />
                                <div className="cmds-skeleton-loader__item-mask" />
                            </div>
                        </div>
                    </div>
                    <div className="cmds-skeleton-loader__section">
                        <div className="cmds-skeleton-loader__block">
                            <div className="cmds-spacing--outer-x-large">
                                <div className="cmds-skeleton-loader__item">
                                    <div style={{width: '20%'}} />
                                    <div className="cmds-skeleton-loader__item-mask" />
                                </div>
                            </div>
                            <div className="cmds-skeleton-loader__item">
                                <div style={{width: '40%'}} />
                                <div className="cmds-skeleton-loader__item-mask" />
                            </div>
                        </div>
                    </div>
                    <div className="cmds-skeleton-loader__section">
                        <div className="cmds-skeleton-loader__block">
                            <div className="cmds-spacing--outer-x-large">
                                <div className="cmds-skeleton-loader__item">
                                    <div style={{width: '20%'}} />
                                    <div className="cmds-skeleton-loader__item-mask" />
                                </div>
                            </div>
                            <div className="cmds-skeleton-loader__item">
                                <div style={{width: '40%'}} />
                                <div className="cmds-skeleton-loader__item-mask" />
                            </div>
                        </div>
                    </div>
                </SkeletonLoader>
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="no-divider"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">No divider between two sections</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="no-divider">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <p className="cmds-spacing--outer-large">
                    This has multiple Sections and the divider between them is removed using{' '}
                    <code>cmds-skeleton-loader__section--no-divider</code>.
                </p>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<SkeletonLoader>
    <div className="cmds-skeleton-loader__section cmds-skeleton-loader__section--no-divider">
        <div className="cmds-skeleton-loader__block">
            <div className="cmds-spacing--outer-x-large">
                <div className="cmds-skeleton-loader__item">
                    <div style={{width: '20%'}} />
                    <div className="cmds-skeleton-loader__item-mask" />
                </div>
            </div>
            <div className="cmds-skeleton-loader__item">
                <div style={{width: '40%'}} />
                <div className="cmds-skeleton-loader__item-mask" />
            </div>
        </div>
    </div>
    <div className="cmds-skeleton-loader__section">
        <div className="cmds-skeleton-loader__block">
            <div className="cmds-spacing--outer-x-large">
                <div className="cmds-skeleton-loader__item">
                    <div style={{width: '20%'}} />
                    <div className="cmds-skeleton-loader__item-mask" />
                </div>
            </div>
            <div className="cmds-skeleton-loader__item">
                <div style={{width: '40%'}} />
                <div className="cmds-skeleton-loader__item-mask" />
            </div>
        </div>
    </div>
</SkeletonLoader>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <SkeletonLoader>
                    <div className="cmds-skeleton-loader__section cmds-skeleton-loader__section--no-divider">
                        <div className="cmds-skeleton-loader__block">
                            <div className="cmds-spacing--outer-x-large">
                                <div className="cmds-skeleton-loader__item">
                                    <div style={{width: '20%'}} />
                                    <div className="cmds-skeleton-loader__item-mask" />
                                </div>
                            </div>
                            <div className="cmds-skeleton-loader__item">
                                <div style={{width: '40%'}} />
                                <div className="cmds-skeleton-loader__item-mask" />
                            </div>
                        </div>
                    </div>
                    <div className="cmds-skeleton-loader__section">
                        <div className="cmds-skeleton-loader__block">
                            <div className="cmds-spacing--outer-x-large">
                                <div className="cmds-skeleton-loader__item">
                                    <div style={{width: '20%'}} />
                                    <div className="cmds-skeleton-loader__item-mask" />
                                </div>
                            </div>
                            <div className="cmds-skeleton-loader__item">
                                <div style={{width: '40%'}} />
                                <div className="cmds-skeleton-loader__item-mask" />
                            </div>
                        </div>
                    </div>
                </SkeletonLoader>
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="multiple-masks"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Multiple masks</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="multiple-masks">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <p className="cmds-spacing--outer-large">
                    This has one Block with one Item that uses the <code>cmds-skeleton-loader__item--multi-masks</code> class.
                    Following a{' '}
                    <code>div</code> with width specified, several Masks are used.
                </p>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<SkeletonLoader>
    <div className="cmds-skeleton-loader__section cmds-skeleton-loader__section--no-divider">
        <div className="cmds-skeleton-loader__block">
            <div className="cmds-skeleton-loader__item cmds-skeleton-loader__item--multi-masks">
                <div style={{width: '32%'}} />
                <div
                    className="cmds-skeleton-loader__item-mask"
                    style={{marginRight: '8%'}}
                />
                <div
                    className="cmds-skeleton-loader__item-mask"
                    style={{marginRight: '8%'}}
                />
                <div
                    className="cmds-skeleton-loader__item-mask"
                    style={{marginRight: '8%'}}
                />
                <div
                    className="cmds-skeleton-loader__item-mask"
                    style={{marginRight: '8%'}}
                />
                <div
                    className="cmds-skeleton-loader__item-mask"
                    style={{marginRight: '8%'}}
                />
                <div
                    className="cmds-skeleton-loader__item-mask"
                    style={{marginRight: '8%'}}
                />
            </div>
        </div>
    </div>
</SkeletonLoader>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <SkeletonLoader>
                    <div className="cmds-skeleton-loader__section cmds-skeleton-loader__section--no-divider">
                        <div className="cmds-skeleton-loader__block">
                            <div className="cmds-skeleton-loader__item--multi-masks">
                                <div className="cmds-skeleton-loader__item">
                                    <div style={{width: '32%'}} />
                                    <div className="cmds-skeleton-loader__item-mask"
                                        style={{marginRight: '8%'}} />
                                    <div className="cmds-skeleton-loader__item-mask"
                                        style={{marginRight: '8%'}} />
                                    <div className="cmds-skeleton-loader__item-mask"
                                        style={{marginRight: '8%'}} />
                                    <div className="cmds-skeleton-loader__item-mask"
                                        style={{marginRight: '8%'}} />
                                    <div className="cmds-skeleton-loader__item-mask"
                                        style={{marginRight: '8%'}} />
                                    <div className="cmds-skeleton-loader__item-mask"
                                        style={{marginRight: '8%'}} />
                                </div>
                            </div>
                        </div>
                    </div>
                </SkeletonLoader>
            </div>
        </div>
    </React.Fragment>
);

export {SkeletonLoaderExamples};
