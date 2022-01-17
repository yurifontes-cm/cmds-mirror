import React, {forwardRef, useState, useEffect} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import copy from 'clipboard-copy';
import Prism from 'prismjs';
import './prismjs-vs.scss';
import './Codeblock.scss';
import 'prismjs/components/prism-jsx';

interface CodeblockProps {
    /**
     * Specifies the appearance of the component.
     */
    appearance?: 'regular' | 'compact';
    /**
     * Contents of the Codeblock. Text is preformatted, so does not need any HTML to add line breaks or spacing.
     */
    children: string;
    /**
     * A unique identifier for the component.
     */
    id?: string;
    /**
     * The language in which the code is written.
     */
    language?: 'html' | 'css' | 'js' | 'none';
    /**
     * Suffix text to appear immediately after the text to be copied. Applicable only when `language` is set to `none`.
     */
    suffixText?: string;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
    /**
     * Signals if the component’s “Copy” button is always visible. By default is only visible on hover.
     */
    isButtonVisible?: boolean;
    /**
     * Signals if the Codeblock content should be horizontally scrollable.
     */
    isScrollable?: boolean;
    /**
     * Alters how the code is displayed. `single-line` will scroll horizontally automatically.
     */
    type?: 'multi-line' | 'single-line';
    /**
     * Provides a way to manage visual breaking changes.
     */
    version?: 'legacy' | 'current' | 'next';
}

interface CodeblockState {
    isSelected?: boolean;
}

const Codeblock = ({
    appearance,
    children,
    id,
    language,
    suffixText,
    qaOverride,
    isButtonVisible,
    isScrollable,
    type,
    version,
}: CodeblockProps, CodeblockState) => {
    const copyCodeButtonRef = React.createRef();
    const codeSnippetRef = React.createRef();

    const [isCodeSelected, setCodeSelected] = useState(false);

    const copyCode = (event: any) => {
        const {codeSnippet} = event;
        const {current} = codeSnippetRef;
        const rawMarkup = current.textContent;

        copy(rawMarkup);

        copyCodeButtonRef.current.textContent = 'Copied';
        setCodeSelected(true);
    }

    useEffect(() => {
        if (isCodeSelected) {
            setTimeout(() => {
                copyCodeButtonRef.current.textContent = 'Copy';
                setCodeSelected(false);
            }, 1200);
        }
    });

    const prismHTML = {
        __html: Prism.highlight(children as string, Prism.languages.jsx, language),
    };

    const hasLanguageSet = language !== 'none';

    const copyCodeButton = (
        <button
            className={classNames({
                'cmds-codeblock-button': true,
                [`qa-codeblock-button qa-codeblock-button-${id}`]: id && !qaOverride,
            })}
            type="button"
            onClick={copyCode}
            ref={copyCodeButtonRef}
        >
            Copy
        </button>
    );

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
                    <div className="cmds-codeblock-button-wrapper">{copyCodeButton}</div>
                ) : copyCodeButton}
                {hasLanguageSet ? (
                    <code
                        className={classNames({
                            'cmds-codeblock__code': true,
                            [`language-${language}`]: true,
                            'is-selected': isCodeSelected,
                            'is-single-line': type === 'single-line',
                        })}
                        dangerouslySetInnerHTML={prismHTML}
                        ref={codeSnippetRef}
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
                            'is-selected': isCodeSelected,
                            'is-single-line': type === 'single-line',
                        })}
                        ref={codeSnippetRef}
                    >
                        {children}
                    </span>
                )}
                {(language === 'none' && suffixText) && (
                    <span className="cmds-codeblock__suffix-text">{suffixText}</span>
                )}
            </pre>
        </div>
    );
};

export {Codeblock};
