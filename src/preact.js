import React, { useState, useEffect, useMemo, useCallback, useContext, createContext } from 'react';
import htm from 'htm';

function parseStyle(style) {
    if (typeof style !== 'string') return style;
    return style.split(';').reduce((acc, rule) => {
        const parts = rule.split(':');
        if (parts.length > 1) {
            let key = parts[0].trim();
            // Convert kebab-case to camelCase natively for React
            if(key.startsWith('--')) {
                // native CSS variable
                acc[key] = parts.slice(1).join(':').trim();
            } else {
                key = key.replace(/-([a-z])/g, g => g[1].toUpperCase());
                acc[key] = parts.slice(1).join(':').trim();
            }
        }
        return acc;
    }, {});
}

function createElement(type, props, ...children) {
    if (props) {
        if (props.class) {
            props.className = props.class + (props.className ? ' ' + props.className : '');
            delete props.class;
        }
        if (props.style && typeof props.style === 'string') {
            props.style = parseStyle(props.style);
        }
    }
    return React.createElement(type, props, ...children);
}

const html = htm.bind(createElement);

export { 
  html, 
  React as Component, 
  useState, 
  useEffect, 
  useMemo, 
  useCallback, 
  useContext, 
  createContext 
};
