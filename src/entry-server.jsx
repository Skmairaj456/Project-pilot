import { renderToString } from 'react-dom/server'
import App from './App'

export { getSeo, PATHS, SITE } from './lib/seo'
export const render = (path) => renderToString(<App path={path} />)
