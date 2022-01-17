import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import copy from 'clipboard-copy';
import Prism from 'prismjs';
import './prismjs-vs.scss';
import './Codeblock.scss';
import 'prismjs/components/prism-jsx';

interface CodeblockProps {
    appearance?: 'regular' | 'compact';
    children: string;
    id?: string;
    language?: 'html' | 'css' | 'js' | 'none';
    suffixText?: string;
    qaOverride?: string;
    isButtonVisible?: boolean;
    isScrollable?: boolean;
    type?: 'multi-line' | 'single-line';
    version?: 'legacy' | 'current' | 'next';
}

interface CodeblockState {
    isSelected?: boolean;
}

class Codeblock extends PureComponent<CodeblockProps, CodeblockState> {
    codeSnippet: any;
    copyCodeButton: any;

    static propTypes = {
        /**
         * Appearance of the Codeblock.
         */
        appearance: PropTypes.oneOf([
            'regular',
            'compact',
        ]),
        /**
         * Contents of the Codeblock. Text is preformatted, so does not need any HTML to add line breaks or spacing.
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
        /**
         * Suffix text to appear immediately after the text to be copied. Applicable only when `language` is set to `none`.
         */
        suffixText: PropTypes.string,
        /**
         * Signals if the component’s “Copy” button is always visible. By default is only visible on hover.
         */
        isButtonVisible: PropTypes.bool,
        /**
         * Signals if the Codeblock content should be horizontally scrollable.
         */
        isScrollable: PropTypes.bool,
        /**
         * Alters how the code is displayed.
         */
        type: PropTypes.oneOf([
            'multi-line',
            'single-line',
        ]),
        /**
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
         */
        qaOverride: PropTypes.string,
        /**
         * Provides a way to manage visual breaking changes.
         */
        version: PropTypes.oneOf(['legacy', 'current', 'next']),
    }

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

        this.copyCodeButton.current.textContent = 'Copied';
        this.setState({isSelected: true});

        setTimeout(() => {
            this.copyCodeButton.current.textContent = 'Copy';
            this.setState({isSelected: false})
        }, 1200);
    }

    static defaultProps = {
        isScrollable: false,
        language: 'js',
        type: 'multi-line',
    };

    render() {
        const {
            appearance = 'regular',
            children,
            id,
            language = 'js',
            suffixText,
            qaOverride,
            isButtonVisible,
            isScrollable,
            type,
            version,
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
                    [`cmds-codeblock--appearance-${appearance}`]: appearance,
                    [`cmds-codeblock--version-${version}`]: true,
                    'cmds-codeblock--is-button-visible': isButtonVisible,
                    'cmds-codeblock--is-single-line': type === 'single-line',
                    'cmds-codeblock--is-scrollable': isScrollable || type === 'single-line',
                    [`qa-codeblock qa-codeblock-${id}`]: id && !qaOverride,
                    [`qa-${qaOverride}`]: qaOverride,
                    'cmds-codeblock--no-syntax': !hasLanguageSet,
                })}
            >
                <pre
                    className={classNames({
                        'cmds-codeblock__inner': true,
                        'cmds-g-break-word': !isScrollable,
                        [`language-${language}`]: hasLanguageSet,
                    })}
                >
                    {isButtonVisible ? (
                        <div className="cmds-codeblock-button-wrapper">
                            <button
                                className={classNames({
                                    'cmds-codeblock-button': true,
                                    [`qa-codeblock-button qa-codeblock-button-${id}`]: id && !qaOverride,
                                })}
                                type="button"
                                onClick={this.copyCode}
                                ref={this.copyCodeButton}
                            >
                                Copy
                            </button>
                        </div>
                    ) : (
                        <button
                            className={classNames({
                                'cmds-codeblock-button': true,
                                [`qa-codeblock-button qa-codeblock-button-${id}`]: id && !qaOverride,
                            })}
                            type="button"
                            onClick={this.copyCode}
                            ref={this.copyCodeButton}
                        >
                            Copy
                        </button>
                    )}
                    {hasLanguageSet ? (
                        <code
                            className={classNames({
                                'cmds-codeblock__code': true,
                                [`language-${language}`]: true,
                                'is-selected': isSelected,
                                'is-single-line': type === 'single-line',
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
                                'is-single-line': type === 'single-line',
                            })}
                            ref={this.codeSnippet}
                        >
                            {children}
                        </span>
                    )}
                    {(language === 'none' && suffixText) && (
                        <span className="cmds-codeblock__suffix-text">{suffixText}</span>
                    )}
                </pre>
            </div>
        )
    }
};

export {Codeblock};
