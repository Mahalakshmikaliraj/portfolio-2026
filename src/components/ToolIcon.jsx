import { toolIcons } from '../data/toolIcons.js'

export default function ToolIcon({ name }) {
  const src = toolIcons[name]
  if (!src) return null
  return <img className="tool-icon" src={src} alt="" aria-hidden="true" draggable="false" />
}
