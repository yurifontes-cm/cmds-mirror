import React from 'react';
import {Search} from '@cmds/search';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

const SearchExamples = () => (
    <React.Fragment>
        <Spacing type="inside-vertical" size="small">
            <Spacing type="children">
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing type="children">
                            <Search
                                id="default-search"
                                label="Default input"
                            />
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Default Search</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing type="children">
                            <Search
                                id="gallery-search"
                                label="Default with placeholder"
                                placeholder="Placeholder"
                            />
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Search with placeholder</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing type="children">
                            <Search
                                id="campaign-search"
                                description="Write in the input"
                                label="Default with description"
                            />
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Search with description</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing type="children">
                            <Search
                                errorMessage="Uh oh! Spaghettio"
                                id="report-search"
                                isInvalid={true}
                                label="Default with error"
                            />
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Search with error</p>
                        </Spacing>
                    </div>
                </div>

                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing type="children">
                            <Search
                                disabled={true}
                                id="summary-search"
                                label="Disabled"
                            />
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Disabled Search</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing type="children">
                            <div className="cmds-grid cmds-grid--fluid">
                                <Search
                                    id="quick-search"
                                    label="Default input"
                                />
                                <Button>Search</Button>
                            </div>
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Search with Button</p>
                        </Spacing>
                    </div>
                </div>
                <CodeBlock>
{`<Search
    id="default-search"
    label="Default input"
/>

<Search
    id="gallery-search"
    label="Default with placeholder"
    placeholder="Placeholder"
/>

<Search
    id="campaign-search"
    description="Write in the input"
    label="Default with description"
/>

<Search
    errorMessage="Uh oh! Spaghettio"
    id="report-search"
    isInvalid={true}
    label="Default with error"
/>

<Search
    disabled={true}
    id="summary-search"
    label="Disabled"
/>

<div className="cmds-grid cmds-grid--fluid">
    <Search
        id="quick-search"
        label="Default input"
    />
    <Button>Search</Button>
</div>`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {SearchExamples};
