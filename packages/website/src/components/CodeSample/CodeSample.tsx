import React, {PureComponent} from 'react';
import classNames from 'classnames';
import copy from 'clipboard-copy';
import Prism from 'prismjs';
import './prismjs-vs.css';
import './CodeSample.css';
import {CopyIcon} from './CopyIcon';
import 'prismjs/components/prism-jsx';

interface CodeSampleProps {
    children: string;
    id?: string;
    language?: 'html' | 'css' | 'js' | 'none';
    maxHeight?: string;
}

interface CodeSampleState {
    isSelected?: boolean;
}

class CodeSample extends PureComponent<CodeSampleProps, CodeSampleState> {
    codeSnippet: any;
    copyCodeButton: any;

    constructor(props: any) {
        super(props);

        this.copyCodeButton = React.createRef();
        this.codeSnippet = React.createRef();

        this.state = {
            isSelected: false,
        }
    }

    copyCode = (event: any) => {
        const {codeSnippet, copyCodeButton} = this;
        const {current} = codeSnippet;
        const rawMarkup = current.textContent;

        copy(rawMarkup);

        this.setState({isSelected: true});

        setTimeout(() => {
            this.setState({isSelected: false})
        }, 1200);
    }

    static defaultProps = {
        isScrollable: false,
        language: 'js',
    };

    render() {
        const {
            children,
            id,
            language = 'js',
            maxHeight,
        } = this.props;

        const {isSelected} = this.state;

        const prismHTML = {
            __html: Prism.highlight(children as string, Prism.languages.jsx, language),
        };

        const hasLanguageSet = language !== 'none';

        return (
            <div
                className={classNames({
                    'c-code-sample': true,
                    'c-code-sample--no-syntax': !hasLanguageSet,
                })}
            >
                <pre
                    className={classNames({
                        'c-code-sample__inner': true,
                        [`language-${language}`]: hasLanguageSet,
                    })}
                    style={{maxHeight: `${maxHeight}`}}
                >
                    <button
                        className="c-code-sample-button"
                        type="button"
                        onClick={this.copyCode}
                        ref={this.copyCodeButton}
                    >
                        <CopyIcon />
                    </button>
                    {hasLanguageSet ? (
                        <code
                            className={classNames({
                                'c-code-sample__code': true,
                                [`language-${language}`]: true,
                                'is-selected': isSelected,
                            })}
                            dangerouslySetInnerHTML={prismHTML}
                            ref={this.codeSnippet}
                        />
                    ) : (
                        /**
                         * Case for non-code, preformatted text.
                         * Must be `span` so that `background-color` (for emulating text selection) works.
                         *
                         * Managing your sending domain UI has regular paragraph text to copy, but still requires this style.
                         */
                        <span
                            className={classNames({
                                'c-code-sample__code': true,
                                'is-selected': isSelected,
                            })}
                            ref={this.codeSnippet}
                        >
                            {children}
                        </span>
                    )}
                </pre>
            </div>
        )
    }
};

export {CodeSample};
