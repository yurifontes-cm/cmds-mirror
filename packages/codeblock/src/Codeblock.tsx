import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import copy from 'clipboard-copy';
import Prism from 'prismjs';
import './prismjs-vs.scss';
import './Codeblock.scss';
import 'prismjs/components/prism-jsx';

interface CodeblockProps {
    children: React.ReactNode;
    id?: string;
    language?: 'html' | 'css' | 'js' | 'none';
}

interface CodeblockState {
    isSelected?: boolean;
}

class Codeblock extends PureComponent<CodeblockProps, CodeblockState> {
    codeSnippet: any;
    copyCodeButton: any;

    static propTypes = {
        /**
         * Child elements. Text is preformatted, so does not need any HTML to add line breaks or spacing.
         */
        children: PropTypes.node.isRequired,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string,
        /**
         * The language in which the code is written.
         */
        language: PropTypes.oneOf([
            'html',
            'css',
            'js',
            'none',
        ]),
    }

    constructor(props: any) {
        super(props);

        this.copyCodeButton = React.createRef();
        this.codeSnippet = React.createRef();

        this.state = {
            isSelected: false
        }
    }

    copyCode = (event: any) => {
        const {codeSnippet, copyCodeButton} = this;
        const {current} = codeSnippet;
        const rawMarkup = current.textContent;

        copy(rawMarkup);

        this.copyCodeButton.current.textContent = 'Code copied';
        this.setState({isSelected: true});

        setTimeout(() => {
            this.copyCodeButton.current.textContent = 'Copy';
            this.setState({isSelected: false})
        }, 1200);
    }

    render() {
        const {
            children,
            id,
            language = 'js'
        } = this.props;

        const {isSelected} = this.state;

        const prismHTML = {
            __html: Prism.highlight(children as string, Prism.languages.jsx, language),
        };

        const hasLanguageSet = language !== 'none';

        return (
            <div
                className={classNames({
                    'cmds-codeblock': true,
                    [`qa-codeblock qa-codeblock-${id}`]: true,
                    'cmds-codeblock--no-syntax': !hasLanguageSet,
                })}
            >
                <pre className={classNames({
                    'cmds-codeblock__inner': true,
                    'cmds-g-break-word': true,
                    [`language-${language}`]: hasLanguageSet,
                })}
            >
                    <button
                        className={classNames({
                            'cmds-codeblock-button': true,
                            [`qa-codeblock-button qa-codeblock-button-${id}`]: true,
                        })}
                        onClick={this.copyCode}
                        ref={this.copyCodeButton}
                    >
                        Copy
                    </button>
                    {hasLanguageSet ? (
                        <code
                            className={classNames({
                                'cmds-codeblock__code': true,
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
                                'cmds-codeblock__code': true,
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

export {Codeblock};
