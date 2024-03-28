import React, {Component, useRef, useEffect} from 'react';
import classNames from 'classnames';
import {PreviewApp} from '@solar/react-preview-app';
import './Preview.css';

import '../src/index.scss';
// import '@cmds/css-global/dist/cmds.css';

const controls = [
    {
        name: 'Theme',
        id: 'theme',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'theme-none',
            },
            {
                name: 'Dark',
                id: 'dark',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        theme: 'theme-none'
    },
};

const CSSButtonExample = ({controlState: exampleState}) => {
    return (
        <div className={classNames({
            [`c-global-components-preview-${exampleState.theme}-theme`]: exampleState.theme,
        })}>
            <div style={{display: 'flex', gap: '12px'}}>
                <button className="cmds-g-button cmds-g-button--primary">Create campaign</button>
                <button disabled={true} className="cmds-g-button cmds-g-button--primary">Create campaign</button>
                <button className="cmds-g-button cmds-g-button--secondary">Export</button>
                <button disabled={true} className="cmds-g-button cmds-g-button--secondary">Export</button>

                <button className="cmds-g-button cmds-g-button--primary">
                    <span class="cmds-g-button__inner">
                        <span class="cmds-g-button__text">Define details</span>
                        <svg aria-hidden="true" class="cmds-g-icon cmds-g-icon--size-16" fill="currentColor" viewBox="0 0 14 12">
                            <path
                                d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
                                fill-rule="evenodd"></path>
                        </svg>
                    </span>
                </button>
                <button className="cmds-g-button cmds-g-button--secondary">
                    <span class="cmds-g-button__inner">
                        <span class="cmds-g-button__text">Define details</span>
                        <svg aria-hidden="true" class="cmds-g-icon cmds-g-icon--size-16" fill="currentColor" viewBox="0 0 14 12">
                            <path
                                d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
                                fill-rule="evenodd"></path>
                        </svg>
                    </span>
                </button>
            </div>
        </div>
    )
}

const CSSLinkButtonExample = ({controlState: exampleState}) => {
    return (
        <div className={classNames({
            [`c-global-components-preview-${exampleState.theme}-theme`]: exampleState.theme,
        })}>
            <div style={{display: 'flex', gap: '12px'}}>
                <button className="cmds-g-link-button">
                    Sunny beaches
                </button>
            </div>
        </div>
    )
}

const CSSInputExample = ({controlState: exampleState}) => {
    return (
        <div className={classNames({
            [`c-global-components-preview-${exampleState.theme}-theme`]: exampleState.theme,
        })}>
            <div className="cmds-g-input">
                <label htmlFor="my-name">Name</label>
                <input id="my-name" placeholder="Billy Corgan" />
            </div>
            <div style={{marginTop: `32px`}}>
                <pre>
                    {`<div class="cmds-g-input">
    <label for="my-name">Name</label>
    <input id="my-name" placeholder="Billy Corgan" />
</div>`}
                </pre>
            </div>
        </div>
    );
};

const CSSTextareaExample = ({controlState: exampleState}) => {
    return (
        <div className={classNames({
            [`c-global-components-preview-${exampleState.theme}-theme`]: exampleState.theme,
        })}>
            <div className="cmds-g-textarea">
                <label htmlFor="holiday">Describe your ideal holiday</label>
                <textarea id="holiday" placeholder="Island in the sun" />
            </div>
            <div style={{marginTop: `32px`}}>
                <pre>
                    {`<div class="cmds-g-textarea">
    <label for="holiday">Describe your ideal holiday</label>
    <textarea id="holiday" placeholder="Island in the sun" />
</div>`}
                </pre>
            </div>
        </div>
    );
};

const CSSSelectExample = ({controlState: exampleState}) => {
    return (
        <div className={classNames({
            [`c-global-components-preview-${exampleState.theme}-theme`]: exampleState.theme,
        })}>
            <div className="cmds-g-select">
                <label htmlFor="genre">Choose a genre</label>
                <div className="cmds-g-select__inner">
                    <select id="genre">
                        <option disabled selected value="placeholder">Select...</option>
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
            <div style={{marginTop: `32px`}}>
                <pre>
                    {`<div class="cmds-g-select">
    <label for="genre">Choose a genre</label>
    <div class="cmds-g-select__inner">
        <select id="genre" value="placeholder">
            <option disabled selected value="placeholder">Select...</option>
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
                </pre>
            </div>
        </div>
    );
};

const CSSRadioExample = ({controlState: exampleState}) => {
    return (
        <div className={classNames({
            [`c-global-components-preview-${exampleState.theme}-theme`]: exampleState.theme,
        })}>
            <div style={{marginBottom: '8px'}}>
                <div className="cmds-g-radio">
                    <input type="radio" name="ui-servo" id="chris" />
                    <label htmlFor="chris">Chris</label>
                </div>
            </div>
            <div style={{marginBottom: '8px'}}>
                <div className="cmds-g-radio">
                    <input type="radio" name="ui-servo" id="georgie" />
                    <label htmlFor="georgie">Georgie</label>
                </div>
            </div>
            <div style={{marginBottom: '8px'}}>
                <div className="cmds-g-radio">
                    <input type="radio" name="ui-servo" id="sam" />
                    <label htmlFor="sam">Sam</label>
                </div>
            </div>
            <div style={{marginBottom: '8px'}}>
                <div className="cmds-g-radio">
                    <input type="radio" name="ui-servo" id="ryan" />
                    <label htmlFor="ryan">Ryan</label>
                </div>
            </div>
            <div style={{marginTop: `32px`}}>
                <pre>
                    {`<div class="cmds-g-radio">
    <input type="radio" name="ui-servo" id="chris" />
    <label for="chris">Chris</label>
</div>
<div class="cmds-g-radio">
    <input type="radio" name="ui-servo" id="ryan" />
    <label for="ryan">Ryan</label>
</div>
`}
                </pre>
            </div>
        </div>
    );
};

const CSSCheckboxExample = ({controlState: exampleState}) => {

    const checkboxRef = useRef();

    useEffect(() => {
        if(checkboxRef) {
            checkboxRef.current.indeterminate = true;
        }
        
      }, [checkboxRef]);

    return (
        <div className={classNames({
            [`c-global-components-preview-${exampleState.theme}-theme`]: exampleState.theme,
        })}>
            <div style={{marginBottom: '8px'}}>
                <div className="cmds-g-checkbox">
                    <input ref={checkboxRef} type="checkbox" name="food" id="sandwich" />
                    <label htmlFor="sandwich">Indeterminate sandwich</label>
                </div>
            </div>
            <div style={{marginBottom: '8px'}}>
                <div className="cmds-g-checkbox">
                    <input type="checkbox" name="food" id="pizza" />
                    <label htmlFor="pizza">Pizza</label>
                </div>
            </div>
            <div style={{marginBottom: '8px'}}>
                <div className="cmds-g-checkbox">
                    <input type="checkbox" name="food" id="pasta" />
                    <label htmlFor="pasta">Pasta</label>
                </div>
            </div>
            <div style={{marginBottom: '8px'}}>
                <div className="cmds-g-checkbox">
                    <input type="checkbox" name="food" id="pie" />
                    <label htmlFor="pie">Pie</label>
                </div>
            </div>
            <div style={{marginTop: `32px`}}>
                <pre>
                    {`<div class="cmds-g-checkbox">
    <input type="checkbox" name="food" id="sandwich" />
    <label for="sandwich">Sandwich</label>
</div>
<div class="cmds-g-checkbox">
    <input type="checkbox" name="food" id="pizza" />
    <label for="pizza">Pizza</label>
</div>`}
                </pre>
            </div>
        </div>
    );
};

const CSSToggleExample = ({controlState: exampleState}) => {
    return (
        <div className={classNames({
            [`c-global-components-preview-${exampleState.theme}-theme`]: exampleState.theme,
        })}>
            <div className="cmds-g-toggle">
                <label htmlFor="dark-mode">
                    <input type="checkbox" name="theme" id="dark-mode" />
                    <span className="cmds-g-toggle__track" />
                    <span className="cmds-g-toggle__label">Dark mode</span>
                </label>
            </div>
            <div style={{marginTop: `32px`}}>
                <pre>
                    {`<div class="cmds-g-toggle">
    <label for="dark-mode">
        <input type="checkbox" name="theme" id="dark-mode" />
        <span class="cmds-g-toggle__track" />
        <span class="cmds-g-toggle__label">Dark mode</span>
    </label>
</div>`}
                </pre>
            </div>
        </div>
    );
}

const CSSFileInputExample = ({controlState: exampleState}) => {
    return (
        <div className={classNames({
            [`c-global-components-preview-${exampleState.theme}-theme`]: exampleState.theme,
        })}>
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
            <div style={{marginTop: `32px`}}>
                <pre style={{whiteSpace: 'pre-wrap'}}>
                    {`<div class="cmds-g-file-input">
    <label for="my-file">Zip file</label>
    <div class="cmds-g-file-input__inner">
        <input id="my-file" type="file" />
        <div class="cmds-g-file-input__visual">
            <span class="cmds-g-file-input__visual-file-name">Select a file or drop it here</span>
            <span class="cmds-g-file-input__visual-button">Upload</span>
        </div>
    </div>
</div>`}
                </pre>
            </div>
        </div>
    );
}

export const globalComponentExamples = [
    {
        name: 'Button',
        component: CSSButtonExample,
        category: 'CSS only',
        controlSetup,
    },
    {
        name: 'Link',
        component: CSSLinkButtonExample,
        category: 'CSS only',
        controlSetup,
    },
    {
        name: 'Input',
        component: CSSInputExample,
        category: 'CSS only',
        controlSetup,
    },
    {
        name: 'Textarea',
        component: CSSTextareaExample,
        category: 'CSS only',
        controlSetup,
    },
    {
        name: 'Select',
        component: CSSSelectExample,
        category: 'CSS only',
        controlSetup,
    },
    {
        name: 'Radio',
        component: CSSRadioExample,
        category: 'CSS only',
        controlSetup,
    },
    {
        name: 'Checkbox',
        component: CSSCheckboxExample,
        category: 'CSS only',
        controlSetup,
    },
    {
        name: 'Toggle',
        component: CSSToggleExample,
        category: 'CSS only',
        controlSetup,
    },
    {
        name: 'FileInput',
        component: CSSFileInputExample,
        category: 'CSS only',
        controlSetup,
    },
];
