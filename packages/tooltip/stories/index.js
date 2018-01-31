import React from 'react';

import {storiesOf} from '@storybook/react';

import {Tooltip} from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

storiesOf('Tooltip', module)
    .add('default (CSS controlled)', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div className="cmds-tooltip-wrapper">
                <p aria-describedby="default-tip"><strong>The Maine</strong></p>
                <Tooltip id="default-tip">Hey I’m just a little tooltip! 👋</Tooltip>
            </div>
        </div>
    ))
    .add('inline text', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>
                Hover over <div className="cmds-tooltip-wrapper">
                    <strong aria-describedby="inline-tip">this text here</strong>
                    <Tooltip id="inline-tip">Hey I’m just a little tooltip! 👋</Tooltip>
                </div> please
            </h2>
        </div>
    ))
    .add('always visible', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <div className="cmds-tooltip-wrapper">
                <p aria-describedby="visible-tip">The Maine</p>
                <Tooltip
                    cssControlled={false}
                    id="visible-tip"
                    isActive={true}
                >
                    Lovely Little Lonely
                </Tooltip>
            </div>
        </div>
    ))
    .add('always hidden', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <p aria-describedby="hidden-tip">There is no tooltip here.</p>
            <Tooltip
                cssControlled={false}
                id="hidden-tip"
                isActive={false}
            >
                You should not see me, otherwise something is wrong.
            </Tooltip>
        </div>
    ));

storiesOf('tooltip positions', module)
    .add('default (bottom-center)', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div className="cmds-tooltip-wrapper">
                <p aria-describedby="bottom-center-tip"><strong>Hover over me</strong></p>
                <Tooltip id="bottom-center-tip">Good morning hello! 😸</Tooltip>
            </div>
        </div>
    ))
    .add('bottom-left', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div className="cmds-tooltip-wrapper">
                <p aria-describedby="bottom-left-tip"><strong>Hover over me</strong></p>
                <Tooltip
                    id="bottom-left-tip"
                    position="bottom-left"
                >
                    Woah, can you see me? 😅
                </Tooltip>
            </div>
        </div>
    ))
    .add('bottom-right', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div className="cmds-tooltip-wrapper">
                <p aria-describedby="bottom-right-tip"><strong>Hover over me</strong></p>
                <Tooltip
                    id="bottom-right-tip"
                    position="bottom-right"
                >
                    IS SOMEONE GETTING THE BEST THE BEST THE BEST 🤘
                </Tooltip>
            </div>
        </div>
    ))
    .add('left-middle', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div className="cmds-tooltip-wrapper">
                <p aria-describedby="left-middle-tip"><strong>Hover over me</strong></p>
                <Tooltip
                    id="left-middle-tip"
                    position="left-middle"
                >
                    Do you remember? 💭
                </Tooltip>
            </div>
        </div>
    ))
    .add('right-middle', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div className="cmds-tooltip-wrapper">
                <p aria-describedby="right-middle-tip"><strong>Hover over me</strong></p>
                <Tooltip
                    id="right-middle-tip"
                    position="right-middle"
                >
                    Happy new year 🎉
                </Tooltip>
            </div>
        </div>
    ))
    .add('top-center', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div className="cmds-tooltip-wrapper">
                <p id="top-center-tip"><strong>Hover over me</strong></p>
                <Tooltip
                    id="top-center-tip"
                    position="top-center"
                >
                    You are the dancing queen / king 👑
                </Tooltip>
            </div>
        </div>
    ))
    .add('top-left', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div className="cmds-tooltip-wrapper">
                <p aria-describedby="top-left-tip"><strong>Hover over me</strong></p>
                <Tooltip
                    id="top-left-tip"
                    position="top-left"
                >
                    wake me up before you go-go 🌞
                </Tooltip>
            </div>
        </div>
    ))
    .add('top-right', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div className="cmds-tooltip-wrapper">
                <p aria-describedby="top-right-tip"><strong>Hover over me</strong></p>
                <Tooltip
                    id="top-right-tip"
                    position="top-right"
                >
                    here comes the sun dudududu ⛅️
                </Tooltip>
            </div>
        </div>
    ));


storiesOf('text amount', module)
    .add('one string', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div className="cmds-tooltip-wrapper">
                <p aria-describedby="one-line-tip"><strong>Hover over me</strong></p>
                <Tooltip id="one-line-tip">Good morning hello! 😸</Tooltip>
            </div>
        </div>
    ))
    .add('two paragraphs', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div className="cmds-tooltip-wrapper">
                <p aria-describedby="multi-line-tip"><strong>Hover over me</strong></p>
                <Tooltip id="multi-line-tip">
                    <p>Good morning hello! 😸</p>
                    <p>Good evening goodbye! 😽</p>
                </Tooltip>
            </div>
        </div>
    ));


storiesOf('width specified', module)
    .add('50 pixels', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div className="cmds-tooltip-wrapper">
                <p aria-describedby="small-tip"><strong>Hover over me</strong></p>
                <Tooltip
                    id="small-tip"
                    width="50"
                >Hi. 😸</Tooltip>
            </div>
        </div>
    ))
    .add('400 pixels', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div className="cmds-tooltip-wrapper">
                <p aria-describedby="large-tip"><strong>Hover over me</strong></p>
                <Tooltip
                    id="large-tip"
                    width="400"
                >
                    <p>Coraline discovered the door a little while after they moved into the house.</p>
                    <p>It was a very old house -- it had an attic under the roof and a cellar under the ground and an overgrown garden with huge old trees in it.</p>
                    <p>Coraline’s family didn’t own all of the house, it was too big for that. Instead they owned part of it.</p>
                    <p>There were other people who lived in the old house.</p>
                </Tooltip>
            </div>
        </div>
    ))
    .add('just being an idiot', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div className="cmds-tooltip-wrapper">
                <p aria-describedby="massive-tip"><strong>Hover over me</strong></p>
                <Tooltip
                    id="massive-tip"
                    position="bottom-left"
                    width="1000"
                >
                    <p style={{fontSize: '10rem', textAlign: 'center'}}>PRO TIP</p>
                </Tooltip>
            </div>
        </div>
    ));
