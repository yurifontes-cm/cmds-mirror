import React, {PureComponent} from 'react';
import {Icon} from '../Icon';

/* eslint-disable max-len */
class CautionIcon extends PureComponent {
    render() {
        const {color = 'currentColor'} = this.props;

        return (
            <Icon viewBox="0 0 28 28"
                {...this.props}
            >
                <defs>
                    <circle cx="14"
                        cy="14"
                        id="caution-a"
                        r="14"/>
                    <path d="M8 14a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zM6.517 3.002A.923.923 0 0 1 7.45 2h1.003a.93.93 0 0 1 .933 1.002l-.37 5.662a1.081 1.081 0 0 1-1.064 1.003 1.09 1.09 0 0 1-1.066-1.003l-.37-5.662z"
                        id="caution-c"
                    />
                </defs>
                <g fill="none"
                    fillRule="evenodd"
                >
                    <mask fill="#fff"
                        id="caution-b"
                    >
                        <use xlinkHref="#caution-a"/>
                    </mask>
                    <circle cx="14"
                        cy="14"
                        r="13"
                        stroke={color}
                        strokeWidth="2"
                    />
                    <g mask="url(#caution-b)">
                        <g transform="translate(6 6)">
                            <mask fill="#fff"
                                id="caution-d"
                            >
                                <use xlinkHref="#caution-c"/>
                            </mask>
                            <use fill="#434D5D"
                                fillRule="nonzero"
                                xlinkHref="#caution-c"
                            />
                            <g mask="url(#caution-d)">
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

export {CautionIcon};
/* eslint-disable max-len */
