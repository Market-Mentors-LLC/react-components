import React from "react";
import { propTypes } from "./Icon.props.js";
import iconMap from "./assets/icons/icon-map.js";

const EmptyIcon = () => <div />;

const Icon = ({ name, size, color, ...rest }) => {
	const Icon = iconMap[name] || EmptyIcon;
	return <Icon 
		viewBox="0 0 50 50" 
		preserveAspectRatio="xMidYMid meet"
		color={color} 
		style={{ 
			width: size, 
			height: size, 
			fill: color 
		}} 
		{...rest} 
	/>;
};

Icon.propTypes = propTypes;

Icon.defaultProps = {
	size: "25px",
	color: "white",
};

export default Icon;
