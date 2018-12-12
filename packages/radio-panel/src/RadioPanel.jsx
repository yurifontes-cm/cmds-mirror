import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import uuid from 'uuid';
import {CheckIcon} from '@cmds/icon';
import {isNil} from '@cm-utils/is-nil';
import './RadioPanel.scss';

/**
 * Radio group in panel layout.
 */
class RadioPanel extends PureComponent {
    static propTypes = {
        /** Update the appearance of Radio Panel */
        appearance: PropTypes.oneOf(['compact', 'none']),
        /** Allows you to extend the classes. */
        className: PropTypes.string,
        /** Signals that a radio button is checked. */
        checked: PropTypes.bool,
        /** Add a description. */
        description: PropTypes.string,
        /** Add a name of the control. */
        groupName: PropTypes.string.isRequired,
        /** Add a heading. */
        heading: PropTypes.string.isRequired,
        /** A unique identifier for the component. */
        id: PropTypes.string.isRequired,
    };

    static defaultProps = {
        appearance: 'none',
        checked: false,
        id: uuid.v4(),
    };

    constructor(props) {
        super(props);
    }

    render() {
        const {appearance, children, className, description, groupName, heading, id, checked, ...inputProps} = this.props;

        const conditionalProps = {
            ...(!isNil(checked) ? {checked} : {}),
        };

        const appearanceTypes = {
            compact: 'compact',
            none: 'none',
        };

        const appearanceType = appearanceTypes[appearance];

        const classList = classNames(
            {
                'cmds-radio-panel': true,
                [`cmds-radio-panel--${appearanceType}`]: appearanceType,
            },
            className
        );

        return (
            <div className={classList}>
                <input
                    {...conditionalProps}
                    {...inputProps}
                    className={
                        classNames({
                            'cmds-radio-panel__input': true,
                            'cmds-g-visuallyhidden': true,
                            [`qa-input-${id}`]: true,
                        })
                    }
                    id={id}
                    name={groupName}
                    type="radio"
                />
                <label className="cmds-radio-panel__label"
                    htmlFor={id}>
                    <h2 className="cmds-radio-panel__heading">{heading}</h2>
                    <p className="cmds-radio-panel__description">{description}</p>
                </label>
                <CheckIcon className="cmds-radio-panel__icon"
                    size="16" />
            </div>
        );
    }
}

export {RadioPanel};
