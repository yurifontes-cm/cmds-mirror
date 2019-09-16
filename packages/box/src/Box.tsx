import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Box.scss';

// eslint-disable-next-line max-len
const closeSVGPath =
    // eslint-disable-next-line max-len
    'M12 10.586L6.707 5.293a1 1 0 0 0-1.414 1.414L10.586 12l-5.293 5.293a1 1 0 0 0 1.414 1.414L12 13.414l5.293 5.293a1 1 0 0 0 1.414-1.414L13.414 12l5.293-5.293a1 1 0 1 0-1.414-1.414L12 10.586z';

type Appearance = 'dark' | 'light';

interface Props {
    appearance: Appearance;
    children: React.ReactNode | React.ReactNode[];
    className?: string;
    onClose?: () => void;
    toggleActive?: () => void;
}

class Box extends PureComponent<Props, {}> {
    static propTypes = {
        /**
         * Adds styling to the box.
         */
        appearance: PropTypes.oneOf(['dark', 'light']),
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * Extensible class.
         */
        className: PropTypes.string,
        /**
         * A hook to fire when the close button is clicked. To be set in the parent component.
         * The close button will only appear if this is specified.
         */
        onClose: PropTypes.func
    };

    static defaultProps = {
        appearance: 'light'
    };

    render() {
        const {
            appearance,
            children,
            className,
            onClose,
            toggleActive,
        } = this.props;

        const appearanceTypes = {
            light: 'light',
            dark: 'dark'
        };

        const appearanceType = appearanceTypes[appearance];

        const classList = classNames(
            {
                'cmds-box': true,
                [`cmds-box--${appearanceType}`]: appearanceType
            },
            className
        );

        return (
            <div className={classList}>
                {children}
                {onClose && (
                    <button aria-label="Close the banner" className="cmds-box__close" onClick={onClose}>
                        <svg focusable="false" height="16" role="presentation" viewBox="0 0 24 24" width="16">
                            <path d={closeSVGPath} fill="#8e9aad" />
                        </svg>
                    </button>
                )}
            </div>
        );
    }
}

export {Box};
