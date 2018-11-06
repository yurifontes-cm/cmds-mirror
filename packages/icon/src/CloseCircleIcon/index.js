import React, {PureComponent} from 'react';
import {Icon} from '../Icon';

/* eslint-disable max-len */
class CloseCircleIcon extends PureComponent {
    render() {
        const {color = 'currentColor'} = this.props;

        return (
            <Icon viewBox="0 0 28 28"
                {...this.props}
            >
                <defs>
                    <circle cx="14"
                        cy="14"
                        id="a"
                        r="14"/>
                    <path d="M9.428 8.042l3.281 3.279c.944.942-.47 2.357-1.413 1.415L8.01 9.454l-3.275 3.261c-.944.941-2.356-.476-1.411-1.417L6.596 8.04 3.352 4.798c-.944-.942.47-2.357 1.413-1.414l3.248 3.245 3.3-3.288c.946-.94 2.357.476 1.412 1.417L9.428 8.042z"
                        id="c"
                    />
                </defs>
                <g fill="none"
                    fillRule="evenodd"
                >
                    <mask fill="#fff"
                        id="b"
                    >
                        <use xlinkHref="#a"/>
                    </mask>
                    <circle cx="14"
                        cy="14"
                        r="13"
                        stroke={color}
                        strokeWidth="2"
                    />
                    <g mask="url(#b)">
                        <g transform="translate(6 6)">
                            <mask fill="#fff"
                                id="d"
                            >
                                <use xlinkHref="#c"/>
                            </mask>
                            <use fill="#434D5D"
                                fillRule="nonzero"
                                xlinkHref="#c"
                            />
                            <g mask="url(#d)">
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

export {CloseCircleIcon};
/* eslint-disable max-len */
