import React from 'react';
import {SkeletonLoader} from '@cmds/skeleton-loader';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

const SkeletonLoaderExamples = () => (
    <React.Fragment>
        <Spacing type="children">
            <h3 className="doc-h3">Default</h3>
            <Spacing
                size="base"
                type="outside"
            >This has just one Block with one Item in it.</Spacing>
            <SkeletonLoader>
                <div className="cmds-skeleton-loader__section">
                    <div className="cmds-skeleton-loader__block">
                        <div className="cmds-skeleton-loader__item" />
                    </div>
                </div>
            </SkeletonLoader>
            <CodeBlock>
{`<SkeletonLoader>
    <div className="cmds-skeleton-loader__section">
        <div className="cmds-skeleton-loader__block">
            <div className="cmds-skeleton-loader__item" />
        </div>
    </div>
</SkeletonLoader>`}
            </CodeBlock>
            <h3 className="doc-h3">Two rows</h3>
            <Spacing
                size="base"
                type="outside"
            >This has one Block with two Items in it.</Spacing>
            <SkeletonLoader>
                <div className="cmds-skeleton-loader__section">
                    <div className="cmds-skeleton-loader__block">
                        <div className="cmds-skeleton-loader__item" />
                        <div className="cmds-skeleton-loader__item" />
                    </div>
                </div>
            </SkeletonLoader>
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
            <h3 className="doc-h3">Multiple rows with spacing</h3>
            <Spacing
                size="base"
                type="outside"
            >
                This has one block, with many items, some of which are wrapped in <code>div</code>s with spacing.
            </Spacing>
            <SkeletonLoader>
                <div className="cmds-skeleton-loader__section">
                    <div className="cmds-skeleton-loader__block">
                        <div className="cmds-skeleton-loader__item" />
                        <div className="cmds-skeleton-loader__item" />
                    </div>
                    <div className="cmds-skeleton-loader__block">
                        <div className="cmds-skeleton-loader__item" />
                        <div className="cmds-skeleton-loader__item" />
                        <div className="cmds-skeleton-loader__item" />
                    </div>
                    <div className="cmds-skeleton-loader__item" />
                </div>
            </SkeletonLoader>
            <CodeBlock>
{`<SkeletonLoader>
    <div className="cmds-skeleton-loader__section">
        <div className="cmds-skeleton-loader__block">
            <div className="cmds-skeleton-loader__item" />
            <div className="cmds-skeleton-loader__item" />
        </div>
        <div className="cmds-skeleton-loader__block">
            <div className="cmds-skeleton-loader__item" />
            <div className="cmds-skeleton-loader__item" />
            <div className="cmds-skeleton-loader__item" />
        </div>
        <div className="cmds-skeleton-loader__item" />
    </div>
</SkeletonLoader>`}
            </CodeBlock>
            <h3 className="doc-h3">Row with 20% width</h3>
            <Spacing
                size="base"
                type="outside"
            >
                This has one Item with a <code>div</code> of 20% width, followed by a mask.
            </Spacing>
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
            <h3 className="doc-h3">Row with 50% width</h3>
            <Spacing
                size="base"
                type="outside"
            >
                This has one Item with a <code>div</code> of 50% width, followed by a mask.
            </Spacing>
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
            <h3 className="doc-h3">Multiple rows with varying widths</h3>
            <Spacing
                size="base"
                type="outside"
            >
                This has many Items with widths specified.
            </Spacing>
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
            <h3 className="doc-h3">Multi-section</h3>
            <Spacing
                size="base"
                type="outside"
            >
                This has multiple Sections that are separated by a divider by default.
            </Spacing>
            <SkeletonLoader>
                <div className="cmds-skeleton-loader__section">
                    <div className="cmds-skeleton-loader__block">
                        <div className="cmds-skeleton-loader__item">
                            <div style={{width: '20%'}} />
                            <div className="cmds-skeleton-loader__item-mask" />
                        </div>
                    </div>
                    <div className="cmds-skeleton-loader__block">
                        <div className="cmds-skeleton-loader__item">
                            <div style={{width: '40%'}} />
                            <div className="cmds-skeleton-loader__item-mask" />
                        </div>
                    </div>
                </div>
                <div className="cmds-skeleton-loader__section">
                    <div className="cmds-skeleton-loader__block">
                        <div className="cmds-skeleton-loader__item">
                            <div style={{width: '20%'}} />
                            <div className="cmds-skeleton-loader__item-mask" />
                        </div>
                    </div>
                    <div className="cmds-skeleton-loader__block">
                        <div className="cmds-skeleton-loader__item">
                            <div style={{width: '40%'}} />
                            <div className="cmds-skeleton-loader__item-mask" />
                        </div>
                    </div>
                </div>
                <div className="cmds-skeleton-loader__section">
                    <div className="cmds-skeleton-loader__block">
                        <div className="cmds-skeleton-loader__item">
                            <div style={{width: '20%'}} />
                            <div className="cmds-skeleton-loader__item-mask" />
                        </div>
                    </div>
                    <div className="cmds-skeleton-loader__block">
                        <div className="cmds-skeleton-loader__item">
                            <div style={{width: '40%'}} />
                            <div className="cmds-skeleton-loader__item-mask" />
                        </div>
                    </div>
                </div>
            </SkeletonLoader>
            <CodeBlock>
{`<SkeletonLoader>
    <div className="cmds-skeleton-loader__section">
        <div className="cmds-skeleton-loader__block">
            <div className="cmds-skeleton-loader__item">
                <div style={{width: '20%'}} />
                <div className="cmds-skeleton-loader__item-mask" />
            </div>
        </div>
        <div className="cmds-skeleton-loader__block">
            <div className="cmds-skeleton-loader__item">
                <div style={{width: '40%'}} />
                <div className="cmds-skeleton-loader__item-mask" />
            </div>
        </div>
    </div>
    <div className="cmds-skeleton-loader__section">
        <div className="cmds-skeleton-loader__block">
            <div className="cmds-skeleton-loader__item">
                <div style={{width: '20%'}} />
                <div className="cmds-skeleton-loader__item-mask" />
            </div>
        </div>
        <div className="cmds-skeleton-loader__block">
            <div className="cmds-skeleton-loader__item">
                <div style={{width: '40%'}} />
                <div className="cmds-skeleton-loader__item-mask" />
            </div>
        </div>
    </div>
    <div className="cmds-skeleton-loader__section">
        <div className="cmds-skeleton-loader__block">
            <div className="cmds-skeleton-loader__item">
                <div style={{width: '20%'}} />
                <div className="cmds-skeleton-loader__item-mask" />
            </div>
        </div>
        <div className="cmds-skeleton-loader__block">
            <div className="cmds-skeleton-loader__item">
                <div style={{width: '40%'}} />
                <div className="cmds-skeleton-loader__item-mask" />
            </div>
        </div>
    </div>
</SkeletonLoader>`}
            </CodeBlock>
            <h3 className="doc-h3">No divider between two sections</h3>
            <Spacing
                size="base"
                type="outside"
            >
                This has multiple Sections and the divider between them is removed using{' '}
                <code>cmds-skeleton-loader__section--no-divider</code>.
            </Spacing>
            <SkeletonLoader>
                <div className="cmds-skeleton-loader__section cmds-skeleton-loader__section--no-divider">
                    <div className="cmds-skeleton-loader__block">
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
                <div className="cmds-skeleton-loader__section">
                    <div className="cmds-skeleton-loader__block">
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
            </SkeletonLoader>
            <CodeBlock>
{`<SkeletonLoader>
    <div className="cmds-skeleton-loader__section cmds-skeleton-loader__section--no-divider">
        <div className="cmds-skeleton-loader__block">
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
    <div className="cmds-skeleton-loader__section">
        <div className="cmds-skeleton-loader__block">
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
</SkeletonLoader>`}
            </CodeBlock>
            <h3 className="doc-h3">Multiple masks</h3>
            <Spacing
                size="base"
                type="outside"
            >
                This has one Block with one Item that uses the <code>cmds-skeleton-loader__item--multi-masks</code> class.
                    Following a{' '}
                    <code>div</code> with width specified, several Masks are used.
            </Spacing>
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
        </Spacing>
    </React.Fragment>
);

export {SkeletonLoaderExamples};
