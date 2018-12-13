import React from 'react';

import {storiesOf} from '@storybook/react';

import {Tooltip} from '../src/index.js';
import 'cm-polyfill';
import './stories.scss';
import '../../../storybook/common.scss';

storiesOf('Tooltip', module)
    .add('default (CSS controlled)', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 18rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip id="default-tip">
                <strong>The Maine</strong>
                <span>Hey I’m just a little tooltip! 👋</span>
            </Tooltip>
        </div>
    ))
    .add('inline text', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 18rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>
                Hover over <Tooltip id="inline-tip">
                    <strong>this text here</strong>
                    <span>Hey I’m just a little tooltip! 👋</span>
                </Tooltip> please
            </h2>
        </div>
    ))
    .add('always visible', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 18rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <Tooltip
                cssControlled={false}
                id="visible-tip"
                isActive={true}
                isInline={false}
            >
                <p>The Maine</p>
                <span>Lovely Little Lonely</span>
            </Tooltip>
        </div>
    ))
    .add('always hidden', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 18rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <Tooltip
                cssControlled={false}
                id="hidden-tip"
                isActive={false}
                isInline={false}
            >
                <p>There is no tooltip here.</p>
                <span>You should not see me, otherwise something is wrong.</span>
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
                    margin: '5rem 18rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="bottom-center-tip"
                isInline={false}
            >
                <p><strong>Hover over me</strong></p>
                <span>Good morning hello! 😸</span>
            </Tooltip>
        </div>
    ))
    .add('bottom-left', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 18rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="bottom-left-tip"
                isInline={false}
                position="bottom-left"
            >
                <p><strong>Hover over me</strong></p>
                Woah, can you see me? 😅
            </Tooltip>
        </div>
    ))
    .add('bottom-right', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 18rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="bottom-right-tip"
                isInline={false}
                position="bottom-right"
            >
                <p><strong>Hover over me</strong></p>
                IS SOMEONE GETTING THE BEST THE BEST THE BEST 🤘
            </Tooltip>
        </div>
    ))
    .add('left-middle', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 18rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="left-middle-tip"
                isInline={false}
                position="left-middle"
            >
                <p><strong>Hover over me</strong></p>
                Do you remember? 💭
            </Tooltip>
        </div>
    ))
    .add('right-middle', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 18rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="right-middle-tip"
                isInline={false}
                position="right-middle"
            >
                <p><strong>Hover over me</strong></p>
                Happy new year 🎉
            </Tooltip>
        </div>
    ))
    .add('top-center', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 18rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="top-center-tip"
                isInline={false}
                position="top-center"
            >
                <p><strong>Hover over me</strong></p>
                You are the dancing queen / king 👑
            </Tooltip>
        </div>
    ))
    .add('top-left', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 18rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="top-left-tip"
                isInline={false}
                position="top-left"
            >
                <p><strong>Hover over me</strong></p>
                wake me up before you go-go 🌞
            </Tooltip>
        </div>
    ))
    .add('top-right', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 18rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="top-right-tip"
                isInline={false}
                position="top-right"
            >
                <p><strong>Hover over me</strong></p>
                here comes the sun dudududu ⛅️
            </Tooltip>
        </div>
    ));


storiesOf('text amount', module)
    .add('one string', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 18rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="one-line-tip"
                isInline={false}
            >
                <p><strong>Hover over me</strong></p>
                Good morning hello! 😸
            </Tooltip>
        </div>
    ))
    .add('two paragraphs', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 18rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="multi-line-tip"
                isInline={false}
            >
                <p><strong>Hover over me</strong></p>
                <div>
                    <p>Good morning hello! 😸</p>
                    <p>Good evening goodbye! 😽</p>
                </div>
            </Tooltip>
        </div>
    ));


storiesOf('width specified', module)
    .add('50 pixels', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 18rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="small-tip"
                isInline={false}
                width="50"
            >
                <p><strong>Hover over me</strong></p>
                Hi. 😸
            </Tooltip>
        </div>
    ))
    .add('400 pixels', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 18rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="large-tip"
                isInline={false}
                width="400"
            >
                <p><strong>Hover over me</strong></p>
                <div>
                    <p>Coraline discovered the door a little while after they moved into the house.</p>
                    <p>It was a very old house -- it had an attic under the roof and a cellar under the ground and an overgrown garden with huge old trees in it.</p>
                    <p>Coraline’s family didn’t own all of the house, it was too big for that. Instead they owned part of it.</p>
                    <p>There were other people who lived in the old house.</p>
                </div>
            </Tooltip>
        </div>
    ))
    .add('just being an idiot', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 18rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="massive-tip"
                isInline={false}
                position="bottom-left"
                width="1000"
            >
                <p><strong>Hover over me</strong></p>
                <p style={{fontSize: '10rem', textAlign: 'center'}}>PRO TIP</p>
            </Tooltip>
        </div>
    ));

storiesOf('tiny tooltip triggers', module)
    .add('bottom left', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 18rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the text below</h2>
            <Tooltip
                id="frown-tip"
                isInline={false}
                offset={-9}
                position="bottom-left"
            >
                <p><strong>☹️</strong></p>
                that is some tiny tooltip trigger text
            </Tooltip>
        </div>
    ))
    .add('bottom right', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 18rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the text below</h2>
            <Tooltip
                id="star-tip"
                isInline={false}
                offset={-12}
                position="bottom-right"
            >
                <p style={{fontSize: '10px'}}><strong>🤩</strong></p>
                that is some tiny tooltip trigger text
            </Tooltip>
        </div>
    ))
    .add('top right', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 18rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the text below</h2>
            <Tooltip
                id="star-tip"
                isInline={false}
                offset={-12}
                position="top-right"
            >
                <p style={{fontSize: '10px'}}><strong>🤩</strong></p>
                that is some tiny tooltip trigger text
            </Tooltip>
        </div>
    ));
