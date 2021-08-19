import React from 'react';
import styles from './styles.module.css';
import { Icons8Settings as Icon } from '../Icon/index.js';

export const BlockSettingsContainer = ( props ) => {
	const {
		active,
        onClick,
		children
	} = props;

	return (
		<div className={styles['block-settings-container'] + (active ? 'interactable-active' : '') } >
			<button className="block-settings-control" 
					onClick={ onClick } >{ <Icon color={ '#222' } /> }</button>
			<div className="block-settings" >
				<header><h2>Block Settings</h2></header>
				{ children }
			</div>
		</div>
	);
};