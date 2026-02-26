import ReactDOM from 'react-dom/client'
import ChatWidget from './ChatWidget'
// Read config from the script tag's data attributes
const script = document.currentScript
|| document.querySelector('script[data-digimind]')
const apiUrl = script?.dataset.apiUrl || ''
const brandName = script?.dataset.brandName || 'Support'
const brandColor= script?.dataset.brandColor|| '#4F46E5'
// Mount widget into a new div
const container = document.createElement('div')
document.body.appendChild(container)
ReactDOM.createRoot(container).render(
<ChatWidget apiUrl={apiUrl} brandName={brandName} brandColor={brandColor} />
)
