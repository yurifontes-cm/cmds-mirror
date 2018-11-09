import React, {PureComponent} from 'react';
import {Icon} from '../Icon';

/* eslint-disable max-len */
class InfoIcon extends PureComponent {
    render() {
        const {color = 'currentColor'} = this.props;

        return (
            <Icon viewBox="0 0 28 28"
                {...this.props}
            >
                <defs>
                    <circle cx="14"
                        cy="14"
                        id="info-a"
                        r="14"/>
                    <path d="M10.264 6l-1.89 5.74c-.415 1.094.296 1.231.618 1.094.298-.163.95-.525 1.312-1.026l.696.365C10.134 13.531 8.697 14 7.551 14c-2.37 0-1.057-2.26-1.057-2.26L7.82 7.344S6.12 7.034 6 7.04V6h4.264zM9 4a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"
                        id="info-c"
                    />
                </defs>
                <g fill="none"
                    fillRule="evenodd"
                >
                    <mask fill="#fff"
                        id="info-b"
                    >
                        <use xlinkHref="#info-a"/>
                    </mask>
                    <circle cx="14"
                        cy="14"
                        r="13"
                        stroke={color}
                        strokeWidth="2"
                    />
                    <g mask="url(#info-b)">
                        <g transform="translate(6 6)">
                            <mask fill="#fff"
                                id="info-d"
                            >
                                <use xlinkHref="#info-c"/>
                            </mask>
                            <use fill="#434D5D"
                                fillRule="nonzero"
                                xlinkHref="#c"
                            />
                            <g mask="url(#info-d)">
                                <path d="M0 0h16v16H0z"
                                    fill={color}
                                />
                            </g>
                        </g>
                    </g>
                </g>
            </Icon>
        );
    }
}

export {InfoIcon};
/* eslint-disable max-len */
