import React from 'react'
import { PassThrough } from 'node:stream'
import { renderToPipeableStream } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App.jsx'

export function renderRoute(route) {
  return new Promise((resolve, reject) => {
    const output = new PassThrough()
    const chunks = []
    let settled = false
    let renderer

    const finish = (error, html) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      if (error) {
        renderer?.abort()
        output.destroy()
        reject(new Error(`Prerender failed for ${route}: ${error.message || error}`))
      } else {
        resolve(html)
      }
    }

    const timer = setTimeout(() => finish(new Error('Timed out waiting for Suspense boundaries')), 30000)
    output.on('data', (chunk) => chunks.push(Buffer.from(chunk)))
    output.on('end', () => finish(null, Buffer.concat(chunks).toString('utf8')))
    output.on('error', finish)

    renderer = renderToPipeableStream(
      <StaticRouter location={route}>
        <App />
      </StaticRouter>,
      {
        // Wait for lazy routes and nested Suspense to resolve before emitting
        // static HTML. The browser still benefits from the existing lazy chunks.
        onAllReady() {
          if (!settled) renderer.pipe(output)
        },
        onShellError: finish,
        onError: finish,
      },
    )
  })
}
