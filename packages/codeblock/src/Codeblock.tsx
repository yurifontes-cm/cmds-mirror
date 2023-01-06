import React, {useRef, useState, useEffect} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import copy from 'clipboard-copy';
import Prism from 'prismjs';
import './prismjs-vs.scss';
import './Codeblock.scss';
import 'prismjs/components/prism-jsx';

interface CodeblockProps {
    /**
     * Contents of the Codeblock. Text is preformatted, so does not need any HTML to add line breaks or spacing.
     */
    children: string;
    /**
     * Specifies the spacing of the component.
     */
    density?: 'regular' | 'compact';
    /**
     * Short description of the contents of the Codeblock, for assistive technologies.
     */
    description?: string;
    /**
     * A unique identifier for the component.
     */
    id?: string;
    /**
     * Signals if the component’s “Copy” button is always visible. By default is only visible on hover.
     */
    isButtonVisible?: boolean;
    /**
     * Signals if the Codeblock content should be horizontally scrollable.
     */
    isScrollable?: boolean;
    /**
     * The language in which the code is written.
     */
    language?: 'html' | 'css' | 'js' | 'none';
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
    /**
     * Suffix text to appear immediately after the text to be copied. Applicable only when `language` is set to `none`.
     */
    suffixText?: string;
    /**
     * Alters how the code is displayed. `single-line` will scroll horizontally automatically.
     */
    type?: 'multi-line' | 'single-line';
}

const Codeblock = ({
    children,
    density = 'regular',
    description,
    id,
    isButtonVisible,
    isScrollable = false,
    language = 'js',
    qaOverride,
    suffixText,
    type = 'multi-line',
}: CodeblockProps) => {
    const copyCodeButtonRef = useRef<HTMLButtonElement>(null);
    const screenReaderRef = useRef<HTMLElement>(null);
    const codeSnippetRef = useRef<HTMLElement>(null);

    const [isCodeSelected, setCodeSelected] = useState(false);

    const copyCode = (event: any) => {
        const {current} = codeSnippetRef;
        const rawMarkup = current && current.textContent;

        copy(rawMarkup!);

        if (copyCodeButtonRef && copyCodeButtonRef.current && screenReaderRef.current) {
            copyCodeButtonRef.current.textContent = 'Copied';
            screenReaderRef.current.textContent = 'Code snippet copied';
        }

        setCodeSelected(true);
    }

    useEffect(() => {
        if (isCodeSelected) {
            setTimeout(() => {
                if (copyCodeButtonRef && copyCodeButtonRef.current && screenReaderRef.current) {
                    copyCodeButtonRef.current.textContent = 'Copy';
                    screenReaderRef.current.textContent = 'Copy code snippet to clipboard';
                }
                setCodeSelected(false);
            }, 1200);
        }
    });

    const prismHTML = {
        __html: Prism.highlight(children, Prism.languages.jsx, language),
    };

    const hasLanguageSet = language !== 'none';

    const copyCodeButton = (
        <button
            className={classNames({
                'cmds-codeblock__button': true,
                [`qa-codeblock-button qa-codeblock-button-${id}`]: id && !qaOverride,
            })}
            type="button"
            onClick={copyCode}
        >
            <span aria-hidden={true} ref={copyCodeButtonRef}>Copy</span>
            <span className="cmds-g-visuallyhidden" ref={screenReaderRef}>Copy code snippet to clipboard</span>
        </button>
    );

    return (
        <figure
            className={classNames({
                'cmds-codeblock': true,
                [`cmds-codeblock--density-${density}`]: density,
                'cmds-codeblock--is-button-visible': isButtonVisible,
                'cmds-codeblock--is-single-line': type === 'single-line' || suffixText,
                'cmds-codeblock--is-scrollable': type === 'single-line' || isScrollable,
                [`qa-codeblock qa-codeblock-${id}`]: id && !qaOverride,
                [`qa-${qaOverride}`]: qaOverride,
                'cmds-codeblock--no-syntax': !hasLanguageSet,
            })}
        >
            <figcaption
                className="cmds-g-visuallyhidden"
                tabIndex={-1} // we do NOT want this element to be focusable by the screen reader
            >
                {description ? `Code snippet for ${description}` : 'Code snippet'}
            </figcaption>
            <pre
                className={classNames({
                    'cmds-codeblock__inner': true,
                    'cmds-g-break-word': !isScrollable,
                    [`language-${language}`]: hasLanguageSet,
                })}
                tabIndex={-1} // we do NOT want this element to be focusable, only the button/contents of this
            >
                <div className="cmds-codeblock__button-wrapper">{copyCodeButton}</div>
                {hasLanguageSet ? (
                    <code
                        className={classNames({
                            'cmds-codeblock__code': true,
                            [`language-${language}`]: true,
                            'is-selected': isCodeSelected,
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
        </figure>
    );
};

export {Codeblock};
