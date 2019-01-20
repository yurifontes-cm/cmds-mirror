import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Box.scss';

type Appearance = 'dark' | 'light';

interface Props {
    appearance: Appearance;
    children: React.ReactElement<HTMLElement>[] | React.ReactElement<HTMLElement> | JSX.Element | JSX.Element[] | string;
    className?: string;
}
/**
 * The box is a flexible outlined component. It serves as an entry point to more detailed information. Boxes grow in height but will remain
 * the width of their parent.
 */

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
        className: PropTypes.string
    };

    static defaultProps = {
        appearance: 'light'
    };

    render() {
        const {appearance, children, className} = this.props;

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

        return <div className={classList}>{children}</div>;
    }
}

export {Box};
