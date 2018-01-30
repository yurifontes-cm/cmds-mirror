import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Tooltip.scss';

class Tooltip extends PureComponent {
    static propTypes = {
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * Determines if the tooltip is controlled by CSS on hover. If `true`, a target element must be used to action the tooltip and the
         * class `cmds-tooltip-wrapper` must be used to wrap both the Tooltip component and the element.
         */
        cssControlled: PropTypes.bool,
        /**
         * Signals if the tooltip is active and always visible. The class `cmds-tooltip-wrapper` must be used to wrap both the Tooltip
         * component and the target element.
         */
        isActive: PropTypes.bool,
        /**
         * Specifies the position of the tooltip relative to the target element. The default position is `bottom-center`.
         */
        position: PropTypes.oneOf([
            'bottom-center',
            'bottom-left',
            'bottom-right',
            'left-middle',
            'right-middle',
            'top-center',
            'top-left',
            'top-right',
        ]),
    };

    static defaultProps = {
        cssControlled: true,
        position: 'bottom-center',
    }

    render() {
        const {
            children,
            className,
            cssControlled,
            isActive,
            position,
        } = this.props;

        const classList = classNames({
            'cmds-tooltip': true,
            [`cmds-tooltip--${position}`]: position,
        }, className);

        return (
            <React.Fragment>
                {cssControlled && (
                    <div className={classList}>
                        <div
                            className="cmds-tooltip__box"
                            role="tooltip"
                        >
                            {children}
                            <span
                                aria-hidden={true}
                                className="cmds-tooltip__arrow"
                            />
                        </div>
                    </div>
                )}
                {(!cssControlled && isActive) && (
                    <div
                        className={classList}
                        style={{display: 'block'}}
                    >
                        <div
                            className="cmds-tooltip__box"
                            role="tooltip"
                        >
                            {children}
                            <span
                                aria-hidden={true}
                                className="cmds-tooltip__arrow"
                            />
                        </div>
                    </div>
                )}
            </React.Fragment>
        );
    }
}

export {Tooltip};
