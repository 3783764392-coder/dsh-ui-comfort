window.__ModuleLoader__.load({
  id: '@local/ui-comfort',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useEffect, useState } = React

    const ENTRY_ID = 'ui-comfort'
    const NS = 'ui-comfort'
    const SCALE_PROP = '--dsh-ui-comfort-scale'
    const MARKET_SCALE_PROP = '--dsh-ui-comfort-market-intro-scale'
    const RIGHTBAR_EDGE_PROP = '--dsh-ui-comfort-rightbar-left'
    const DEFAULT_SCALE = 115
    const MIN_SCALE = 100
    const MAX_SCALE = 140
    const STEP_SCALE = 5
    const DEFAULT_MARKET_SCALE = 115
    const MIN_MARKET_SCALE = 100
    const MAX_MARKET_SCALE = 150
    const STEP_MARKET_SCALE = 5

    const zh = {
      title: '界面字号',
      description: '放大侧栏、插件市场、设置和弹窗；对话内容保持原样',
      decrease: '缩小界面字号',
      increase: '放大界面字号',
      value: '界面缩放比例',
      marketTitle: '市场介绍字号',
      marketDescription: '只放大插件市场的卡片和完整介绍；100% 为原字号，会叠加在界面字号上',
      marketDecrease: '缩小市场介绍字号',
      marketIncrease: '放大市场介绍字号',
      marketValue: '市场介绍额外缩放比例',
      saveError: '字号保存失败，请重试',
    }
    const en = {
      title: 'Interface text size',
      description: 'Enlarge the sidebar, plugin market, settings and dialogs; conversation content stays unchanged',
      decrease: 'Decrease interface text size',
      increase: 'Increase interface text size',
      value: 'Interface scale',
      marketTitle: 'Market introduction size',
      marketDescription: 'Enlarges only plugin-market cards and full introductions. 100% is original size; this multiplies with the interface size above',
      marketDecrease: 'Decrease market introduction size',
      marketIncrease: 'Increase market introduction size',
      marketValue: 'Extra market introduction scale',
      saveError: 'Could not save the text size. Please try again.',
    }

    // Chromium's CSS zoom scales layout and type together, so labels, controls,
    // spacing and cards stay aligned. The conversation view gets the exact
    // inverse below, leaving its text and geometry at the user's chosen size.
    const css = `
:root {
  --dsh-ui-comfort-scale: 1.15;
  --dsh-ui-comfort-market-intro-scale: 1.15;
}
html[data-dsh-ui-comfort] body {
  zoom: var(--dsh-ui-comfort-scale) !important;
}
html[data-dsh-ui-comfort] [data-slot="main.conversation"] > div {
  zoom: calc(1 / var(--dsh-ui-comfort-scale)) !important;
}
html[data-dsh-ui-comfort] [data-sidebar-right-panel="push"] {
  width: 100% !important;
  max-width: 100% !important;
  --dsh-sidebar-right-panel-width: 100% !important;
}
html[data-dsh-ui-comfort] [data-sidebar-right-panel="fullscreen"] {
  --dsh-sidebar-right-panel-width: calc((100vw + 1px) / var(--dsh-ui-comfort-scale)) !important;
  width: var(--dsh-sidebar-right-panel-width) !important;
  max-width: calc((100vw + 1px) / var(--dsh-ui-comfort-scale)) !important;
}
html[data-windows-titlebar][data-dsh-ui-comfort] [data-sidebar-right-panel="fullscreen"] {
  max-width: calc(100vw / var(--dsh-ui-comfort-scale) - var(--dsh-windows-sidebar-width, 0px)) !important;
}
html[data-dsh-ui-comfort] [data-side="rightbar"] {
  left: var(--dsh-ui-comfort-rightbar-left, auto) !important;
}
html[data-dsh-ui-comfort] [role="dialog"] {
  max-height: calc(100vh / var(--dsh-ui-comfort-scale)) !important;
  max-width: calc(100vw / var(--dsh-ui-comfort-scale)) !important;
}
/* Plugin-market introductions get one extra reading step of their own.
   The selectors cover browse cards, expanded cards, the installed list and
   the compact recent row shipped by dsh-market 1.88.7. */
html[data-dsh-ui-comfort] [data-dsh-market-root] .nUhMVa_desc,
html[data-dsh-ui-comfort] [data-dsh-market-root] .nUhMVa_recentDesc {
  font-size: calc(12px * var(--dsh-ui-comfort-market-intro-scale)) !important;
  line-height: calc(18px * var(--dsh-ui-comfort-market-intro-scale)) !important;
}
html[data-dsh-ui-comfort] [data-dsh-market-root] .nUhMVa_descMore {
  font-size: calc(12px * var(--dsh-ui-comfort-market-intro-scale)) !important;
  line-height: calc(18px * var(--dsh-ui-comfort-market-intro-scale)) !important;
}
html[data-dsh-ui-comfort] .nUhMVa_confirmModal .nUhMVa_confirmDesc {
  font-size: calc(13px * var(--dsh-ui-comfort-market-intro-scale)) !important;
  line-height: calc(20px * var(--dsh-ui-comfort-market-intro-scale)) !important;
}
html[data-dsh-ui-comfort] [data-dsh-market-root] .nUhMVa_recentTile {
  height: auto !important;
  min-height: 140px !important;
}
.dsh-ui-comfort-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px 0;
}
.dsh-ui-comfort-rowText {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-right: 32px;
}
.dsh-ui-comfort-title {
  font-size: 14px;
  font-weight: 400;
  line-height: 22px;
  color: var(--dsw-alias-label-primary);
}
.dsh-ui-comfort-desc {
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}
.dsh-ui-comfort-error {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-state-error-primary);
}
.dsh-ui-comfort-control {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  min-width: 112px;
  height: 36px;
  padding: 0 4px;
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-module-platform);
}
.dsh-ui-comfort-button {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-xs);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
}
@media (hover: hover) {
  .dsh-ui-comfort-button:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}
.dsh-ui-comfort-button:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: -2px;
}
.dsh-ui-comfort-button:disabled {
  color: var(--dsw-alias-label-caption);
  cursor: default;
}
.dsh-ui-comfort-value {
  min-width: 48px;
  text-align: center;
  font-size: 14px;
  line-height: 22px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-primary);
}
`

    function clampValue(value, min, max, fallback) {
      const number = Number(value)
      if (!Number.isFinite(number)) return fallback
      return Math.max(min, Math.min(max, Math.round(number)))
    }

    /** A small observable around one numeric field in the Host config scope. */
    function createRuntime(scope, { field, fallback, min, max }, onValue) {
      let value = clampValue(scope.getSnapshot().value?.[field], min, max, fallback)
      let pending = false
      let failed = false
      let snapshot = Object.freeze({ value, pending, failed })
      const listeners = new Set()
      const emit = () => {
        snapshot = Object.freeze({ value, pending, failed })
        for (const listener of [...listeners]) listener()
      }
      const adopt = () => {
        const host = scope.getSnapshot()
        if (host.status === 'unavailable') return
        const next = clampValue(host.value?.[field], min, max, fallback)
        if (next !== value) {
          value = next
          onValue(value)
        }
        emit()
      }
      const unsubscribe = scope.subscribe(() => {
        if (!pending) adopt()
      })
      const adjust = (delta) => {
        if (pending) return
        const next = clampValue(value + delta, min, max, fallback)
        if (next === value) return
        pending = true
        failed = false
        value = next
        onValue(value)
        emit()
        Promise.resolve(scope.set(field, next)).then((accepted) => {
          pending = false
          if (!accepted) {
            failed = true
            adopt()
            return
          }
          emit()
        }, () => {
          pending = false
          failed = true
          adopt()
        })
      }
      return {
        getSnapshot: () => snapshot,
        subscribe(listener) {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        adjust,
        dispose() {
          unsubscribe()
          listeners.clear()
        },
      }
    }

    const ROW_COPY = {
      ui: {
        title: 'title',
        description: 'description',
        decrease: 'decrease',
        increase: 'increase',
        value: 'value',
        min: MIN_SCALE,
        max: MAX_SCALE,
        step: STEP_SCALE,
      },
      market: {
        title: 'marketTitle',
        description: 'marketDescription',
        decrease: 'marketDecrease',
        increase: 'marketIncrease',
        value: 'marketValue',
        min: MIN_MARKET_SCALE,
        max: MAX_MARKET_SCALE,
        step: STEP_MARKET_SCALE,
      },
    }

    function ComfortRow({ t, runtime, kind = 'ui' }) {
      const [state, setState] = useState(() => runtime.getSnapshot())
      const copy = ROW_COPY[kind]
      useEffect(() => runtime.subscribe(() => setState(runtime.getSnapshot())), [runtime])
      return h('div', { className: 'dsh-ui-comfort-row', 'data-ui-comfort-row': kind },
        h('div', { className: 'dsh-ui-comfort-rowText' },
          h('div', { className: 'dsh-ui-comfort-title' }, t(copy.title)),
          h('div', { className: 'dsh-ui-comfort-desc' }, t(copy.description)),
          state.failed
            ? h('div', { className: 'dsh-ui-comfort-error', role: 'alert' }, t('saveError'))
            : null,
        ),
        h('div', {
          className: 'dsh-ui-comfort-control',
          role: 'group',
          'aria-label': t(copy.value),
          'aria-busy': state.pending || undefined,
        },
          h('button', {
            type: 'button',
            className: 'dsh-ui-comfort-button',
            'aria-label': t(copy.decrease),
            title: t(copy.decrease),
            disabled: state.pending || state.value <= copy.min,
            onClick: () => { runtime.adjust(-copy.step) },
          }, '\u2212'),
          h('span', {
            className: 'dsh-ui-comfort-value',
            'aria-live': 'polite',
            'aria-label': t(copy.value),
          }, `${state.value}%`),
          h('button', {
            type: 'button',
            className: 'dsh-ui-comfort-button',
            'aria-label': t(copy.increase),
            title: t(copy.increase),
            disabled: state.pending || state.value >= copy.max,
            onClick: () => { runtime.adjust(copy.step) },
          }, '+'),
        ),
      )
    }

    return {
      inject: ['slots', 'locale', 'configForms'],
      apply(ctx) {
        const html = document.documentElement
        const style = document.createElement('style')
        style.id = 'dsh-ui-comfort-style'
        style.dataset.plugin = 'ui-comfort'
        style.textContent = css

        let scale = DEFAULT_SCALE
        let marketScale = DEFAULT_MARKET_SCALE
        let frame = 0
        let rightbarColumn
        let rightbarObserver
        let mountObserver
        let removed = false

        const previousScale = html.style.getPropertyValue(SCALE_PROP)
        const previousScalePriority = html.style.getPropertyPriority(SCALE_PROP)
        const previousMarketScale = html.style.getPropertyValue(MARKET_SCALE_PROP)
        const previousMarketScalePriority = html.style.getPropertyPriority(MARKET_SCALE_PROP)
        const previousEdge = html.style.getPropertyValue(RIGHTBAR_EDGE_PROP)
        const previousEdgePriority = html.style.getPropertyPriority(RIGHTBAR_EDGE_PROP)

        const updateRightbarHandle = () => {
          frame = 0
          if (removed) return
          const root = document.querySelector('[data-slot="root"] > div')
          const column = document.querySelector('[data-rightbar-col]')
          if (!root || !column || column.getBoundingClientRect().width <= 0) {
            html.style.removeProperty(RIGHTBAR_EDGE_PROP)
            return
          }
          const left = column.getBoundingClientRect().left - root.getBoundingClientRect().left
          if (Number.isFinite(left) && left > 0) {
            // `left` is measured in zoomed pixels; the CSS value on the handle
            // is multiplied by the same zoom, so divide it back out.
            html.style.setProperty(RIGHTBAR_EDGE_PROP, `${left / (scale / 100)}px`)
          } else {
            html.style.removeProperty(RIGHTBAR_EDGE_PROP)
          }
        }
        const scheduleHandle = () => {
          if (removed || frame) return
          frame = requestAnimationFrame(updateRightbarHandle)
        }
        const setScale = (value) => {
          scale = clampValue(value, MIN_SCALE, MAX_SCALE, DEFAULT_SCALE)
          html.style.setProperty(SCALE_PROP, String(scale / 100))
          scheduleHandle()
        }
        const setMarketScale = (value) => {
          marketScale = clampValue(value, MIN_MARKET_SCALE, MAX_MARKET_SCALE, DEFAULT_MARKET_SCALE)
          html.style.setProperty(MARKET_SCALE_PROP, String(marketScale / 100))
        }
        const watchRightbar = () => {
          if (removed || rightbarObserver) return
          const column = document.querySelector('[data-rightbar-col]')
          if (!column) return
          rightbarColumn = column
          rightbarObserver = new ResizeObserver(scheduleHandle)
          rightbarObserver.observe(column)
          if (mountObserver) {
            mountObserver.disconnect()
            mountObserver = undefined
          }
          scheduleHandle()
        }

        ctx.effect(() => {
          document.head.appendChild(style)
          html.setAttribute('data-dsh-ui-comfort', '')
          setScale(scale)
          setMarketScale(marketScale)
          return () => {
            removed = true
            if (frame) cancelAnimationFrame(frame)
            rightbarObserver?.disconnect()
            if (rightbarColumn) rightbarObserver?.unobserve(rightbarColumn)
            mountObserver?.disconnect()
            window.removeEventListener('resize', scheduleHandle)
            style.remove()
            html.removeAttribute('data-dsh-ui-comfort')
            if (previousScale) html.style.setProperty(SCALE_PROP, previousScale, previousScalePriority)
            else html.style.removeProperty(SCALE_PROP)
            if (previousMarketScale) html.style.setProperty(MARKET_SCALE_PROP, previousMarketScale, previousMarketScalePriority)
            else html.style.removeProperty(MARKET_SCALE_PROP)
            if (previousEdge) html.style.setProperty(RIGHTBAR_EDGE_PROP, previousEdge, previousEdgePriority)
            else html.style.removeProperty(RIGHTBAR_EDGE_PROP)
          }
        }, 'ui-comfort: interface stylesheet')

        const scope = ctx.configForms.get(ENTRY_ID)
        const scaleRuntime = createRuntime(scope, {
          field: 'scale', fallback: DEFAULT_SCALE, min: MIN_SCALE, max: MAX_SCALE,
        }, setScale)
        const marketRuntime = createRuntime(scope, {
          field: 'marketIntroScale',
          fallback: DEFAULT_MARKET_SCALE,
          min: MIN_MARKET_SCALE,
          max: MAX_MARKET_SCALE,
        }, setMarketScale)
        // A client remount (HMR / re-enable) may already have a saved value.
        setScale(scaleRuntime.getSnapshot().value)
        setMarketScale(marketRuntime.getSnapshot().value)
        ctx.effect(() => () => {
          scaleRuntime.dispose()
          marketRuntime.dispose()
        }, 'ui-comfort: settings subscriptions')

        ctx.effect(() => {
          watchRightbar()
          if (!rightbarObserver) {
            mountObserver = new MutationObserver(watchRightbar)
            mountObserver.observe(document.documentElement, { childList: true, subtree: true })
          }
          window.addEventListener('resize', scheduleHandle, { passive: true })
          scheduleHandle()
          return () => {
            window.removeEventListener('resize', scheduleHandle)
            mountObserver?.disconnect()
            rightbarObserver?.disconnect()
          }
        }, 'ui-comfort: rightbar geometry')

        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'ui-comfort: settings copy')
        ctx.slots.inject('settings.general.item', () => ctx.slots.register({
          name: 'settings.general.item',
          id: 'ui-comfort',
          order: 12,
          locale: NS,
          inject: () => ({ runtime: scaleRuntime, kind: 'ui' }),
        }, ComfortRow))
        ctx.slots.inject('settings.general.item', () => ctx.slots.register({
          name: 'settings.general.item',
          id: 'ui-comfort-market',
          order: 13,
          locale: NS,
          inject: () => ({ runtime: marketRuntime, kind: 'market' }),
        }, ComfortRow))
      },
    }
  },
})
// Keep the linked client bundle hot-reloadable while tuning its scale behavior.
