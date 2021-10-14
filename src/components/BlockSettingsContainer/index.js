import React from 'react';
import styles from './styles.module.css';
import { Icons8Settings as Icon } from '../Icon/index.js';
import { motion, useDragControls } from 'framer-motion';

export const BlockSettingsContainer = ( props ) => {
	const {
		active,
		onClick,
		children
	} = props;

	const dragControls = useDragControls();

	return (
		<div
			className={styles['block-settings-container']}
			data-interactable-active={active} >
			<button className={styles['block-settings-control']} onClick={onClick} >{
				<Icon color={'#222'} />
			}</button>
			<motion.div
				drag={true}
				dragControls={dragControls}
				dragListener={false}
				animate={active ? 'open' : 'closed'}
				variants={{
					open: {
						pointerEvents: 'all',
						opacity: 1,
						y: 0
					},
					closed: {
						pointerEvents: 'none',
						opacity: 0,
						y: 32
					}
				}}
				transition={{
					duration: .2,
					ease: "easeInOut"
				}}
				className={styles['block-settings']} >
				<header
					onPointerDown={( e ) => {
						dragControls.start( e );
					}}
				>
					<h2>Block Settings</h2>
				</header>
				{children}
			</motion.div>
		</div>
	);
};