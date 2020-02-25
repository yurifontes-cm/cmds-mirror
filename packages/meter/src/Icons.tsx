import React from 'react';

interface MeterGaugeProps {
    color: string;
    value: number;
}

interface MeterIndicatorProps {
    degree: number;
}

export const MeterGauge = ({color, value}: MeterGaugeProps) => {
    const gaugeStyles = {
        stroke: color,
        strokeDashoffset: value,
    };

    return (
        <svg width="64" height="27" xmlns="http://www.w3.org/2000/svg">
            <g fill="none" fillRule="evenodd">
                <path
                    style={gaugeStyles}
                    className="cmds-meter-gauge"
                    d="M57.835 23.184C53.604 13.09 43.63 6 32 6 20.365 6 10.387 13.097 6.16 23.198"
                />
                <path
                    d="M48 10.828L50.828 8M13 8l2.828 2.828M32 1.5v4"
                    stroke="#2A2941"
                    stroke-width="2"
                    strokeLinecap="square"
                />
                <path
                    d="M.979 21.397l-.001.003v-.003zm.102-.234l9.652 4.416A23.145 23.145 0 0132 11.616 23.147 23.147 0 0153.263 25.57l9.656-4.408A33.755 33.755 0 0032 1 33.762 33.762 0 001.081 21.163zm9.551 4.652a.205.205 0 000 0z"
                    stroke="#2A2941"
                    stroke-width="2"
                />
            </g>
        </svg>
    );
};

export const MeterIndicator = ({degree}: MeterIndicatorProps) => {
    const indicatorStyles = {
        transform: `translateX(-50%) rotate(${degree}deg)`,
    };

    return (
        <svg
            style={indicatorStyles}
            className="cmds-meter-indicator"
            width="8"
            height="25"
            xmlns="http://www.w3.org/2000/svg">
            <g stroke="#2A2941" strokeWidth="2" fill="none" fillRule="evenodd">
                <circle cx="4" cy="21" r="3" />
                <path strokeLinecap="square" d="M4 16.5V.5" />
            </g>
        </svg>
    );
};
