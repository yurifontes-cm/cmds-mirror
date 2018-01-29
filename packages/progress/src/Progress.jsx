import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Progress.scss';

/**
 * The progress displaying the current progress of an operation flow.
 */
class Progress extends PureComponent {
    static propTypes = {
        /** Adds a base styling to the progress bar */
        appearance: PropTypes.oneOf(['line']),
        /** Allows you to extend the classes. */
        className: PropTypes.string,
        /** Adds a color to the progress bar */
        color: PropTypes.oneOf(['green']),
        /** Update the percentage of the progress bar. It should be based on 100%. */
        percent: PropTypes.number.isRequired,
        /** Adds a text above the progress bar */
        text: PropTypes.string,
    };

    static defaultProps = {
        appearance: 'line',
        color: 'green',
        percent: 0,
    };

    reversePercent = percent => {
        return 100 - percent;
    };

    render() {
        const {appearance, className, color, percent, text, ...props} = this.props;

        const classList = classNames(
            {
                'cmds-progress': true,
                [`cmds-progress--${appearance}`]: true,
                [`cmds-progress--${color}`]: true,
            },
            className
        );

        let svgPath;

        switch (appearance) {
            case 'line':
                svgPath = 'M 0,2 L 100,2';
                break;
            default:
                // same as line
                svgPath = 'M 0,2 L 100,2';
        }

        const progressStyle = {
            strokeDashoffset: this.reversePercent(percent),
        };

        return (
            <div {...props}
                className={classList}
            >
                {text && <div className="cmds-progress__heading">{text}</div>}
                <div className="cmds-progress__bar">
                    <svg className="cmds-progress__svg"
                        preserveAspectRatio="none"
                        viewBox="0 0 100 4"
                    >
                        <path className="cmds-progress__path cmds-progress__bg"
                            d={svgPath}
                        />
                        <path className="cmds-progress__path cmds-progress__fg"
                            d={svgPath}
                            style={progressStyle}
                        />
                    </svg>
                </div>
            </div>
        );
    }
}

export {Progress};
