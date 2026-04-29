import React from 'react';

const avatarMap = {
  finance: { bg: 'var(--teal-bg)', color: 'var(--teal-t)', text: 'FN' },
  marketing: { bg: 'var(--coral-bg)', color: 'var(--coral-t)', text: 'MK' },
  research: { bg: 'var(--purple-bg)', color: 'var(--purple-t)', text: 'RS' },
  ops: { bg: 'var(--blue-bg)', color: 'var(--blue-t)', text: 'OP' },
  legal: { bg: 'var(--amber-bg)', color: 'var(--amber-t)', text: 'LG' },
  design: { bg: 'var(--pink-bg)', color: 'var(--pink-t)', text: 'DS' },
  hr: { bg: 'var(--green-bg)', color: 'var(--green-t)', text: 'HR' },
  user: { bg: 'var(--t1)', color: '#fff', text: 'You' },
  // Short codes
  ma: { bg: 'var(--purple-bg)', color: 'var(--purple-t)', text: 'MA' },
  fb: { bg: 'var(--teal-bg)', color: 'var(--teal-t)', text: 'FB' },
  la: { bg: 'var(--blue-bg)', color: 'var(--blue-t)', text: 'LA' },
  hc: { bg: 'var(--coral-bg)', color: 'var(--coral-t)', text: 'HC' },
  tr: { bg: 'var(--pink-bg)', color: 'var(--pink-t)', text: 'TR' },
  // Provider logos
  openai: { bg: 'var(--teal-bg)', color: 'var(--teal-t)', text: 'OAI' },
  anthropic: { bg: 'var(--amber-bg)', color: 'var(--amber-t)', text: 'CL' },
  google: { bg: 'var(--blue-bg)', color: 'var(--blue-t)', text: 'GM' },
  perplexity: { bg: 'var(--purple-bg)', color: 'var(--purple-t)', text: 'PX' },
  grok: { bg: 'var(--bg3)', color: 'var(--t2)', text: 'GR' },
  mistral: { bg: 'var(--coral-bg)', color: 'var(--coral-t)', text: 'MI' },
  deepseek: { bg: 'var(--pink-bg)', color: 'var(--pink-t)', text: 'DS' },
  cohere: { bg: 'var(--green-bg)', color: 'var(--green-t)', text: 'CH' },
  llama: { bg: 'var(--amber-bg)', color: 'var(--amber-t)', text: 'LL' },
};

const sizeMap = {
  xs: { width: '22px', height: '22px', fontSize: '9px' },
  sm: { width: '26px', height: '26px', fontSize: '10px' },
  md: { width: '30px', height: '30px', fontSize: '11px' },
  default: { width: '38px', height: '38px', fontSize: '12px' },
  lg: { width: '46px', height: '46px', fontSize: '15px' },
  xl: { width: '64px', height: '64px', fontSize: '22px' },
};

export default function Avatar({ 
  kind, 
  size = 'default', 
  text,
  status,
  className = '',
  style = {} 
}) {
  const config = avatarMap[kind] || { bg: 'var(--accent-l)', color: 'var(--accent)', text: text || '?' };
  const sizeConfig = sizeMap[size] || sizeMap.default;
  
  const containerStyle = {
    width: sizeConfig.width,
    height: sizeConfig.height,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: sizeConfig.fontSize,
    fontWeight: 600,
    letterSpacing: '.3px',
    background: config.bg,
    color: config.color,
    flexShrink: 0,
    position: 'relative',
    ...style,
  };

  return (
    <div className={`av ${className}`} style={containerStyle}>
      {config.text}
      {status && (
        <span 
          className={`sdot ${status}`}
          style={{
            position: 'absolute',
            bottom: '-1px',
            right: '-1px',
            width: size === 'xl' ? '13px' : size === 'lg' ? '11px' : '9px',
            height: size === 'xl' ? '13px' : size === 'lg' ? '11px' : '9px',
            borderRadius: '50%',
            border: `2px solid ${status === 'g' ? 'var(--surface)' : 'var(--bg2)'}`,
            background: status === 'g' ? 'var(--dot-g)' : status === 'a' ? 'var(--dot-a)' : 'var(--dot-gr)',
          }}
        />
      )}
    </div>
  );
}
