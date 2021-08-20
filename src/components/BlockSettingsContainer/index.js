import React from 'react';
import styles from './styles.module.css';
import { Icons8Settings as Icon } from '../Icon/index.js';

console.log( styles );

export const BlockSettingsContainer = ( props ) => {
	const {
		active,
        onClick,
		children
	} = props;

	return (
		<div className={ styles['block-settings-container'] } 
			data-interactable-active={ active } >
			<button className={ styles['block-settings-control'] } 
				onClick={ onClick } >{ <Icon color={ '#222' } /> }</button>
			<div className={ styles['block-settings'] } >
				<header><h2>Block Settings</h2></header>
				{ children }
			</div>
		</div>
	);
};