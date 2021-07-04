import classNames from 'classnames';
import React from 'react';
import {CustomerType} from './illustrationColourUtils';
import {getAccentColor50Percent} from './illustrationColourUtils';

import './Illustration.scss';

interface NewJourneyIllustrationProps {
    size?: string;
    customerType?: CustomerType;
}

const NewJourneyIllustration = ({size = 'base', customerType}: NewJourneyIllustrationProps) => {
    const classSvg = classNames({
        [`c-illustration--${size}`]: size,
    });

    return (
        <svg className={classSvg} viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g id="Property 1=Create email journey">
                <path
                    id="Shape"
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M163.57 376.239C112.856 331.036 97.062 252.938 131.016 207.096C187.367 131.016 263.399 213.064 300.606 203.528C337.813 193.993 417.181 233.511 400.354 289.678C383.527 345.846 364.638 404.352 288.856 412.795C249.893 417.136 202.653 407.254 170.489 382.027C168.115 380.166 165.809 378.234 163.57 376.239"
                    fill="#ECECED"
                />
                <path
                    id="Accent 50%"
                    d="M249.609 109.443C249.762 108.997 250.248 108.761 250.693 108.914L357.197 145.586C357.642 145.739 357.879 146.225 357.726 146.671L341.751 193.064C341.598 193.51 341.112 193.747 340.667 193.593L234.163 156.921C233.718 156.768 233.481 156.282 233.634 155.837L249.609 109.443Z"
                    fill={getAccentColor50Percent('#BCABFF', customerType)}
                />
                <g id="Shape_2">
                    <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M131.627 317.44C131.627 314.023 134.397 311.253 137.813 311.253H246.453C249.87 311.253 252.64 314.023 252.64 317.44V366.507C252.64 369.923 249.87 372.693 246.453 372.693H137.813C134.397 372.693 131.627 369.923 131.627 366.507V317.44ZM142.293 321.92V362.027H241.973V321.92H142.293Z"
                        fill="#292A3F"
                    />
                    <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M261.493 317.44C261.493 314.023 264.263 311.253 267.68 311.253H376.32C379.737 311.253 382.507 314.023 382.507 317.44V366.507C382.507 369.923 379.737 372.693 376.32 372.693H267.68C264.263 372.693 261.493 369.923 261.493 366.507V317.44ZM272.16 321.92V362.027H371.84V321.92H272.16Z"
                        fill="#292A3F"
                    />
                    <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M131.627 248.146C131.627 244.73 134.397 241.96 137.813 241.96H246.453C249.87 241.96 252.64 244.73 252.64 248.146V297.213C252.64 300.63 249.87 303.4 246.453 303.4H137.813C134.397 303.4 131.627 300.63 131.627 297.213V248.146ZM142.293 252.626V292.733H241.973V252.626H142.293Z"
                        fill="#292A3F"
                    />
                    <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M244.566 107.706C245.678 104.476 249.199 102.759 252.43 103.871L358.933 140.543C362.164 141.655 363.881 145.176 362.768 148.407L346.794 194.8C345.681 198.031 342.161 199.748 338.93 198.636L232.427 161.964C229.196 160.851 227.479 157.33 228.591 154.1L244.566 107.706ZM253.193 115.415L240.136 153.337L338.167 187.092L351.224 149.17L253.193 115.415Z"
                        fill="#292A3F"
                    />
                    <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M261.493 248.146C261.493 244.73 264.263 241.96 267.68 241.96H376.32C379.737 241.96 382.507 244.73 382.507 248.146V297.213C382.507 300.63 379.737 303.4 376.32 303.4H267.68C264.263 303.4 261.493 300.63 261.493 297.213V248.146ZM272.16 252.626V292.733H371.84V252.626H272.16Z"
                        fill="#292A3F"
                    />
                </g>
            </g>
        </svg>
    );
};

export {NewJourneyIllustration};
