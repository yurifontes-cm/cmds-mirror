import React from 'react';
import PropTypes from 'prop-types';
import './Toggle.scss';
import {isNil} from '@cm-utils/is-nil';
import classNames from 'classnames';

interface Props {
    checked?: boolean;
    id: string;
    name: string;
    onClick?: (event?: React.FormEvent<HTMLInputElement | HTMLLegendElement>) => void;
    onChange?: (event?: React.FormEvent<HTMLInputElement>) => void;
    label: string;
}

const inputStates = {
    On: 'On',
    Off: 'Off',
};

const Toggle = ({
    checked,
    id,
    name,
    onClick,
    onChange,
    label,
    ...props
}: Props) => {
    const conditionalProps = {
        ...(!isNil(checked) ? {checked} : {}),
    };

    return (
        <div className="cmds-docs-toggle">
            <fieldset>
                <div className="cmds-docs-toggle__inner">
                    <legend
                        onClick={onClick}
                        className="cmds-docs-toggle__legend"
                    >
                        {label}
                    </legend>
                    <div className="cmds-docs-toggle__box">
                        <input
                            {...props}
                            {...conditionalProps}
                            aria-label={checked ? inputStates.On : inputStates.Off}
                            className={classNames({
                                'cmds-docs-visuallyhidden': true,
                                'cmds-docs-toggle__checkbox': true,
                            })}
                            id={id}
                            name={id}
                            onChange={onChange}
                            onClick={onClick}
                            type="checkbox"
                        />
                        <label
                            className="cmds-docs-toggle__label"
                            htmlFor={id}
                        >
                            <span className="cmds-docs-visuallyhidden">
                                {inputStates.On}
                            </span>
                            <span className="cmds-docs-visuallyhidden">
                                {inputStates.Off}
                            </span>
                        </label>
                    </div>
                </div>
            </fieldset>
        </div>
    );
}

export {Toggle};