import React from 'react';
import {SkeletonLoader} from '@cmds/skeleton-loader';
import {Spacing} from '@cmds/spacing';
import {CodeBlockExample} from '~components/CodeBlock';

const SkeletonLoaderExamples = () => (
    <React.Fragment>
        <Spacing
            size="base"
            type="children"
        >
            <CodeBlockExample
                codeString={`<SkeletonLoader>
        <div className="cmds-skeleton-loader__section">
            <div className="cmds-skeleton-loader__block">
                <div className="cmds-skeleton-loader__item" />
            </div>
        </div>
    </SkeletonLoader>`}
                id="skeletonloader-default"
                title="Default"
            >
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
            </CodeBlockExample>

            <CodeBlockExample
                codeString={`<SkeletonLoader>
        <div className="cmds-skeleton-loader__section">
            <div className="cmds-skeleton-loader__block">
                <div className="cmds-skeleton-loader__item" />
                <div className="cmds-skeleton-loader__item" />
            </div>
        </div>
    </SkeletonLoader>`}
                id="skeletonloader-two-rows"
                title="Two rows"
            >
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
            </CodeBlockExample>

            <CodeBlockExample
                codeString={`<SkeletonLoader>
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
                id="skeletonloader-mulitple-rows"
                title="Mulitple rows with spacing"
            >
                <Spacing
                    size="base"
                    type="outside"
                >
                    This has one block, with many items, some of which are wrapped in <code>div</code>s with spacing.
                </Spacing>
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
            </CodeBlockExample>

            <CodeBlockExample
                codeString={`<SkeletonLoader>
        <div className="cmds-skeleton-loader__section">
            <div className="cmds-skeleton-loader__block">
                <div className="cmds-skeleton-loader__item">
                    <div style={{width: '20%'}} />
                    <div className="cmds-skeleton-loader__item-mask" />
                </div>
            </div>
        </div>
    </SkeletonLoader>`}
                id="skeletonloader-row-20"
                title="Row with 20% width"
            >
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
            </CodeBlockExample>

            <CodeBlockExample
                codeString={`<SkeletonLoader>
        <div className="cmds-skeleton-loader__section">
            <div className="cmds-skeleton-loader__block">
                <div className="cmds-skeleton-loader__item">
                    <div style={{width: '50%'}} />
                    <div className="cmds-skeleton-loader__item-mask" />
                </div>
            </div>
        </div>
    </SkeletonLoader>`}
                id="skeletonloader-row-50"
                title="Row width 50% width"
            >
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
            </CodeBlockExample>

            <CodeBlockExample
                codeString={`<SkeletonLoader>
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
                id="skeletonloader-multiple-rows-widths"
                title="Multiple rows with varying widths"
            >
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
            </CodeBlockExample>

            <CodeBlockExample
                codeString={`<SkeletonLoader>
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
                id="skeletonloader-multi-section"
                title="Multi-section"
            >
                <Spacing
                    size="base"
                    type="outside"
                >
                    This has multiple Sections that are separated by a divider by default.
                </Spacing>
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
            </CodeBlockExample>

            <CodeBlockExample
                codeString={`<SkeletonLoader>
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
                id="skeletonloader-multi-section-no-divider"
                title="No divider between two sections"
            >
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
            </CodeBlockExample>

            <CodeBlockExample
                codeString={`<SkeletonLoader>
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
                id="skeletonloader-multiple-masks"
                title="Multiple masks"
            >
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
            </CodeBlockExample>
        </Spacing>
    </React.Fragment>
);

export {SkeletonLoaderExamples};
