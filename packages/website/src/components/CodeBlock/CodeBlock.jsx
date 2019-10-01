import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';
import classNames from 'classnames';
import Clipboard from 'clipboard';
import Prism from 'prismjs';
import 'prismjs/components/prism-jsx';
import 'prismjs/plugins/copy-to-clipboard/prism-copy-to-clipboard';
import './prism-vs.css';
import './CodeBlock.scss';
import '@cmds/spacing/dist/component.css';

const MAX_CODEBLOCK_HEIGHT = 250;

class CodeBlock extends PureComponent {
    constructor(props) {
        super(props);
        this.state = {
            height: 0,
            isAccordionToggled: false,
        };
    }

    /* eslint-disable react/no-did-mount-set-state */
    componentDidMount() {
        const height = this.divElement.clientHeight;

        this.setState({height});
    }

    toggleAccordion = () => {
        this.setState({isAccordionToggled: !this.state.isAccordionToggled});
    };

    static defaultProps = {
        language: 'js',
    };

    render() {
        const {children, title, language} = this.props;
        const {isAccordionToggled, height} = this.state;

        const prismHTML = {
            __html: Prism.highlight(children, Prism.languages.jsx),
        };

        const clipboard = new Clipboard('.c-codeblock-copy', {
            target: (trigger) => {
                return trigger.nextElementSibling;
            }
        });

        clipboard.on('success', (event) => {
            event.trigger.textContent = 'code copied!';
            setTimeout(() => {
                event.clearSelection();
                event.trigger.textContent = 'copy code';
            }, 2000);
        });

        return (
            <div
                className="cmds-spacing--children-small"
            >
                {title && <h2 className="cmds-heading-title">{title}</h2>}
                <div className="c-codeblock"
                    ref={elem => (this.divElement = elem)}>
                    <pre className={classNames({
                        [`language-${language}`]: language,
                    })}>
                    <button className="c-codeblock-copy">copy code</button>
                        {/* eslint-disable-next-line react/no-danger */}
                        <code
                            className={classNames({
                                [`language-${language}`]: language,
                            })}
                            dangerouslySetInnerHTML={prismHTML}
                        />
                    </pre>
                </div>
            </div>
        );
    }
}

CodeBlock.propTypes = {
    /**
     * Child elements.
     */
    children: PropTypes.string.isRequired,
    language: PropTypes.string,
};

export {CodeBlock};
