import React, {useEffect, useState} from 'react';
import {PageHeading} from '../../../components/PageHeading';
import {HeadingWithLink} from '../../../components/HeadingLink';
import {Spacing as DocsSpacing} from '../../../components/Spacing';
import {CodeSample} from '../../../components/CodeSample';

const GlobalComponents = () => {
    useEffect(() => {
        document.title = 'CMDS Website | Component markup';
    }, []);

    return (
        <div>
            <PageHeading
                title="Component markup"
                introduction="A selection of components in HTML markup, for use in legacy pages or in areas that current CMDS React components do not support."
            />
            <div className="cmds-docs-typography">
                <HeadingWithLink
                    component={<h2 className="cmds-docs-heading-size-large">Button</h2>}
                    id="button"
                />
                <figure style={{backgroundColor: 'var(--cmds-docs-color-background-panel)'}} id="global-buttons">
                    <div style={{borderColor: 'var(--cmds-docs-color-border-other)'}}>
                        <DocsSpacing horizontal="32" vertical="32" between="16">
                            <div style={{display: 'flex', gap: '16px'}}>
                                <button className="cmds-g-button cmds-g-button--primary">Create campaign</button>
                                <button disabled={true} className="cmds-g-button cmds-g-button--primary">Create campaign</button>
                            </div>
                            <div style={{display: 'flex', gap: '16px'}}>
                                <button className="cmds-g-button cmds-g-button--secondary">Export</button>
                                <button disabled={true} className="cmds-g-button cmds-g-button--secondary">Export</button>
                            </div>
                            <div>
                                <button className="cmds-g-button cmds-g-button--secondary">
                                    <span className="cmds-g-button__inner">
                                        <span className="cmds-g-button__text">Define details</span>
                                        <svg aria-hidden="true" className="cmds-g-icon cmds-g-icon--size-16" fill="currentColor" viewBox="0 0 14 12">
                                            <path
                                                d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
                                                fillRule="evenodd"></path>
                                        </svg>
                                    </span>
                                </button>
                            </div>
                        </DocsSpacing>
                    </div>
                    <figcaption style={{marginTop: '-1px'}}>
                        <CodeSample>
                            {`<button class="cmds-g-button cmds-g-button--primary">Create campaign</button>
<button disabled={true} class="cmds-g-button cmds-g-button--primary">Create campaign</button>

<button class="cmds-g-button cmds-g-button--secondary">Export</button>
<button disabled={true} class="cmds-g-button cmds-g-button--secondary">Export</button>

<button class="cmds-g-button cmds-g-button--secondary">
    <span class="cmds-g-button__inner">
        <span class="cmds-g-button__text">Define details</span>
        <svg aria-hidden="true" class="cmds-g-icon cmds-g-icon--size-16" fill="currentColor" viewBox="0 0 14 12">
            <path d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
                fill-rule="evenodd"></path>
        </svg>
    </span>
</button>`}
                        </CodeSample>
                    </figcaption>
                </figure>
                <HeadingWithLink
                    component={<h2 className="cmds-docs-heading-size-large">Link button</h2>}
                    id="link-button"
                />
                <figure style={{backgroundColor: 'var(--cmds-docs-color-background-panel)'}} id="global-link-button">
                    <div style={{borderColor: 'var(--cmds-docs-color-border-other)'}}>
                        <DocsSpacing horizontal="32" vertical="32">
                            <button className="cmds-g-link-button">
                                Preview
                            </button>
                        </DocsSpacing>
                    </div>
                    <figcaption style={{marginTop: '-1px'}}>
                        <CodeSample>
                            {`<button class="cmds-g-link-button">
    Preview
</button>`}
                        </CodeSample>
                    </figcaption>
                </figure>
                <HeadingWithLink
                    component={<h2 className="cmds-docs-heading-size-large">Icon</h2>}
                    id="icon"
                />
                <figure style={{backgroundColor: 'var(--cmds-docs-color-background-panel)'}} id="global-icon">
                    <div style={{borderColor: 'var(--cmds-docs-color-border-other)'}}>
                        <DocsSpacing horizontal="32" vertical="32">
                            <div style={{display: 'flex', gap: '16px', alignItems: 'flex-start'}}>
                                <svg aria-hidden="true" className="cmds-g-icon cmds-g-icon--size-8" fill="currentColor" viewBox="0 0 14 12">
                                    <path
                                        d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
                                        fillRule="evenodd"></path>
                                </svg>
                                <svg aria-hidden="true" className="cmds-g-icon cmds-g-icon--size-16" fill="currentColor" viewBox="0 0 14 12">
                                    <path
                                        d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
                                        fillRule="evenodd"></path>
                                </svg>
                                <svg aria-hidden="true" className="cmds-g-icon cmds-g-icon--size-20" fill="currentColor" viewBox="0 0 14 12">
                                    <path
                                        d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
                                        fillRule="evenodd"></path>
                                </svg>
                                <svg aria-hidden="true" className="cmds-g-icon cmds-g-icon--size-28" fill="currentColor" viewBox="0 0 14 12">
                                    <path
                                        d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
                                        fillRule="evenodd"></path>
                                </svg>
                                <svg aria-hidden="true" className="cmds-g-icon cmds-g-icon--size-32" fill="currentColor" viewBox="0 0 14 12">
                                    <path
                                        d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
                                        fillRule="evenodd"></path>
                                </svg>
                                <svg aria-hidden="true" className="cmds-g-icon cmds-g-icon--size-64" fill="currentColor" viewBox="0 0 14 12">
                                    <path
                                        d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
                                        fillRule="evenodd"></path>
                                </svg>
                            </div>
                        </DocsSpacing>
                    </div>
                    <figcaption style={{marginTop: '-1px'}}>
                        <CodeSample>
                            {`<svg aria-hidden="true" class="cmds-g-icon cmds-g-icon--size-8" fill="currentColor" viewBox="0 0 14 12">
    <path d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
        fill-rule="evenodd"></path>
</svg>

<svg aria-hidden="true" class="cmds-g-icon cmds-g-icon--size-16" fill="currentColor" viewBox="0 0 14 12">
    <path d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
        fill-rule="evenodd"></path>
</svg>

<svg aria-hidden="true" class="cmds-g-icon cmds-g-icon--size-20" fill="currentColor" viewBox="0 0 14 12">
    <path d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
        fill-rule="evenodd"></path>
</svg>

<svg aria-hidden="true" class="cmds-g-icon cmds-g-icon--size-28" fill="currentColor" viewBox="0 0 14 12">
    <path d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
        fill-rule="evenodd"></path>
</svg>

<svg aria-hidden="true" class="cmds-g-icon cmds-g-icon--size-32" fill="currentColor" viewBox="0 0 14 12">
    <path d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
        fill-rule="evenodd"></path>
</svg>

<svg aria-hidden="true" class="cmds-g-icon cmds-g-icon--size-64" fill="currentColor" viewBox="0 0 14 12">
    <path d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
        fill-rule="evenodd"></path>
</svg>`}
                        </CodeSample>
                    </figcaption>
                </figure>
                <HeadingWithLink
                    component={<h2 className="cmds-docs-heading-size-large">Input</h2>}
                    id="input"
                />
                <figure style={{backgroundColor: 'var(--cmds-docs-color-background-panel)'}} id="global-input">
                    <div style={{borderColor: 'var(--cmds-docs-color-border-other)'}}>
                        <DocsSpacing horizontal="32" vertical="32">
                            <div className="cmds-g-input">
                                <label htmlFor="my-name">Name</label>
                                <input id="my-name" placeholder="Billy Corgan" />
                            </div>
                        </DocsSpacing>
                    </div>
                    <figcaption style={{marginTop: '-1px'}}>
                        <CodeSample>
                            {`<div class="cmds-g-input">
    <label for="my-name">Name</label>
    <input id="my-name" placeholder="Billy Corgan" />
</div>`}
                        </CodeSample>
                    </figcaption>
                </figure>
                <HeadingWithLink
                    component={<h2 className="cmds-docs-heading-size-large">Textarea</h2>}
                    id="textarea"
                />
                <figure style={{backgroundColor: 'var(--cmds-docs-color-background-panel)'}} id="global-textarea">
                    <div style={{borderColor: 'var(--cmds-docs-color-border-other)'}}>
                        <DocsSpacing horizontal="32" vertical="32">
                            <div className="cmds-g-textarea">
                                <label htmlFor="holiday">Describe your ideal holiday</label>
                                <textarea id="holiday" placeholder="Island in the sun" />
                            </div>
                        </DocsSpacing>
                    </div>
                    <figcaption style={{marginTop: '-1px'}}>
                        <CodeSample>
                            {`<div class="cmds-g-textarea">
    <label for="holiday">Describe your ideal holiday</label>
    <textarea id="holiday" placeholder="Island in the sun" />
</div>`}
                        </CodeSample>
                    </figcaption>
                </figure>
                <HeadingWithLink
                    component={<h2 className="cmds-docs-heading-size-large">Select</h2>}
                    id="select"
                />
                <figure style={{backgroundColor: 'var(--cmds-docs-color-background-panel)'}} id="global-select">
                    <div style={{borderColor: 'var(--cmds-docs-color-border-other)'}}>
                        <DocsSpacing horizontal="32" vertical="32">
                            <div className="cmds-g-select">
                                <label htmlFor="genre">Choose a genre</label>
                                <div className="cmds-g-select__inner">
                                    <select id="genre" defaultValue="placeholder">
                                        <option disabled value="placeholder">Select...</option>
                                        <option value="mallsoft">mallsoft</option>
                                        <option value="bubblegum-pop">bubblegum pop</option>
                                        <option value="math-rock">math rock</option>
                                        <option value="thrash-metal">thrash metal</option>
                                    </select>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        aria-hidden="true"
                                        height="16"
                                        width="16"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            d="m6 9 6 6 6-6"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                            </div>
                        </DocsSpacing>
                    </div>
                    <figcaption style={{marginTop: '-1px'}}>
                        <CodeSample>
                            {`<div class="cmds-g-select">
    <label for="genre">Choose a genre</label>
    <div class="cmds-g-select__inner">
        <select id="genre" value="placeholder">
            <option disabled value="placeholder">Select...</option>
            <option value="mallsoft">mallsoft</option>
            <option value="bubblegum-pop">bubblegum pop</option>
            <option value="math-rock">math rock</option>
            <option value="thrash-metal">thrash metal</option>
        </select>
        <svg
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            height="16"
            width="16"
            fill="none"
            viewBox="0 0 24 24"
        >
            <path
                d="m6 9 6 6 6-6"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
            />
        </svg>
    </div>
</div>`}
                        </CodeSample>
                    </figcaption>
                </figure>
                <HeadingWithLink
                    component={<h2 className="cmds-docs-heading-size-large">Radio</h2>}
                    id="radio"
                />
                <figure style={{backgroundColor: 'var(--cmds-docs-color-background-panel)'}} id="global-radio">
                    <div style={{borderColor: 'var(--cmds-docs-color-border-other)'}}>
                        <DocsSpacing horizontal="32" vertical="32" between="8">
                            <div className="cmds-g-radio">
                                <input type="radio" name="ui-servo" id="chris" />
                                <label htmlFor="chris">Chris</label>
                            </div>
                            <div className="cmds-g-radio">
                                <input type="radio" name="ui-servo" id="georgie" />
                                <label htmlFor="georgie">Georgie</label>
                            </div>
                            <div className="cmds-g-radio">
                                <input type="radio" name="ui-servo" id="sam" />
                                <label htmlFor="sam">Sam</label>
                            </div>
                            <div className="cmds-g-radio">
                                <input type="radio" name="ui-servo" id="ryan" />
                                <label htmlFor="ryan">Ryan</label>
                            </div>
                        </DocsSpacing>
                    </div>
                    <figcaption style={{marginTop: '-1px'}}>
                        <CodeSample>
                            {`<div class="cmds-g-radio">
    <input type="radio" name="ui-servo" id="chris" />
    <label for="chris">Chris</label>
</div>
<div class="cmds-g-radio">
    <input type="radio" name="ui-servo" id="georgie" />
    <label for="georgie">Georgie</label>
</div>
<div class="cmds-g-radio">
    <input type="radio" name="ui-servo" id="sam" />
    <label for="sam">Sam</label>
</div>
<div class="cmds-g-radio">
    <input type="radio" name="ui-servo" id="ryan" />
    <label for="ryan">Ryan</label>
</div>`}
                        </CodeSample>
                    </figcaption>
                </figure>
                <HeadingWithLink
                    component={<h2 className="cmds-docs-heading-size-large">Checkbox</h2>}
                    id="checkbox"
                />
                <figure style={{backgroundColor: 'var(--cmds-docs-color-background-panel)'}} id="global-checkbox">
                    <div style={{borderColor: 'var(--cmds-docs-color-border-other)'}}>
                        <DocsSpacing horizontal="32" vertical="32" between="8">
                            <div className="cmds-g-checkbox">
                                <input type="checkbox" name="food" id="sandwich" />
                                <label htmlFor="sandwich">Sandwich</label>
                            </div>
                            <div className="cmds-g-checkbox">
                                <input type="checkbox" name="food" id="pizza" />
                                <label htmlFor="pizza">Pizza</label>
                            </div>
                            <div className="cmds-g-checkbox">
                                <input type="checkbox" name="food" id="pasta" />
                                <label htmlFor="pasta">Pasta</label>
                            </div>
                            <div className="cmds-g-checkbox">
                                <input type="checkbox" name="food" id="pie" />
                                <label htmlFor="pie">Pie</label>
                            </div>
                        </DocsSpacing>
                    </div>
                    <figcaption style={{marginTop: '-1px'}}>
                        <CodeSample>
                            {`<div class="cmds-g-checkbox">
    <input type="checkbox" name="food" id="sandwich" />
    <label for="sandwich">Sandwich</label>
</div>
<div class="cmds-g-checkbox">
    <input type="checkbox" name="food" id="pizza" />
    <label for="pizza">Pizza</label>
</div>
<div class="cmds-g-checkbox">
    <input type="checkbox" name="food" id="pasta" />
    <label for="pasta">Pasta</label>
</div>
<div class="cmds-g-checkbox">
    <input type="checkbox" name="food" id="pie" />
    <label for="pie">Pie</label>
</div>`}
                        </CodeSample>
                    </figcaption>
                </figure>
                <HeadingWithLink
                    component={<h2 className="cmds-docs-heading-size-large">Toggle</h2>}
                    id="toggle"
                />
                <figure style={{backgroundColor: 'var(--cmds-docs-color-background-panel)'}} id="global-toggle">
                    <div style={{borderColor: 'var(--cmds-docs-color-border-other)'}}>
                        <DocsSpacing horizontal="32" vertical="32">
                            <div className="cmds-g-toggle">
                                <label htmlFor="dark-mode">
                                    <input type="checkbox" name="theme" id="dark-mode" />
                                    <span className="cmds-g-toggle__track" />
                                    <span className="cmds-g-toggle__label">Dark mode</span>
                                </label>
                            </div>
                        </DocsSpacing>
                    </div>
                    <figcaption style={{marginTop: '-1px'}}>
                        <CodeSample>
                            {`<div class="cmds-g-toggle">
    <label for="dark-mode">
        <input type="checkbox" name="theme" id="dark-mode" />
        <span class="cmds-g-toggle__track" />
        <span class="cmds-g-toggle__label">Dark mode</span>
    </label>
</div>`}
                        </CodeSample>
                    </figcaption>
                </figure>
                <HeadingWithLink
                    component={<h2 className="cmds-docs-heading-size-large">FileInput</h2>}
                    id="file-input"
                />
                <figure style={{backgroundColor: 'var(--cmds-docs-color-background-panel)'}} id="global-file-input">
                    <div style={{borderColor: 'var(--cmds-docs-color-border-other)'}}>
                        <DocsSpacing horizontal="32" vertical="32">
                            <div className="cmds-g-file-input">
                                <label htmlFor="my-file">Zip file</label>
                                <div className="cmds-g-file-input__inner">
                                    <input className="cmds-g-file-input__file" id="my-file" type="file" />
                                    <div className="cmds-g-file-input__visual">
                                        <span className="cmds-g-file-input__visual-file-name">Select a file or drop it here</span>
                                        <span className="cmds-g-file-input__visual-button">Upload</span>
                                    </div>
                                </div>
                            </div>
                        </DocsSpacing>
                    </div>
                    <figcaption style={{marginTop: '-1px'}}>
                        <CodeSample>
                            {`<div class="cmds-g-file-input">
    <label for="my-file">Zip file</label>
    <div class="cmds-g-file-input__inner">
        <input class="cmds-g-file-input__file" id="my-file" type="file" />
        <div class="cmds-g-file-input__visual">
            <span class="cmds-g-file-input__visual-file-name">Select a file or drop it here</span>
            <span class="cmds-g-file-input__visual-button">Upload</span>
        </div>
    </div>
</div>`}
                        </CodeSample>
                    </figcaption>
                </figure>
            </div>
        </div>
    );
};

export {GlobalComponents};
