import BaseTemplate from './BaseTemplate';

// Minimal: black-and-white, no decorations.
export default function MinimalTemplate({ resume }) {
  return <BaseTemplate resume={resume} className="tpl-minimal" />;
}
